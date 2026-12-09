"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const FRAME_COUNT = 240;
const MAX_CACHED_BITMAPS = 48;
const PASS_URLS = [
  "/hero_seq/hero_p1.bin",
  "/hero_seq/hero_p2.bin",
  "/hero_seq/hero_p3.bin",
  "/hero_seq/hero_p4.bin",
];

type DecodedFrame = ImageBitmap | HTMLImageElement;

function decodeBlob(blob: Blob): Promise<DecodedFrame> {
  if (typeof createImageBitmap === "function") {
    return createImageBitmap(blob);
  }
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err: string | Event) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

export function HeroScrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let isCancelled = false;
    let rafId: number | null = null;
    let smoothedFrame = scrollYProgress.get() * (FRAME_COUNT - 1);
    let targetFrame = smoothedFrame;
    let lastDrawnIdx = -1;
    let needsRedraw = true;
    let posterHidden = false;

    const blobs: (Blob | null)[] = new Array(FRAME_COUNT).fill(null);
    const decoded = new Map<number, DecodedFrame>();
    const decoding = new Set<number>();

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextWidth = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const nextHeight = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
        needsRedraw = true;
        kickLoop();
      }
    };

    const touchLru = (idx: number, frame: DecodedFrame) => {
      if (decoded.has(idx)) {
        decoded.delete(idx);
      }
      decoded.set(idx, frame);

      if (decoded.size > MAX_CACHED_BITMAPS) {
        for (const [key, value] of decoded) {
          if (key === 0 || key === lastDrawnIdx) continue;
          decoded.delete(key);
          if ("close" in value && typeof value.close === "function") {
            value.close();
          }
          if (decoded.size <= MAX_CACHED_BITMAPS) break;
        }
      }
    };

    const ensureDecoded = (idx: number) => {
      if (isCancelled || idx < 0 || idx >= FRAME_COUNT) return;
      if (decoded.has(idx) || decoding.has(idx)) return;
      const blob = blobs[idx];
      if (!blob) return;

      decoding.add(idx);
      decodeBlob(blob)
        .then((frame) => {
          decoding.delete(idx);
          if (isCancelled) {
            if ("close" in frame && typeof frame.close === "function") frame.close();
            return;
          }
          touchLru(idx, frame);
          if (Math.abs(idx - Math.round(smoothedFrame)) <= 3) {
            needsRedraw = true;
            kickLoop();
          }
        })
        .catch(() => {
          decoding.delete(idx);
        });
    };

    const predecodeAround = (centerIdx: number) => {
      let queued = 0;
      for (let d = 0; d <= 16 && queued < 10; d++) {
        const candidates = d === 0 ? [centerIdx] : [centerIdx + d, centerIdx - d];
        for (const c of candidates) {
          if (c >= 0 && c < FRAME_COUNT && blobs[c] && !decoded.has(c) && !decoding.has(c)) {
            ensureDecoded(c);
            queued++;
          }
        }
      }
    };

    const findBestDrawable = (idealIdx: number): { idx: number; frame: DecodedFrame } | null => {
      const exact = decoded.get(idealIdx);
      if (exact) {
        touchLru(idealIdx, exact);
        return { idx: idealIdx, frame: exact };
      }

      // Queue exact frame plus nearest available blob immediately
      ensureDecoded(idealIdx);

      for (let d = 1; d < FRAME_COUNT; d++) {
        const right = idealIdx + d;
        if (right < FRAME_COUNT) {
          const rf = decoded.get(right);
          if (rf) return { idx: right, frame: rf };
        }
        const left = idealIdx - d;
        if (left >= 0) {
          const lf = decoded.get(left);
          if (lf) return { idx: left, frame: lf };
        }
      }
      return null;
    };

    const drawFrame = (frame: DecodedFrame) => {
      const cw = canvas.width;
      const ch = canvas.height;
      if (cw === 0 || ch === 0) return;

      const iw = frame instanceof HTMLImageElement ? frame.naturalWidth || frame.width : frame.width;
      const ih = frame instanceof HTMLImageElement ? frame.naturalHeight || frame.height : frame.height;
      if (iw === 0 || ih === 0) return;

      const canvasRatio = cw / ch;
      const imgRatio = iw / ih;
      let drawWidth: number;
      let drawHeight: number;
      let offsetX: number;
      let offsetY: number;

      if (imgRatio > canvasRatio) {
        drawHeight = ch;
        drawWidth = iw * (drawHeight / ih);
        offsetX = (cw - drawWidth) / 2;
        offsetY = 0;
      } else {
        drawWidth = cw;
        drawHeight = ih * (drawWidth / iw);
        offsetX = 0;
        offsetY = (ch - drawHeight) / 2;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(frame, offsetX, offsetY, drawWidth, drawHeight);

      if (!posterHidden && posterRef.current) {
        posterHidden = true;
        posterRef.current.style.opacity = "0";
      }
    };

    const tick = () => {
      rafId = null;
      if (isCancelled) return;

      const diff = targetFrame - smoothedFrame;
      if (Math.abs(diff) < 0.05) {
        smoothedFrame = targetFrame;
      } else {
        smoothedFrame += diff * 0.24;
      }

      const idealIdx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(smoothedFrame)));
      predecodeAround(idealIdx);

      if (needsRedraw || idealIdx !== lastDrawnIdx) {
        const match = findBestDrawable(idealIdx);
        if (match) {
          if (needsRedraw || match.idx !== lastDrawnIdx) {
            drawFrame(match.frame);
            lastDrawnIdx = match.idx;
          }
          if (match.idx === idealIdx) {
            needsRedraw = false;
          }
        }
      }

      if (Math.abs(targetFrame - smoothedFrame) >= 0.05 || (needsRedraw && decoded.size > 0 && lastDrawnIdx !== idealIdx)) {
        rafId = requestAnimationFrame(tick);
      }
    };

    function kickLoop() {
      if (isCancelled || rafId !== null) return;
      rafId = requestAnimationFrame(tick);
    }

    const loadPack = async (url: string) => {
      const response = await fetch(url);
      if (!response.ok || isCancelled) return;
      const buffer = await response.arrayBuffer();
      if (isCancelled) return;

      const view = new DataView(buffer);
      let offset = 0;
      while (offset + 8 <= buffer.byteLength) {
        const frameIdx = view.getUint32(offset, true);
        const byteLength = view.getUint32(offset + 4, true);
        offset += 8;
        if (offset + byteLength > buffer.byteLength) break;

        if (frameIdx < FRAME_COUNT) {
          blobs[frameIdx] = new Blob([buffer.slice(offset, offset + byteLength)], {
            type: "image/webp",
          });
        }
        offset += byteLength;
      }

      // Immediately pre-decode frame 0 and around active scroll target
      const activeIdx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(targetFrame)));
      ensureDecoded(0);
      predecodeAround(activeIdx);
      needsRedraw = true;
      kickLoop();
    };

    const loadAllPasses = async () => {
      try {
        // Load Pass 1 first (60 frames spanning 0% -> 100%) for fastest startup
        await loadPack(PASS_URLS[0]);
        if (isCancelled) return;

        // Respect Data Saver mode if enabled on mobile cellular networks
        const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
        await loadPack(PASS_URLS[1]);
        if (isCancelled || connection?.saveData) return;

        await Promise.all([loadPack(PASS_URLS[2]), loadPack(PASS_URLS[3])]);
      } catch {
        // Fail gracefully; poster image stays visible underneath
      }
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);
    window.addEventListener("resize", resizeCanvas, { passive: true });

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      targetFrame = Math.min(FRAME_COUNT - 1, Math.max(0, latest * (FRAME_COUNT - 1)));
      kickLoop();
    });

    loadAllPasses();

    return () => {
      isCancelled = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", resizeCanvas);
      unsubscribe();
      for (const frame of decoded.values()) {
        if ("close" in frame && typeof frame.close === "function") {
          frame.close();
        }
      }
      decoded.clear();
    };
  }, [scrollYProgress]);

  // Clean, 4-Phase narrative telling a simple story
  // Phase 1: 0% to 10%
  const t1 = useTransform(scrollYProgress, [0, 0.02, 0.1], [1, 1, 0], { clamp: true });
  const y1 = useTransform(scrollYProgress, [0, 0.1], [0, -40], { clamp: true });
  const display1 = useTransform(scrollYProgress, (v) => (v >= 0.12 ? "none" : "block"));

  // Phase 2: 15% to 40%
  const t2 = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [0, 1, 1, 0], { clamp: true });
  const y2 = useTransform(scrollYProgress, [0.15, 0.4], [40, -40], { clamp: true });
  const display2 = useTransform(scrollYProgress, (v) => (v < 0.13 || v >= 0.42 ? "none" : "block"));

  // Phase 3: 45% to 70%
  const t3 = useTransform(scrollYProgress, [0.45, 0.5, 0.65, 0.7], [0, 1, 1, 0], { clamp: true });
  const y3 = useTransform(scrollYProgress, [0.45, 0.7], [40, -40], { clamp: true });
  const display3 = useTransform(scrollYProgress, (v) => (v < 0.43 || v >= 0.72 ? "none" : "block"));

  // Phase 4: 75% to 100%
  const t4 = useTransform(scrollYProgress, [0.75, 0.8, 1], [0, 1, 1], { clamp: true });
  const y4 = useTransform(scrollYProgress, [0.75, 1], [40, 0], { clamp: true });
  const display4 = useTransform(scrollYProgress, (v) => (v < 0.73 ? "none" : "block"));

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-black">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center">
        {/* Instant LCP Poster fallback until Canvas draws */}
        <div
          ref={posterRef}
          className="absolute inset-0 w-full h-full opacity-70 md:opacity-60 transition-opacity duration-300 pointer-events-none"
        >
          <Image
            src="/hero_poster.jpg"
            alt="Globus Elevators Showcase"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* High-FPS Hardware Canvas Scrubbing Stage */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full opacity-70 md:opacity-60 pointer-events-none"
        />

        {/* Mobile overlay: Moody cinematic aesthetic balanced for contrast */}
        <div className="absolute inset-0 bg-black/45 md:hidden pointer-events-none" />

        {/* Desktop gradient overlay (Right) */}
        <div className="absolute inset-y-0 right-0 w-full md:w-3/4 lg:w-2/3 bg-gradient-to-l from-black via-black/95 to-transparent hidden md:block pointer-events-none" />

        {/* Narrative Container: Center aligned on mobile, Right aligned on desktop */}
        <div className="relative z-10 container mx-auto px-6 md:px-12 grid place-items-center content-center md:place-items-end h-full text-center md:text-left">
          {/* Phase 1: Architectural Integration */}
          <motion.div
            style={{ opacity: t1, y: y1, display: display1 }}
            className="col-start-1 row-start-1 w-full max-w-xl pointer-events-none"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-white/70 mb-3 block drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              Architectural Integration
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-white mb-4 leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,1)]">
              A Home That <br className="hidden sm:block" />
              Flows Naturally.
            </h2>
            <p className="text-sm md:text-lg text-white/90 font-medium leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              An elevator shouldn&apos;t disrupt your home&apos;s structural design. We engineer precision motion calibrated for your blueprints.
            </p>
          </motion.div>

          {/* Phase 2: The Solution */}
          <motion.div
            style={{ opacity: t2, y: y2, display: display2 }}
            className="col-start-1 row-start-1 w-full max-w-xl pointer-events-none"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-white/70 mb-3 block drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              Zero-Pit Engineering
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-white mb-4 leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,1)]">
              Zero Pits. <br className="hidden sm:block" />
              Zero Hassle.
            </h2>
            <p className="text-sm md:text-lg text-white/90 font-medium leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              Our advanced home lifts do not require deep digging or a separate machine room, saving you messy construction work.
            </p>
          </motion.div>

          {/* Phase 3: The Experience */}
          <motion.div
            style={{ opacity: t3, y: y3, display: display3 }}
            className="col-start-1 row-start-1 w-full max-w-xl pointer-events-none"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-white/70 mb-3 block drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              Acoustic Comfort
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-white mb-4 leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,1)]">
              Whisper Quiet <br className="hidden sm:block" />
              Operation.
            </h2>
            <p className="text-sm md:text-lg text-white/90 font-medium leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              Powered by high-grade hydraulics. Every ride is smooth, bump-free, and calibrated for quiet home environments.
            </p>
          </motion.div>

          {/* Phase 4: Final CTA */}
          <motion.div
            style={{ opacity: t4, y: y4, display: display4 }}
            className="col-start-1 row-start-1 w-full max-w-xl pointer-events-auto"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-white/70 mb-3 block pointer-events-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              Safety Standards
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-white mb-4 leading-tight pointer-events-none drop-shadow-[0_4px_16px_rgba(0,0,0,1)]">
              Engineered <br className="hidden sm:block" />
              For Safety.
            </h2>
            <p className="text-sm md:text-lg text-white/90 font-medium mb-6 leading-relaxed pointer-events-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              Equipped with four redundant mechanical and electrical fail-safe systems built for lifetime reliability.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:justify-start justify-center">
              <Link
                href="/products"
                className="inline-block bg-white text-black px-7 py-3.5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-neutral-200 transition-colors text-center"
              >
                Explore Products
              </Link>
              <Link
                href="/contact"
                className="inline-block border border-white/40 text-white px-7 py-3.5 text-xs font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-colors text-center"
              >
                Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
