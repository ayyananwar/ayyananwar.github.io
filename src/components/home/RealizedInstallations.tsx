"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";

const PROJECTS = [
  {
    id: "atrium",
    title: "GE 360 Villa Atrium Centerpiece",
    subtitle: "Double-Height · Panoramic · Glass Tower",
    image: "/new/360_3.jpeg",
  },
  {
    id: "hydraulic",
    title: "Customised Hydraulic Home Lift",
    subtitle: "Exterior · Weather-Proof · Multi-Storey",
    image: "/new/hydro.jpeg",
  },
  {
    id: "cabin",
    title: "Architectural Cabin Install",
    subtitle: "Modern · Lift in Home · Seamless Finish",
    image: "/new/360.webp",
  },
];

export function RealizedInstallations() {
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);

  const handleNextMobile = () => {
    setActiveMobileIndex((prev) => (prev + 1) % PROJECTS.length);
  };

  const activeProject = PROJECTS[activeMobileIndex];

  return (
    <section className="relative z-20 py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 lg:px-24 bg-black text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 sm:pb-12 mb-10 sm:mb-14 gap-6 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block mb-2">
              RECENT PROJECTS
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-none">
              Realized Installations
            </h2>
          </div>
          <div className="max-w-md md:border-l md:border-white/20 md:pl-6">
            <p className="text-sm sm:text-base text-white/70 font-medium leading-relaxed">
              Photography from recent residential and commercial installations across India.
            </p>
          </div>
        </div>

        {/* Desktop 3-Column Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PROJECTS.map((project) => (
            <div 
              key={project.id}
              className="bg-[#0c0c0c] border border-white/10 hover:border-[#C5A880]/40 transition-all rounded-none p-4 group"
            >
              <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-black mb-4 border border-white/10 rounded-none">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
                    {project.title}
                  </h4>
                  <p className="text-[11px] text-white/50 font-mono mt-1">
                    {project.subtitle}
                  </p>
                </div>
                <ArrowRight size={16} className="text-[#C5A880] shrink-0 opacity-70 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Featured Carousel Slider (matches Image 3 mobile mockup) */}
        <div className="md:hidden">
          <div className="bg-[#0c0c0c] border border-white/10 rounded-none p-4 relative">
            <div className="relative h-80 w-full overflow-hidden bg-black border border-white/10 rounded-none mb-4">
              <Image 
                src={activeProject.image} 
                alt={activeProject.title} 
                fill 
                className="object-cover" 
              />
              
              {/* Circular next button on right edge */}
              <button 
                onClick={handleNextMobile}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/80 border border-white/30 text-white flex items-center justify-center rounded-full hover:border-[#C5A880] hover:text-[#C5A880] transition-colors"
                aria-label="Next project"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div>
              <h4 className="text-base font-bold text-white tracking-tight">
                {activeProject.title}
              </h4>
              <p className="text-xs text-white/50 font-mono mt-1">
                {activeProject.subtitle}
              </p>
            </div>

            {/* Pagination dots */}
            <div className="flex justify-center items-center gap-2 mt-4">
              {PROJECTS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveMobileIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === activeMobileIndex 
                      ? "bg-[#C5A880] w-4" 
                      : "bg-white/20"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar Navigation Strip */}
        <div className="mt-12 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 pt-6">
          <span className="text-xs font-mono tracking-widest uppercase text-white/50 hidden sm:inline-block">
            RESIDENTIAL &nbsp;/&nbsp; PANORAMIC &nbsp;/&nbsp; COMMERCIAL &nbsp;INSTALLATIONS
          </span>
          <Link 
            href="/gallery" 
            className="w-full sm:w-auto px-7 py-3.5 bg-[#C5A880] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#DFCAAE] transition-colors rounded-none text-center flex items-center justify-center gap-2"
          >
            <span>EXPLORE FULL GALLERY</span>
            <span>&rarr;</span>
          </Link>
        </div>

      </div>
    </section>
  );
}
