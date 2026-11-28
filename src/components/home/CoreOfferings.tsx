"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const OFFERINGS = [
  {
    id: "residential",
    tag: "RESIDENTIAL SYSTEMS",
    title: "Home Lifts",
    description: "Hydraulic and traction home lifts with panoramic glass, bespoke cabins, and customized wall panels.",
    image: "/imgs/geometric_glass_facade.png",
    link: "/products#residential",
    cta: "VIEW HOME LIFTS",
    isPrimary: true,
  },
  {
    id: "commercial",
    tag: "COMMERCIAL SYSTEMS",
    title: "Commercial Lifts",
    description: "Mid- to high-capacity passenger and service lifts for corporate towers, hotels, and public spaces.",
    image: "/commercial_elevator.jpg",
    link: "/products#commercial",
    cta: "COMMERCIAL SPECS",
    isPrimary: false,
  },
  {
    id: "industrial",
    tag: "INDUSTRIAL SYSTEMS",
    title: "Specialized & Industrial Systems",
    description: "Heavy-duty industrial goods elevators, hydraulic car parking systems, and tailored freight solutions.",
    image: "/freight_elevator.jpg",
    link: "/products#industrial",
    cta: "SPECIALIZED SYSTEMS",
    isPrimary: false,
  },
];

export function CoreOfferings() {
  return (
    <section className="relative z-20 py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 lg:px-24 bg-black text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 sm:pb-12 mb-10 sm:mb-16 gap-6 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block mb-2">
              ELEVATOR SYSTEMS
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-none">
              Core Offerings
            </h2>
          </div>
          <div className="max-w-md md:border-l md:border-white/20 md:pl-6">
            <p className="text-sm sm:text-base text-white/70 font-medium leading-relaxed">
              Three configurations engineered for private residences, commercial buildings, and industrial logistics.
            </p>
          </div>
        </div>

        {/* Desktop 3-Card Grid */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {OFFERINGS.map((item) => (
            <div 
              key={item.id}
              className={`flex flex-col justify-between p-6 sm:p-7 rounded-none bg-[#0c0c0c] transition-all group ${
                item.isPrimary 
                  ? "border border-[#C5A880] shadow-[0_0_20px_rgba(197,168,128,0.1)]" 
                  : "border border-white/10 hover:border-white/25"
              }`}
            >
              <div>
                {/* Visual */}
                <div className="relative h-60 w-full mb-6 overflow-hidden bg-black border border-white/10 rounded-none">
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#C5A880] font-bold mb-2 block">
                  {item.tag}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2.5 text-white">
                  {item.title}
                </h3>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                  {item.description}
                </p>
              </div>

              <div>
                <Link 
                  href={item.link} 
                  className={`w-full py-3.5 px-4 text-xs font-bold tracking-widest uppercase transition-colors text-center block rounded-none flex items-center justify-center gap-2 ${
                    item.isPrimary
                      ? "bg-[#C5A880] text-black hover:bg-[#DFCAAE]"
                      : "border border-[#C5A880] text-[#C5A880] hover:bg-[#C5A880] hover:text-black"
                  }`}
                >
                  <span>{item.cta}</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Horizontal Cards View (matches Image 3 mobile mockup) */}
        <div className="md:hidden space-y-4">
          {OFFERINGS.map((item) => (
            <Link
              key={item.id}
              href={item.link}
              className={`p-4 bg-[#0c0c0c] rounded-none flex items-center gap-4 transition-colors block ${
                item.isPrimary 
                  ? "border border-[#C5A880]" 
                  : "border border-white/10 hover:border-white/30"
              }`}
            >
              <div className="relative w-20 h-20 shrink-0 overflow-hidden bg-black border border-white/10 rounded-none">
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill 
                  className="object-cover" 
                />
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-white mb-1 truncate">{item.title}</h4>
                <p className="text-[11px] text-white/60 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <ArrowRight size={18} className="text-[#C5A880] shrink-0" />
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
