"use client";

import Image from "next/image";
import { useState } from "react";
import { BrochureDownloadModal } from "@/components/products/BrochureDownloadModal";

const GE360_ANGLES = [
  {
    src: "/new/360_3.jpeg",
    title: "Atrium Centerpiece",
    subtitle: "Double-Height Luxury Villa Installation",
    tag: "Angle 01 &bull; Atrium"
  },
  {
    src: "/new/360_4.jpeg",
    title: "Panoramic Glass Hoistway",
    subtitle: "Continuous Uninterrupted Sightlines",
    tag: "Angle 02 &bull; Shaft"
  },
  {
    src: "/new/360.webp",
    title: "Cabin Interior & Ambient Illumination",
    subtitle: "Black Anodized Frame & Soft Lighting",
    tag: "Angle 03 &bull; Interior"
  },
  {
    src: "/new/360_1.webp",
    title: "Outdoor Glass Shaft & Hydraulic Piston",
    subtitle: "Vertical Hydro-Electric Drive",
    tag: "Angle 04 &bull; Hoistway"
  },
  {
    src: "/new/360_2.webp",
    title: "Curved Glass Tower",
    subtitle: "Integrated Natural Stairwell Void",
    tag: "Angle 05 &bull; Curved"
  },
];

export function GE360Showcase() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeAngleIndex, setActiveAngleIndex] = useState(0);

  const activeAngle = GE360_ANGLES[activeAngleIndex];

  const safetyFeatures = [
    {
      num: "01",
      title: "Inverter Auto-Rescue",
      description: "During a power failure, the lift switches to standard household inverter power, gently descending to the nearest landing and unlocking doors automatically."
    },
    {
      num: "02",
      title: "Underside Obstacle Sensors",
      description: "Active perimeter optical sensors continuously scan beneath the cabin, halting motion immediately if an obstruction or pet is detected."
    },
    {
      num: "03",
      title: "Mechanical Rail Brake",
      description: "Heavy-duty hardened steel safety wedges clamp directly onto guide rails for immediate mechanical arrest in any emergency condition."
    },
    {
      num: "04",
      title: "Dual Door Interlocks",
      description: "Hardwired electromechanical circuit locks prevent any motor activation unless all landing and car doors are fully closed."
    }
  ];

  return (
    <section id="ge-360" className="relative z-20 bg-black text-white py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 lg:px-24">
      <BrochureDownloadModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        pdfUrl="/Globus_GE360_A4_4Page_Magazine.pdf"
        pdfTitle="GE 360 Hydroelectric Series (Official 4-Page A4 Magazine)"
      />

      <div className="max-w-7xl mx-auto">
        {/* Header Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between pb-8 sm:pb-12 mb-12 sm:mb-16 gap-6">
          <div>
            <span className="text-xs font-mono tracking-widest text-[#C5A880] uppercase block mb-3">
              Residential Flagship
            </span>
            <h2 className="text-4xl sm:text-7xl lg:text-9xl font-black tracking-tighter leading-none">
              GE 360
            </h2>
            <p className="text-sm sm:text-base text-[#DFCAAE] tracking-wider uppercase font-semibold mt-3 font-mono">
              Hydroelectric Panoramic Home Lift
            </p>
          </div>
          <div className="max-w-md">
            <p className="text-sm sm:text-base text-white/80 font-medium leading-relaxed mb-6">
              Full 360° glass sightlines engineered for open residential atriums without masonry shaft walls.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-6 py-3.5 bg-[#C5A880] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#DFCAAE] transition-colors"
            >
              Download Brochure (PDF)
            </button>
          </div>
        </div>

        {/* Feature Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-16 sm:mb-20">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-neutral-950 p-6 border border-white/5">
              <span className="text-xs font-mono text-[#C5A880] block mb-1">Architecture</span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 text-white">Panoramic Glass Enclosure</h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-medium">
                Allows natural sunlight to travel through multiple stories, turning the elevator into an architectural centerpiece.
              </p>
            </div>

            <div className="bg-neutral-950 p-6 border border-white/5">
              <span className="text-xs font-mono text-[#C5A880] block mb-1">Engineering</span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 text-white">Zero-Pit Installation</h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-medium">
                Installs directly into existing stairwells or open floor voids without deep foundation excavation or rooftop machine rooms.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-neutral-950 p-3.5 border border-white/5 text-center">
                <span className="text-2xl sm:text-3xl font-black text-[#C5A880] block">360°</span>
                <span className="text-[10px] font-mono uppercase text-white/50 mt-1 block">Sightlines</span>
              </div>
              <div className="bg-neutral-950 p-3.5 border border-white/5 text-center">
                <span className="text-2xl sm:text-3xl font-black text-[#C5A880] block">0 mm</span>
                <span className="text-[10px] font-mono uppercase text-white/50 mt-1 block">Pit Needed</span>
              </div>
              <div className="bg-neutral-950 p-3.5 border border-white/5 text-center">
                <span className="text-2xl sm:text-3xl font-black text-[#C5A880] block">215V</span>
                <span className="text-[10px] font-mono uppercase text-white/50 mt-1 block">Home Power</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            {/* Main Interactive Stage */}
            <div className="relative h-[340px] sm:h-[440px] md:h-[500px] w-full overflow-hidden bg-black group border border-white/10">
              <Image 
                key={activeAngle.src}
                src={activeAngle.src} 
                alt={`Globus GE 360 - ${activeAngle.title}`} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between border-t border-white/10 pt-3 text-white">
                <div>
                  <p className="text-sm sm:text-base font-bold">{activeAngle.title}</p>
                  <span className="text-[10px] font-mono text-white/60">{activeAngle.subtitle}</span>
                </div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 border border-white/20 text-white/70 hidden sm:inline-block">
                  Photo {activeAngleIndex + 1} / {GE360_ANGLES.length}
                </span>
              </div>
            </div>

            {/* Thumbnail Selector Strip */}
            <div className="mt-3 grid grid-cols-5 gap-2">
              {GE360_ANGLES.map((angle, idx) => {
                const isActive = idx === activeAngleIndex;
                return (
                  <button
                    key={angle.src}
                    onClick={() => setActiveAngleIndex(idx)}
                    className={`relative h-14 sm:h-18 md:h-20 w-full overflow-hidden transition-all ${
                      isActive 
                        ? "border-2 border-[#C5A880] opacity-100" 
                        : "border border-white/10 opacity-50 hover:opacity-100"
                    }`}
                    aria-label={`View ${angle.title}`}
                  >
                    <Image 
                      src={angle.src} 
                      alt={angle.title} 
                      fill 
                      className="object-cover" 
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4 Safety Systems */}
        <div className="pt-6">
          <div className="mb-6 sm:mb-8">
            <span className="text-xs font-mono text-[#C5A880] uppercase block mb-1">
              Safety Redundancy
            </span>
            <h3 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              Built-In Safety Systems
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {safetyFeatures.map((feat) => (
              <div key={feat.num} className="bg-neutral-950 p-5 sm:p-6 border border-white/5 hover:border-[#C5A880]/30 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono font-bold text-[#C5A880] block mb-2">{feat.num}</span>
                  <h4 className="text-base font-bold text-white mb-2">{feat.title}</h4>
                </div>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Spec Download Banner Card */}
        <div className="mt-12 sm:mt-16 bg-neutral-950 p-6 sm:p-8 border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h4 className="text-lg sm:text-xl font-bold text-white">
              GE 360 Technical Brochure
            </h4>
            <p className="text-xs sm:text-sm text-white/60 mt-1 max-w-xl">
              Includes dimension drawings, electrical requirements, and glass finish selections.
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto px-6 py-3.5 bg-[#C5A880] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#DFCAAE] transition-colors shrink-0 text-center"
          >
            Download Brochure (PDF)
          </button>
        </div>

      </div>
    </section>
  );
}
