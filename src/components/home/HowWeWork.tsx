"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    num: "01",
    stepTag: "STEP 01",
    title: "Site Survey & Blueprint Review",
    description: "We analyze your building blueprints and conduct an on-site structural assessment to tailor the exact hoistway, load, and aesthetic parameters.",
    image: "/journey_1.png",
  },
  {
    num: "02",
    stepTag: "STEP 02",
    title: "Precision Manufacturing",
    description: "Components enter our fabrication facility, forging structural steel cabins and precision German hydraulic valving built for lifetime durability.",
    image: "/journey_2.png",
  },
  {
    num: "03",
    stepTag: "STEP 03",
    title: "Clean Installation & AMC",
    description: "Our certified technical team conducts clean, non-intrusive on-site installation, safety drop calibration, and ongoing annual maintenance care.",
    image: "/journey_3.png",
  },
];

export function HowWeWork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (latest < 0.33) {
        setActiveStepIndex(0);
      } else if (latest < 0.66) {
        setActiveStepIndex(1);
      } else {
        setActiveStepIndex(2);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress]);

  const handleStepClick = (index: number) => {
    setActiveStepIndex(index);
    if (!containerRef.current) return;
    
    const containerTop = containerRef.current.offsetTop;
    const containerHeight = containerRef.current.offsetHeight;
    const scrollTarget = containerTop + (index / 2.5) * (containerHeight - window.innerHeight);
    
    window.scrollTo({
      top: scrollTarget,
      behavior: "smooth",
    });
  };

  const activeStep = STEPS[activeStepIndex];

  return (
    <section 
      ref={containerRef} 
      className="relative h-[260vh] bg-black text-white border-b border-white/10"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-16 md:top-20 h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)] flex flex-col justify-center px-5 sm:px-8 md:px-12 lg:px-24 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full">
          
          {/* Header Block */}
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 sm:pb-8 mb-6 sm:mb-10 gap-4 border-b border-white/10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block mb-1.5">
                OUR PROCESS
              </span>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-none">
                How We Work
              </h2>
            </div>
            <div className="max-w-md md:border-l md:border-white/20 md:pl-6">
              <p className="text-xs sm:text-sm text-white/70 font-medium leading-relaxed">
                A transparent, white-glove process from your first architectural blueprint to final safety certification.
              </p>
            </div>
          </div>

          {/* Desktop Interactive Layout (matches Image 2 desktop mockup) */}
          <div className="hidden lg:grid grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column: 3 Step Selector Buttons */}
            <div className="col-span-4 flex flex-col justify-between space-y-3.5">
              {STEPS.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={step.num}
                    onClick={() => handleStepClick(idx)}
                    className={`w-full p-5 text-left rounded-none transition-all flex items-center justify-between ${
                      isActive 
                        ? "bg-[#C5A880] text-black font-bold shadow-[0_0_20px_rgba(197,168,128,0.25)]" 
                        : "bg-[#0c0c0c] border border-white/10 text-white/80 hover:border-[#C5A880]/50 hover:text-white"
                    }`}
                  >
                    <span className="text-sm tracking-tight font-semibold">
                      <span className="font-mono mr-2">{step.num}.</span> {step.title}
                    </span>
                    {isActive && <ArrowRight size={18} className="shrink-0 text-black" />}
                  </button>
                );
              })}
            </div>

            {/* Right Column: Active Step Stage with Animated Transition */}
            <div className="col-span-8 bg-[#0c0c0c] border border-white/10 p-6 sm:p-8 rounded-none relative min-h-[360px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.num}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="grid grid-cols-12 gap-8 items-center w-full"
                >
                  {/* Visual */}
                  <div className="col-span-7 relative h-64 sm:h-72 w-full overflow-hidden bg-black border border-white/10 rounded-none">
                    <Image 
                      src={activeStep.image} 
                      alt={activeStep.title} 
                      fill 
                      className="object-cover" 
                      priority
                    />
                  </div>

                  {/* Content */}
                  <div className="col-span-5 flex flex-col justify-center">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block mb-2">
                      {activeStep.stepTag}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-3 leading-snug">
                      {activeStep.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-medium">
                      {activeStep.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

          {/* Mobile & Tablet View: Scroll-Reactive Visual Stage */}
          <div className="lg:hidden flex flex-col space-y-4">
            
            {/* Step Tabs Row */}
            <div className="grid grid-cols-3 gap-2">
              {STEPS.map((step, idx) => {
                const isActive = idx === activeStepIndex;
                return (
                  <button
                    key={step.num}
                    onClick={() => handleStepClick(idx)}
                    className={`p-2.5 text-center rounded-none transition-all ${
                      isActive 
                        ? "bg-[#C5A880] text-black font-bold text-xs" 
                        : "bg-[#0c0c0c] border border-white/10 text-white/60 text-xs"
                    }`}
                  >
                    <span className="font-mono block">{step.num}</span>
                    <span className="truncate block text-[10px] sm:text-xs">{step.title.split(" ")[0]}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Card */}
            <div className="bg-[#0c0c0c] border border-white/10 p-4 sm:p-5 rounded-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep.num}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-3"
                >
                  <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-black border border-white/10 rounded-none">
                    <Image 
                      src={activeStep.image} 
                      alt={activeStep.title} 
                      fill 
                      className="object-cover" 
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] font-bold block mb-1">
                      {activeStep.stepTag}
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-white mb-1.5">
                      {activeStep.title}
                    </h4>
                    <p className="text-xs text-white/70 leading-relaxed">
                      {activeStep.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
