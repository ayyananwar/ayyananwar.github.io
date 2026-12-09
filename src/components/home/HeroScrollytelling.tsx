"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

export function HeroScrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId: number | null = null;
    let isUnlocked = false;
    let lastSeekStartedAt = 0;
    let latestProgress = scrollYProgress.get();

    video.setAttribute("webkit-playsinline", "true");
    video.pause();

    const syncVideoTime = () => {
      rafId = null;
      if (!video || !video.duration || Number.isNaN(video.duration)) return;

      const now = performance.now();
      // Guard against overlapping seeks while allowing recovery if a mobile decoder stalls > 250ms
      if (video.seeking && now - lastSeekStartedAt < 250) return;

      const targetTime = Math.min(
        video.duration - 0.05,
        Math.max(0, latestProgress * video.duration)
      );

      if (Math.abs(video.currentTime - targetTime) > 0.015) {
        lastSeekStartedAt = now;
        video.currentTime = targetTime;
      }
    };

    const scheduleSync = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(syncVideoTime);
      }
    };

    const unlockVideoDecoder = () => {
      if (isUnlocked || !video) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            isUnlocked = true;
            video.pause();
            syncVideoTime();
            window.removeEventListener("touchstart", unlockVideoDecoder);
            window.removeEventListener("pointerdown", unlockVideoDecoder);
          })
          .catch(() => {
            // Keep gesture listeners attached so the first mobile touch unlocks decoding
          });
      }
    };

    const handleLoadedData = () => {
      unlockVideoDecoder();
      syncVideoTime();
    };

    video.addEventListener("loadedmetadata", syncVideoTime);
    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("canplay", syncVideoTime);
    video.addEventListener("seeked", syncVideoTime);
    window.addEventListener("touchstart", unlockVideoDecoder, { passive: true });
    window.addEventListener("pointerdown", unlockVideoDecoder, { passive: true });

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      latestProgress = latest;
      if (!isUnlocked && video.readyState >= 2) {
        unlockVideoDecoder();
      }
      scheduleSync();
    });

    if (video.readyState >= 2) {
      handleLoadedData();
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      video.removeEventListener("loadedmetadata", syncVideoTime);
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("canplay", syncVideoTime);
      video.removeEventListener("seeked", syncVideoTime);
      window.removeEventListener("touchstart", unlockVideoDecoder);
      window.removeEventListener("pointerdown", unlockVideoDecoder);
      unsubscribe();
    };
  }, [scrollYProgress]);

  // Clean, 4-Phase narrative telling a simple story
  // Adjusted ranges so text responds IMMEDIATELY to scroll
  // Phase 1: 0% to 10% (Fades out quickly)
  const t1 = useTransform(scrollYProgress, [0, 0.02, 0.1], [1, 1, 0], { clamp: true });
  const y1 = useTransform(scrollYProgress, [0, 0.1], [0, -40], { clamp: true });
  const display1 = useTransform(scrollYProgress, (v) => v >= 0.12 ? "none" : "block");

  // Phase 2: 15% to 40%
  const t2 = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [0, 1, 1, 0], { clamp: true });
  const y2 = useTransform(scrollYProgress, [0.15, 0.4], [40, -40], { clamp: true });
  const display2 = useTransform(scrollYProgress, (v) => (v < 0.13 || v >= 0.42) ? "none" : "block");

  // Phase 3: 45% to 70%
  const t3 = useTransform(scrollYProgress, [0.45, 0.5, 0.65, 0.7], [0, 1, 1, 0], { clamp: true });
  const y3 = useTransform(scrollYProgress, [0.45, 0.7], [40, -40], { clamp: true });
  const display3 = useTransform(scrollYProgress, (v) => (v < 0.43 || v >= 0.72) ? "none" : "block");

  // Phase 4: 75% to 100%
  const t4 = useTransform(scrollYProgress, [0.75, 0.8, 1], [0, 1, 1], { clamp: true });
  const y4 = useTransform(scrollYProgress, [0.75, 1], [40, 0], { clamp: true });
  const display4 = useTransform(scrollYProgress, (v) => v < 0.73 ? "none" : "block");

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-black">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center">
        <video 
          ref={videoRef} 
          src="/hero_animation.mp4"
          poster="/hero_poster.jpg"
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover opacity-70 md:opacity-60 transition-opacity pointer-events-none"
        />
        
        {/* Mobile overlay: Moody cinematic aesthetic like before, but balanced for low-brightness visibility */}
        <div className="absolute inset-0 bg-black/45 md:hidden pointer-events-none" />
        
        {/* Desktop gradient overlay (Right) */}
        <div className="absolute inset-y-0 right-0 w-full md:w-3/4 lg:w-2/3 bg-gradient-to-l from-black via-black/95 to-transparent hidden md:block pointer-events-none" />

        {/* Narrative Container: Center aligned on mobile, Right aligned on desktop */}
        <div className="relative z-10 container mx-auto px-6 md:px-12 grid place-items-center content-center md:place-items-end h-full text-center md:text-left">
          
          {/* Phase 1: Architectural Integration */}
          <motion.div style={{ opacity: t1, y: y1, display: display1 }} className="col-start-1 row-start-1 w-full max-w-xl pointer-events-none">
            <span className="text-xs font-mono uppercase tracking-widest text-white/70 mb-3 block drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">Architectural Integration</span>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-white mb-4 leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,1)]">
              A Home That <br className="hidden sm:block" />Flows Naturally.
            </h2>
            <p className="text-sm md:text-lg text-white/90 font-medium leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              An elevator shouldn&apos;t disrupt your home&apos;s structural design. We engineer precision motion calibrated for your blueprints.
            </p>
          </motion.div>

          {/* Phase 2: The Solution */}
          <motion.div style={{ opacity: t2, y: y2, display: display2 }} className="col-start-1 row-start-1 w-full max-w-xl pointer-events-none">
            <span className="text-xs font-mono uppercase tracking-widest text-white/70 mb-3 block drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">Zero-Pit Engineering</span>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-white mb-4 leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,1)]">
              Zero Pits. <br className="hidden sm:block" />Zero Hassle.
            </h2>
            <p className="text-sm md:text-lg text-white/90 font-medium leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              Our advanced home lifts do not require deep digging or a separate machine room, saving you messy construction work.
            </p>
          </motion.div>

          {/* Phase 3: The Experience */}
          <motion.div style={{ opacity: t3, y: y3, display: display3 }} className="col-start-1 row-start-1 w-full max-w-xl pointer-events-none">
            <span className="text-xs font-mono uppercase tracking-widest text-white/70 mb-3 block drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">Acoustic Comfort</span>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-white mb-4 leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,1)]">
              Whisper Quiet <br className="hidden sm:block" />Operation.
            </h2>
            <p className="text-sm md:text-lg text-white/90 font-medium leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              Powered by high-grade hydraulics. Every ride is smooth, bump-free, and calibrated for quiet home environments.
            </p>
          </motion.div>

          {/* Phase 4: Final CTA */}
          <motion.div style={{ opacity: t4, y: y4, display: display4 }} className="col-start-1 row-start-1 w-full max-w-xl pointer-events-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-white/70 mb-3 block pointer-events-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">Safety Standards</span>
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-white mb-4 leading-tight pointer-events-none drop-shadow-[0_4px_16px_rgba(0,0,0,1)]">
              Engineered <br className="hidden sm:block" />For Safety.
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
