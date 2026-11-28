"use client";

import Image from "next/image";
import { useState } from "react";
import { BrochureDownloadModal } from "@/components/products/BrochureDownloadModal";
import { 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  ChevronDown, 
  Zap, 
  Radio, 
  Layers, 
  Lock,
  X 
} from "lucide-react";

const GE360_ANGLES = [
  {
    src: "/new/360_3.jpeg",
    title: "Atrium Centerpiece",
    location: "RESIDENTIAL INTERIOR, INDIA",
  },
  {
    src: "/new/360_4.jpeg",
    title: "Panoramic Glass Hoistway",
    location: "PRIVATE VILLA, INDIA",
  },
  {
    src: "/new/360.webp",
    title: "Cabin Interior & Ambient Illumination",
    location: "CUSTOM RESIDENCE, INDIA",
  },
  {
    src: "/new/360_1.webp",
    title: "Outdoor Glass Shaft & Hydraulic Piston",
    location: "EXTERIOR INSTALLATION, INDIA",
  },
  {
    src: "/new/360_2.webp",
    title: "Curved Glass Tower Integration",
    location: "STAIRWELL VOID, INDIA",
  },
];

const SAFETY_FEATURES = [
  {
    id: "rescue",
    icon: Zap,
    title: "Inverter Auto-Rescue",
    description: "During a power failure, the lift activates an auto-rescue to the nearest landing and opens safely."
  },
  {
    id: "sensors",
    icon: Radio,
    title: "Underside Obstacle Sensors",
    description: "Active protection against obstacles, ensuring safe motion below the cabin."
  },
  {
    id: "brake",
    icon: Layers,
    title: "Mechanical Rail Brake",
    description: "Heavy-duty mechanical rail brake that engages instantly and holds the cabin in place."
  },
  {
    id: "interlock",
    icon: Lock,
    title: "Dual Door Interlocks",
    description: "Interlocked doors prevent conflicting movement, ensuring safe and reliable entry and exit."
  }
];

export function GE360Showcase() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeAngleIndex, setActiveAngleIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Mobile accordion states
  const [enclosureOpen, setEnclosureOpen] = useState(true);
  const [installationOpen, setInstallationOpen] = useState(true);
  const [activeSafetyModal, setActiveSafetyModal] = useState<typeof SAFETY_FEATURES[0] | null>(null);

  const activeAngle = GE360_ANGLES[activeAngleIndex];

  const handlePrev = () => {
    setActiveAngleIndex((prev) => (prev === 0 ? GE360_ANGLES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveAngleIndex((prev) => (prev === GE360_ANGLES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="ge-360" className="relative z-20 bg-black text-white py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 lg:px-24 border-b border-white/10">
      <BrochureDownloadModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        pdfUrl="/Globus_GE360_A4_4Page_Magazine.pdf"
        pdfTitle="GE 360 Hydroelectric Series (Official 4-Page A4 Magazine)"
      />

      {/* Fullscreen Lightbox */}
      {isFullscreen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setIsFullscreen(false)}
        >
          <button 
            onClick={() => setIsFullscreen(false)}
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-none transition-colors"
            aria-label="Close fullscreen"
          >
            <X size={24} />
          </button>
          <div className="relative w-full max-w-5xl h-[70vh] sm:h-[80vh]">
            <Image 
              src={activeAngle.src}
              alt={activeAngle.title}
              fill
              className="object-contain"
            />
          </div>
          <div className="text-center mt-4">
            <h4 className="text-lg font-bold text-white">{activeAngle.title}</h4>
            <p className="text-xs font-mono uppercase text-white/60 tracking-widest">{activeAngle.location}</p>
          </div>
        </div>
      )}

      {/* Mobile Safety Detail Modal */}
      {activeSafetyModal && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6 md:hidden"
          onClick={() => setActiveSafetyModal(null)}
        >
          <div 
            className="bg-[#0c0c0c] border border-[#C5A880] p-6 max-w-sm w-full rounded-none relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setActiveSafetyModal(null)}
              className="absolute top-4 right-4 text-white/60 hover:text-white"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-3 mb-3 text-[#C5A880]">
              <activeSafetyModal.icon size={22} />
              <h4 className="text-base font-bold text-white">{activeSafetyModal.title}</h4>
            </div>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
              {activeSafetyModal.description}
            </p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        
        {/* Main 2-Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start mb-16 sm:mb-20">
          
          {/* Left Column: Specifications & Feature Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#C5A880] uppercase block mb-2 font-bold">
                RESIDENTIAL FLAGSHIP
              </span>
              <h2 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none text-white mb-2">
                GE 360
              </h2>
              <p className="text-xs sm:text-sm text-[#DFCAAE] tracking-widest uppercase font-bold mb-4 font-mono">
                HYDROELECTRIC PANORAMIC HOME LIFT
              </p>
              <p className="text-sm sm:text-base text-white/70 font-medium leading-relaxed mb-6">
                Full 360° glass sightlines engineered for open residential atriums without masonry shaft walls.
              </p>

              {/* Feature Box 1: Enclosure */}
              <div className="bg-[#0c0c0c] border border-white/10 p-5 rounded-none mb-3.5">
                <div 
                  className="flex items-center justify-between cursor-pointer md:cursor-default"
                  onClick={() => setEnclosureOpen(!enclosureOpen)}
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] block mb-1">
                      ENCLOSURE
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      Panoramic Glass Enclosure
                    </h3>
                  </div>
                  <ChevronDown 
                    size={18} 
                    className={`text-white/60 md:hidden transition-transform ${enclosureOpen ? "rotate-180" : ""}`} 
                  />
                </div>
                {enclosureOpen && (
                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed mt-2 font-medium">
                    All-round visual transparency for natural lighting, aesthetic continuity, and a spacious feel.
                  </p>
                )}
              </div>

              {/* Feature Box 2: Installation */}
              <div className="bg-[#0c0c0c] border border-white/10 p-5 rounded-none mb-6">
                <div 
                  className="flex items-center justify-between cursor-pointer md:cursor-default"
                  onClick={() => setInstallationOpen(!installationOpen)}
                >
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] block mb-1">
                      INSTALLATION
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      Zero-Pit Installation
                    </h3>
                  </div>
                  <ChevronDown 
                    size={18} 
                    className={`text-white/60 md:hidden transition-transform ${installationOpen ? "rotate-180" : ""}`} 
                  />
                </div>
                {installationOpen && (
                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed mt-2 font-medium">
                    Installs directly on existing columns or open floor voids without deep foundation excavation or shaft construction.
                  </p>
                )}
              </div>
            </div>

            {/* Download Brochure Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-6 py-3.5 bg-[#C5A880] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#DFCAAE] transition-colors rounded-none flex items-center justify-center gap-2"
            >
              <span>DOWNLOAD BROCHURE</span>
              <span>&darr;</span>
            </button>
          </div>

          {/* Right Column: Interactive Gallery */}
          <div className="lg:col-span-7 flex flex-col">
            
            {/* Main Stage Image */}
            <div className="relative h-[320px] sm:h-[420px] md:h-[480px] w-full overflow-hidden bg-[#0c0c0c] border border-white/10 rounded-none group">
              <Image 
                src={activeAngle.src} 
                alt={`Globus GE 360 - ${activeAngle.title}`} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />

              {/* Caption Overlay */}
              <div className="absolute bottom-5 left-5 right-14 text-white">
                <p className="text-base sm:text-lg font-bold tracking-tight">{activeAngle.title}</p>
                <span className="text-[11px] font-mono tracking-widest uppercase text-white/60 block mt-0.5">
                  {activeAngle.location}
                </span>
              </div>

              {/* Expand / Fullscreen Button */}
              <button 
                onClick={() => setIsFullscreen(true)}
                className="absolute bottom-5 right-5 p-2.5 bg-black/70 hover:bg-black text-white border border-white/20 hover:border-white/50 transition-colors rounded-none"
                aria-label="Expand image"
              >
                <Maximize2 size={16} />
              </button>
            </div>

            {/* Carousel Controls & Thumbnails */}
            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="h-14 sm:h-16 px-3 bg-[#0c0c0c] border border-white/10 hover:border-[#C5A880] text-white hover:text-[#C5A880] transition-colors rounded-none flex items-center justify-center shrink-0"
                aria-label="Previous image"
              >
                <ChevronLeft size={18} />
              </button>

              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 flex-1">
                {GE360_ANGLES.map((angle, idx) => {
                  const isActive = idx === activeAngleIndex;
                  return (
                    <button
                      key={angle.src}
                      onClick={() => setActiveAngleIndex(idx)}
                      className={`relative h-14 sm:h-16 w-full overflow-hidden rounded-none transition-all ${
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

              <button
                onClick={handleNext}
                className="h-14 sm:h-16 px-3 bg-[#0c0c0c] border border-white/10 hover:border-[#C5A880] text-white hover:text-[#C5A880] transition-colors rounded-none flex items-center justify-center shrink-0"
                aria-label="Next image"
              >
                <ChevronRight size={18} />
              </button>
            </div>

          </div>

        </div>

        {/* Built-In Safety Systems Strip */}
        <div className="pt-8 border-t border-white/10">
          
          {/* Desktop Layout */}
          <div className="hidden lg:grid grid-cols-12 gap-6 items-center">
            <div className="col-span-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block leading-relaxed">
                BUILT-IN SAFETY<br />SYSTEMS
              </span>
            </div>

            <div className="col-span-9 grid grid-cols-4 gap-4">
              {SAFETY_FEATURES.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-[#0c0c0c] border border-white/10 p-5 rounded-none hover:border-[#C5A880]/40 transition-colors flex flex-col justify-start"
                >
                  <div className="flex items-center gap-2 mb-2.5 text-[#C5A880]">
                    <item.icon size={18} />
                    <h4 className="text-xs font-bold text-white">{item.title}</h4>
                  </div>
                  <p className="text-[11px] text-white/60 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet Layout */}
          <div className="lg:hidden">
            <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block mb-4">
              BUILT-IN SAFETY SYSTEMS
            </span>
            <div className="space-y-2">
              {SAFETY_FEATURES.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSafetyModal(item)}
                  className="w-full bg-[#0c0c0c] border border-white/10 p-4 rounded-none flex items-center justify-between text-left hover:border-[#C5A880]/50 transition-colors"
                >
                  <div className="flex items-center gap-3 text-[#C5A880]">
                    <item.icon size={18} />
                    <span className="text-xs font-bold text-white">{item.title}</span>
                  </div>
                  <ChevronRight size={16} className="text-white/40" />
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
