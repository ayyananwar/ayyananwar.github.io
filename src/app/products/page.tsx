"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { BrochureDownloadModal } from "@/components/products/BrochureDownloadModal";
import { GE360Showcase } from "@/components/products/GE360Showcase";

export default function ProductsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState("");
  const [selectedTitle, setSelectedTitle] = useState("");

  const handleDownload = (pdfUrl: string, title: string) => {
    setSelectedPdf(pdfUrl);
    setSelectedTitle(title);
    setIsModalOpen(true);
  };

  return (
    <main className="bg-black text-white pt-28 sm:pt-36 pb-20 selection:bg-[#C5A880] selection:text-black min-h-screen">
      
      <BrochureDownloadModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        pdfUrl={selectedPdf}
        pdfTitle={selectedTitle}
      />

      {/* Header */}
      <section className="container mx-auto px-5 sm:px-8 md:px-12 max-w-7xl mb-12 sm:mb-20">
        <header className="pb-8 sm:pb-12 border-b border-white/10">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block mb-3">
            OUR ELEVATORS
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-4">
            Engineering Systems
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-white/70 max-w-2xl font-medium leading-relaxed">
            Custom manufacturing, assembly, and maintenance calibrated for residential villas, corporate plazas, and industrial facilities.
          </p>
        </header>
      </section>

      {/* Flagship Section: GE 360 */}
      <GE360Showcase />

      {/* Chapter 01: Home Lift Systems */}
      <section id="residential" className="py-16 sm:py-24 px-5 sm:px-8 md:px-12 bg-black text-white border-b border-white/10">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 sm:pb-8 mb-10 sm:mb-14 gap-6 border-b border-white/10">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#C5A880] uppercase font-bold block mb-1">
                RESIDENTIAL MOBILITY
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
                Home Lifts: Hydraulic &amp; Traction
              </h2>
            </div>
            <p className="text-sm sm:text-base text-white/70 max-w-md font-medium">
              Space-efficient zero-pit configurations engineered for private duplexes and villas.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            {/* Visual: Real Hydraulic & Architectural Systems */}
            <div className="lg:col-span-6 space-y-4">
              <div className="relative h-[280px] sm:h-[360px] w-full overflow-hidden bg-[#0c0c0c] group border border-white/10 rounded-none">
                <Image 
                  src="/new/hydro.jpeg" 
                  alt="Globus Cantilevered Residential Hydraulic Elevator" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-3 left-3 bg-black/80 px-2.5 py-1 text-[10px] font-mono text-white border border-white/20 uppercase tracking-wider rounded-none">
                  Exterior Cantilevered Hydraulic Lift
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="relative h-28 sm:h-36 w-full overflow-hidden bg-[#0c0c0c] group border border-white/10 rounded-none">
                  <Image 
                    src="/imgs/glass_fretwork_elevator.png" 
                    alt="Decorative Fretwork Enclosure" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/80 px-2 py-0.5 text-[9px] font-mono text-white/90 rounded-none">
                    Laser-Cut Jaali
                  </div>
                </div>
                <div className="relative h-28 sm:h-36 w-full overflow-hidden bg-[#0c0c0c] group border border-white/10 rounded-none">
                  <Image 
                    src="/new/360.webp" 
                    alt="Interior Cabin Ambient LED Lighting" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/80 px-2 py-0.5 text-[9px] font-mono text-white/90 rounded-none">
                    Ambient LED Cab
                  </div>
                </div>
              </div>
            </div>

            {/* Specifications Cards */}
            <div className="lg:col-span-6">
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-3 text-white">
                Compact Architectural Footprint
              </h3>
              <p className="text-sm sm:text-base text-white/70 mb-6 leading-relaxed font-medium">
                Engineered to fit into tight interior layouts starting from 2x4 ft without structural alterations or dedicated rooftop machine rooms.
              </p>
              
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-[#0c0c0c] p-4 border border-white/10 rounded-none">
                  <span className="text-[11px] font-mono uppercase text-[#C5A880] block mb-1">Max Travel</span>
                  <span className="text-sm sm:text-base font-bold text-white">Up to 5 Floors (13m)</span>
                </div>
                <div className="bg-[#0c0c0c] p-4 border border-white/10 rounded-none">
                  <span className="text-[11px] font-mono uppercase text-[#C5A880] block mb-1">Rated Capacity</span>
                  <span className="text-sm sm:text-base font-bold text-white">2 to 4 Passengers</span>
                </div>
                <div className="bg-[#0c0c0c] p-4 border border-white/10 rounded-none">
                  <span className="text-[11px] font-mono uppercase text-[#C5A880] block mb-1">Power Connection</span>
                  <span className="text-sm sm:text-base font-bold text-white">Single-Phase 215V</span>
                </div>
                <div className="bg-[#0c0c0c] p-4 border border-white/10 rounded-none">
                  <span className="text-[11px] font-mono uppercase text-[#C5A880] block mb-1">Drive Mechanism</span>
                  <span className="text-sm sm:text-base font-bold text-white">Hydraulic or Traction</span>
                </div>
              </div>

              <div className="bg-[#0c0c0c] p-4 border border-white/10 rounded-none mb-6">
                <span className="text-[11px] font-mono uppercase text-[#C5A880] font-bold block mb-1.5">Available Finishes</span>
                <p className="text-xs sm:text-sm text-white/70 font-medium">
                  Toughened panoramic glass &bull; Titanium stainless steel &bull; Decorative jaali fretwork &bull; Italian marble flooring
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button 
                  onClick={() => handleDownload("/Hydroelectric new.pdf", "Hydro-Electric Series Specifications")}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#C5A880] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#DFCAAE] transition-colors rounded-none flex items-center justify-center gap-2"
                >
                  <span>Hydraulic Specs (PDF)</span>
                  <span>&darr;</span>
                </button>
                <button 
                  onClick={() => handleDownload("/traction lift brochure.pdf", "Residential Traction Lift Specifications")}
                  className="w-full sm:w-auto border border-[#C5A880] text-[#C5A880] px-6 py-3.5 text-xs font-bold tracking-widest uppercase hover:bg-[#C5A880] hover:text-black transition-colors rounded-none flex items-center justify-center gap-2"
                >
                  <span>Traction Specs (PDF)</span>
                  <span>&darr;</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Chapter 02: Commercial Elevators */}
      <section id="commercial" className="py-16 sm:py-24 px-5 sm:px-8 md:px-12 bg-black text-white border-b border-white/10">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 sm:pb-8 mb-10 sm:mb-14 gap-6 border-b border-white/10">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#C5A880] uppercase font-bold block mb-1">
                COMMERCIAL INFRASTRUCTURE
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
                Commercial Passenger Lifts
              </h2>
            </div>
            <p className="text-xs sm:text-sm md:text-base text-white/70 max-w-md font-medium">
              Heavy-duty MRL gearless elevator systems for corporate complexes, hotels, and retail centers.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 order-2 lg:order-1 relative h-[320px] sm:h-[420px] lg:h-[500px] w-full overflow-hidden bg-[#0c0c0c] group border border-white/10 rounded-none">
              <Image 
                src="/commercial_elevator.jpg" 
                alt="Commercial High-Speed Modern Elevator Installation" 
                fill 
                className="object-cover transition-all duration-700 group-hover:scale-105"
              />
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-3">
                High-Performance Passenger Transit
              </h3>
              <p className="text-sm sm:text-base text-white/80 mb-6 leading-relaxed font-medium">
                Engineered for maximum passenger flow with advanced VVVF variable frequency drives controlling motor acceleration curves with precision.
              </p>

              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-[#0c0c0c] p-4 border border-white/10 rounded-none">
                  <span className="text-[11px] font-mono uppercase text-[#C5A880] block mb-1">Capacity</span>
                  <span className="text-sm sm:text-base font-bold text-white">8 - 26 Pax</span>
                </div>
                <div className="bg-[#0c0c0c] p-4 border border-white/10 rounded-none">
                  <span className="text-[11px] font-mono uppercase text-[#C5A880] block mb-1">Speed</span>
                  <span className="text-sm sm:text-base font-bold text-white">Up to 2.5 m/s</span>
                </div>
                <div className="bg-[#0c0c0c] p-4 border border-white/10 rounded-none">
                  <span className="text-[11px] font-mono uppercase text-[#C5A880] block mb-1">Dispatching</span>
                  <span className="text-sm sm:text-base font-bold text-white">Duplex / Triplex</span>
                </div>
              </div>

              <div>
                <button 
                  onClick={() => handleDownload("/traction lift brochure.pdf", "Commercial MRL Passenger Elevators")}
                  className="w-full sm:w-auto inline-block border border-[#C5A880] px-6 py-3.5 text-xs font-bold tracking-widest uppercase text-[#C5A880] hover:bg-[#C5A880] hover:text-black transition-colors rounded-none"
                >
                  Commercial Brochure (PDF) &darr;
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Chapter 03: Specialized & Industrial Systems */}
      <section id="industrial" className="py-16 sm:py-24 px-5 sm:px-8 md:px-12 bg-black text-white border-b border-white/10">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-6 sm:pb-8 mb-10 sm:mb-14 gap-6 border-b border-white/10">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#C5A880] uppercase font-bold block mb-1">
                SPECIALIZED &amp; INDUSTRIAL
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
                Specialized &amp; Industrial Systems
              </h2>
            </div>
            <p className="text-sm sm:text-base text-white/70 max-w-md font-medium">
              Heavy goods elevators, automated vehicle parking stackers, and industrial freight platforms.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            
            <div className="lg:col-span-6">
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-3 text-white">
                Industrial Freight &amp; Vehicle Parking
              </h3>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed font-medium mb-6">
                Engineered with heavy-gauge structural steel frames, reinforced diamond-plate floors, and heavy-duty gates capable of sustaining extreme pallet truck and vehicular loads.
              </p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-[#0c0c0c] p-4 border border-white/10 rounded-none">
                  <span className="text-[11px] font-mono uppercase text-[#C5A880] block mb-1">Freight Range</span>
                  <p className="text-sm sm:text-base text-white font-bold">500 kg to 5,000 kg</p>
                </div>
                <div className="bg-[#0c0c0c] p-4 border border-white/10 rounded-none">
                  <span className="text-[11px] font-mono uppercase text-[#C5A880] block mb-1">Vehicle Parking</span>
                  <p className="text-sm sm:text-base text-white font-bold">Hydraulic Stackers</p>
                </div>
              </div>

              <div className="bg-[#0c0c0c] p-4 border border-white/10 rounded-none">
                <span className="text-[11px] font-mono uppercase text-[#C5A880] font-bold block mb-1.5">Safety Redundancy</span>
                <p className="text-xs sm:text-sm text-white/70 font-medium">
                  Automatic Rescue Device (ARD) &bull; Overload warning cells &bull; Guide-rail mechanical safety brakes
                </p>
              </div>
            </div>

            {/* Visual: Industrial Freight Elevator Image */}
            <div className="lg:col-span-6">
              <div className="relative h-[280px] sm:h-[380px] w-full overflow-hidden bg-[#0c0c0c] border border-white/10 rounded-none group">
                <Image 
                  src="/freight_elevator.jpg" 
                  alt="Globus Industrial Freight and Logistics Elevator" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="pt-2">
                <p className="text-xs font-mono text-white/50">Industrial Heavy-Duty Platform &bull; Certified Factory Rated</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 md:px-12 bg-black">
        <div className="container mx-auto max-w-7xl">
          <Link 
            href="/contact" 
            className="group block p-8 sm:p-12 md:p-16 bg-[#0c0c0c] border border-white/10 hover:border-[#C5A880]/50 transition-all rounded-none shadow-2xl"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-mono uppercase block mb-1 text-[#C5A880] font-bold">NEXT STEP</span>
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white group-hover:text-white">
                  Request Engineering Consultation
                </h2>
              </div>
              <span className="px-7 py-3.5 bg-[#C5A880] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#DFCAAE] transition-colors shrink-0 rounded-none flex items-center gap-2">
                <span>Submit Site Blueprints</span>
                <span>&rarr;</span>
              </span>
            </div>
          </Link>
        </div>
      </section>

    </main>
  );
}
