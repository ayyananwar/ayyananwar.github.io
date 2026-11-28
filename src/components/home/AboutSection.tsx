"use client";

import Image from "next/image";
import Link from "next/link";

export function AboutSection() {
  return (
    <section className="relative z-20 pt-28 md:pt-36 pb-16 md:pb-24 px-5 sm:px-8 md:px-12 lg:px-24 bg-black text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block with Title & Subtitle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 sm:pb-10 mb-8 sm:mb-12 gap-6 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block mb-2">
              ABOUT GLOBUS
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none text-white">
              Globus Elevators
            </h1>
          </div>
          
          <div className="max-w-md md:border-l md:border-white/20 md:pl-6">
            <p className="text-sm sm:text-base text-white/70 font-medium leading-relaxed">
              Precision vertical transportation for residential villas, corporate offices, and industrial facilities.
            </p>
          </div>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* Left Visual: Villa Integration Card */}
          <div className="lg:col-span-7 relative h-[320px] sm:h-[420px] md:h-[480px] lg:h-[520px] w-full overflow-hidden bg-[#0c0c0c] border border-white/10 rounded-none group">
            <Image 
              src="/imgs/geometric_glass_facade.png" 
              alt="Residential Villa Integration - Private Residence, India" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-700" 
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
            
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="text-base sm:text-lg font-bold tracking-tight text-white">
                Residential Villa Integration
              </p>
              <span className="text-[11px] font-mono tracking-widest uppercase text-white/60 block mt-1">
                PRIVATE RESIDENCE, INDIA
              </span>
            </div>
          </div>
          
          {/* Right Column: Zero Pit / Zero Machine Room */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-4 text-white leading-tight">
                Zero Pit Excavation.<br />
                Zero Machine Room.
              </h2>
              <p className="text-sm sm:text-base text-white/70 font-medium leading-relaxed mb-6">
                Engineered to eliminate structural alterations. Compact footprint starting from 2x4 ft, running on a standard household 215V electrical power.
              </p>
              
              {/* Stat Cards */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-[#0c0c0c] p-4 sm:p-5 border border-white/10 rounded-none hover:border-[#C5A880]/40 transition-colors">
                  <span className="text-3xl sm:text-4xl font-bold block font-mono text-[#C5A880]">0 mm</span>
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-white/60 mt-1.5 block">
                    PIT DEPTH REQUIRED
                  </span>
                </div>
                <div className="bg-[#0c0c0c] p-4 sm:p-5 border border-white/10 rounded-none hover:border-[#C5A880]/40 transition-colors">
                  <span className="text-3xl sm:text-4xl font-bold block font-mono text-[#C5A880]">215 V</span>
                  <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-white/60 mt-1.5 block">
                    SINGLE PHASE POWER
                  </span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5">
              <Link 
                href="/products" 
                className="px-6 py-3.5 bg-[#C5A880] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#DFCAAE] transition-colors rounded-none text-center flex items-center justify-center gap-2"
              >
                <span>OUR ELEVATORS</span>
                <span>&rarr;</span>
              </Link>
              <Link 
                href="/contact" 
                className="px-6 py-3.5 border border-[#C5A880] text-[#C5A880] text-xs font-bold tracking-widest uppercase hover:bg-[#C5A880] hover:text-black transition-colors rounded-none text-center flex items-center justify-center gap-2"
              >
                <span>CONTACT ENGINEERS</span>
                <span>&rarr;</span>
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
