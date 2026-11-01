import { HeroScrollytelling } from "@/components/home/HeroScrollytelling";
import { GE360Showcase } from "@/components/products/GE360Showcase";
import { ContactSection } from "@/components/home/ContactSection";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-x-clip">
      {/* Scrollytelling Hero */}
      <HeroScrollytelling />

      {/* 01 // Identity & Scope */}
      <section className="relative z-20 py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 lg:px-24 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 sm:pb-12 mb-10 sm:mb-16 gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] block mb-2">
                About Globus
              </span>
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none text-white">
                Globus Elevators
              </h2>
              <p className="text-sm sm:text-base text-[#DFCAAE] tracking-wider uppercase font-bold mt-2 font-mono">
                Reaching Newer Heights
              </p>
            </div>
            <div className="max-w-md">
              <p className="text-sm sm:text-base text-white/70 font-medium leading-relaxed">
                Precision vertical transportation for residential villas, corporate offices, and industrial facilities.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            {/* Visual: Client Geometric Glass Facade */}
            <div className="lg:col-span-7 relative h-[320px] sm:h-[420px] md:h-[500px] lg:h-[540px] w-full overflow-hidden bg-neutral-950 border border-white/10 group">
              <Image 
                src="/imgs/geometric_glass_facade.png" 
                alt="Globus Elevators Geometric Facade Architecture" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-1000" 
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-sm sm:text-base font-bold">Residential Villa Integration</p>
                <span className="text-[11px] font-mono text-white/60">Custom Exterior Hoistway</span>
              </div>
            </div>
            
            {/* Engineering Highlights */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-4 text-white">
                Zero Pit Excavation. Zero Machine Room.
              </h3>
              <p className="text-sm sm:text-base text-white/70 font-medium leading-relaxed mb-6">
                Engineered to eliminate structural alterations. Compact footprints starting from 3x4 ft running on standard household 215V electrical power.
              </p>
              
              {/* Stat Cards */}
              <div className="grid grid-cols-2 gap-3.5 pt-2">
                <div className="bg-neutral-950 p-4 border border-white/5 hover:border-[#C5A880]/30 transition-colors">
                  <span className="text-2xl sm:text-3xl font-black block font-mono text-[#C5A880]">0 mm</span>
                  <span className="text-xs font-semibold uppercase text-white/60 mt-1 block">Pit Depth Required</span>
                </div>
                <div className="bg-neutral-950 p-4 border border-white/5 hover:border-[#C5A880]/30 transition-colors">
                  <span className="text-2xl sm:text-3xl font-black block font-mono text-[#C5A880]">215 V</span>
                  <span className="text-xs font-semibold uppercase text-white/60 mt-1 block">Single Phase Power</span>
                </div>
                <div className="bg-neutral-950 p-4 border border-white/5 hover:border-[#C5A880]/30 transition-colors">
                  <span className="text-2xl sm:text-3xl font-black block font-mono text-[#C5A880]">100%</span>
                  <span className="text-xs font-semibold uppercase text-white/60 mt-1 block">Safety Interlocked</span>
                </div>
                <div className="bg-neutral-950 p-4 border border-white/5 hover:border-[#C5A880]/30 transition-colors">
                  <span className="text-2xl sm:text-3xl font-black block font-mono text-[#C5A880]">24/7</span>
                  <span className="text-xs font-semibold uppercase text-white/60 mt-1 block">Noida Service Desk</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link 
                  href="/products" 
                  className="px-6 py-3.5 bg-[#C5A880] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#DFCAAE] transition-colors"
                >
                  Our Elevators &rarr;
                </Link>
                <Link 
                  href="/contact" 
                  className="px-6 py-3.5 border border-[#C5A880]/50 text-[#DFCAAE] text-xs font-bold tracking-widest uppercase hover:bg-[#C5A880] hover:text-black transition-colors"
                >
                  Contact Engineers
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 02 // Flagship Spotlight: GE 360 */}
      <GE360Showcase />

      {/* 03 // Core Offerings */}
      <section className="relative z-20 py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 lg:px-24 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 sm:pb-12 mb-10 sm:mb-16 gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] block mb-2">
                Elevator Systems
              </span>
              <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white">
                Core Offerings
              </h2>
            </div>
            <p className="text-sm sm:text-base text-white/70 max-w-md font-medium">
              Three configurations engineered for private residences, commercial buildings, and industrial logistics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Category 1: Home Lifts */}
            <div className="flex flex-col justify-between border border-white/5 bg-neutral-950 p-6 sm:p-8 hover:border-[#C5A880]/30 transition-all shadow-xl group">
              <div>
                <div className="relative h-60 sm:h-64 w-full mb-6 overflow-hidden bg-black border border-white/5">
                  <Image 
                    src="/imgs/glass_fretwork_elevator.png" 
                    alt="Globus Residential Glass Elevator with Decorative Fretwork" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C5A880] mb-1.5 block">
                  Residential Mobility
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2.5 text-white">
                  Home Lifts
                </h3>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-4 font-medium">
                  Hydraulic and traction zero-pit lifts with panoramic glass, hardwood, or decorative jaali panels.
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-mono text-[#DFCAAE] mb-6">
                  <span className="bg-[#C5A880]/10 px-2.5 py-1 border border-[#C5A880]/20">2 to 5 Floors</span>
                  <span className="bg-[#C5A880]/10 px-2.5 py-1 border border-[#C5A880]/20">Up to 4 Pax</span>
                  <span className="bg-[#C5A880]/10 px-2.5 py-1 border border-[#C5A880]/20">215V Power</span>
                </div>
              </div>
              <div>
                <Link 
                  href="/products#residential" 
                  className="w-full py-3 px-4 bg-white/5 hover:bg-[#C5A880] text-[#DFCAAE] hover:text-black border border-[#C5A880]/40 hover:border-[#C5A880] text-xs font-bold tracking-wider uppercase transition-colors text-center block"
                >
                  View Home Lifts &rarr;
                </Link>
              </div>
            </div>

            {/* Category 2: Commercial Lifts */}
            <div className="flex flex-col justify-between border border-white/5 bg-neutral-950 p-6 sm:p-8 hover:border-[#C5A880]/30 transition-all shadow-xl group">
              <div>
                <div className="relative h-60 sm:h-64 w-full mb-6 overflow-hidden bg-black border border-white/5">
                  <Image 
                    src="/commercial_elevator.jpg" 
                    alt="Globus Commercial Modern Elevator" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C5A880] mb-1.5 block">
                  Corporate &amp; Retail
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2.5 text-white">
                  Commercial Lifts
                </h3>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-4 font-medium">
                  MRL gearless passenger systems for corporate towers, hotels, and retail plazas.
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-mono text-[#DFCAAE] mb-6">
                  <span className="bg-[#C5A880]/10 px-2.5 py-1 border border-[#C5A880]/20">8 to 26 Pax</span>
                  <span className="bg-[#C5A880]/10 px-2.5 py-1 border border-[#C5A880]/20">Up to 2.5 m/s</span>
                  <span className="bg-[#C5A880]/10 px-2.5 py-1 border border-[#C5A880]/20">MRL Gearless</span>
                </div>
              </div>
              <div>
                <Link 
                  href="/products#commercial" 
                  className="w-full py-3 px-4 bg-white/5 hover:bg-[#C5A880] text-[#DFCAAE] hover:text-black border border-[#C5A880]/40 hover:border-[#C5A880] text-xs font-bold tracking-wider uppercase transition-colors text-center block"
                >
                  Commercial Specs &rarr;
                </Link>
              </div>
            </div>

            {/* Category 3: Specialized & Industrial Systems */}
            <div className="flex flex-col justify-between border border-white/5 bg-neutral-950 p-6 sm:p-8 hover:border-[#C5A880]/30 transition-all shadow-xl group">
              <div>
                <div className="relative h-60 sm:h-64 w-full mb-6 overflow-hidden bg-black border border-white/5">
                  <Image 
                    src="/freight_elevator.jpg" 
                    alt="Globus Industrial Freight and Logistics Elevator" 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C5A880] mb-1.5 block">
                  Logistics &amp; Parking
                </span>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2.5 text-white">
                  Specialized &amp; Industrial Systems
                </h3>
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-4 font-medium">
                  Heavy industrial goods elevators, hydraulic car parking stackers, and rugged freight hoists.
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-mono text-[#DFCAAE] mb-6">
                  <span className="bg-[#C5A880]/10 px-2.5 py-1 border border-[#C5A880]/20">500 - 5,000 kg</span>
                  <span className="bg-[#C5A880]/10 px-2.5 py-1 border border-[#C5A880]/20">Auto Parking</span>
                  <span className="bg-[#C5A880]/10 px-2.5 py-1 border border-[#C5A880]/20">Heavy Duty</span>
                </div>
              </div>
              <div>
                <Link 
                  href="/products#industrial" 
                  className="w-full py-3 px-4 bg-white/5 hover:bg-[#C5A880] text-[#DFCAAE] hover:text-black border border-[#C5A880]/40 hover:border-[#C5A880] text-xs font-bold tracking-wider uppercase transition-colors text-center block"
                >
                  Specialized Systems &rarr;
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 04 // Visual Project Gallery */}
      <section className="relative z-20 py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 lg:px-24 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 sm:pb-12 mb-10 sm:mb-14 gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] block mb-2">
                Recent Projects
              </span>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
                Realized Installations
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-white/60 max-w-md font-medium">
              Photography from recent residential and commercial installations across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            
            <div className="group overflow-hidden bg-neutral-950 border border-white/5 hover:border-white/15 transition-all p-3.5 sm:p-4">
              <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-black mb-3">
                <Image 
                  src="/new/360_3.jpeg" 
                  alt="Globus GE 360 Double-Height Villa Atrium Installation" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <h4 className="text-sm font-bold text-white">GE 360 Villa Atrium Centerpiece</h4>
              <p className="text-xs text-white/50 font-mono mt-0.5">Double-Height Panoramic Glass Tower</p>
            </div>

            <div className="group overflow-hidden bg-neutral-950 border border-white/5 hover:border-white/15 transition-all p-3.5 sm:p-4">
              <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-black mb-3">
                <Image 
                  src="/new/hydro.jpeg" 
                  alt="Cantilevered Hydraulic Residential Elevator" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <h4 className="text-sm font-bold text-white">Cantilevered Hydraulic Home Lift</h4>
              <p className="text-xs text-white/50 font-mono mt-0.5">Exterior Weather-Proof Hoistway</p>
            </div>

            <div className="group overflow-hidden sm:col-span-2 lg:col-span-1 bg-neutral-950 border border-white/5 hover:border-white/15 transition-all p-3.5 sm:p-4">
              <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-black mb-3">
                <Image 
                  src="/new/360.webp" 
                  alt="Globus GE 360 Interior Cabin with Ambient Lighting" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <h4 className="text-sm font-bold text-white">Architectural Cabin Interior</h4>
              <p className="text-xs text-white/50 font-mono mt-0.5">Ambient LED &bull; Black Anodized Steel</p>
            </div>

          </div>

          <div className="mt-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-neutral-950 p-6 border border-white/5">
            <span className="text-xs font-mono text-[#DFCAAE]/70">Residential &bull; Panoramic &bull; Commercial Installations</span>
            <Link 
              href="/gallery" 
              className="px-5 py-2.5 bg-[#C5A880] text-black text-xs font-bold tracking-widest uppercase hover:bg-[#DFCAAE] transition-colors"
            >
              Explore Full Gallery &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 05 // How We Work */}
      <section className="relative z-20 py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 lg:px-24 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 sm:pb-12 mb-12 sm:mb-16 gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] block mb-2">
                Execution
              </span>
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white">
                How We Work
              </h2>
            </div>
            <p className="text-base sm:text-lg text-white/70 max-w-md font-medium leading-relaxed">
              A transparent, white-glove process from your first architectural blueprint to final safety certification.
            </p>
          </div>

          <div className="space-y-8 sm:space-y-10">
            
            {/* Step 1 Card */}
            <div className="bg-neutral-950 p-6 sm:p-10 lg:p-12 border border-white/5 hover:border-[#C5A880]/30 transition-all shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-center">
              <div className="order-2 md:order-1 flex flex-col justify-center">
                <span className="text-5xl sm:text-7xl lg:text-8xl font-black text-[#C5A880]/30 mb-2 sm:mb-4 block leading-none font-mono">01.</span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-4 text-white">Site Survey &amp; Blueprint Review</h3>
                <p className="text-base sm:text-lg text-white/70 leading-relaxed font-medium">
                  We analyze your building blueprints and conduct an on-site structural assessment to tailor the exact hoistway, load, and aesthetic parameters.
                </p>
              </div>
              <div className="order-1 md:order-2 relative h-[280px] sm:h-[340px] lg:h-[400px] w-full overflow-hidden bg-black group">
                <Image src="/journey_1.png" alt="Consultation and Blueprint Review" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Step 2 Card */}
            <div className="bg-neutral-950 p-6 sm:p-10 lg:p-12 border border-white/5 hover:border-[#C5A880]/30 transition-all shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-center">
              <div className="relative h-[280px] sm:h-[340px] lg:h-[400px] w-full overflow-hidden bg-black group">
                <Image src="/journey_2.png" alt="Precision Manufacturing" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-5xl sm:text-7xl lg:text-8xl font-black text-[#C5A880]/30 mb-2 sm:mb-4 block leading-none font-mono">02.</span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-4 text-white">Precision Manufacturing</h3>
                <p className="text-base sm:text-lg text-white/70 leading-relaxed font-medium">
                  Components enter our fabrication facility, forging structural steel cabins and precision German hydraulic valving built for lifetime durability.
                </p>
              </div>
            </div>

            {/* Step 3 Card */}
            <div className="bg-neutral-950 p-6 sm:p-10 lg:p-12 border border-white/5 hover:border-[#C5A880]/30 transition-all shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-center">
              <div className="order-2 md:order-1 flex flex-col justify-center">
                <span className="text-5xl sm:text-7xl lg:text-8xl font-black text-[#C5A880]/30 mb-2 sm:mb-4 block leading-none font-mono">03.</span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-4 text-white">Clean Installation &amp; AMC</h3>
                <p className="text-base sm:text-lg text-white/70 leading-relaxed font-medium">
                  Our certified technical team conducts clean, non-intrusive on-site installation, safety drop calibration, and ongoing annual maintenance care.
                </p>
              </div>
              <div className="order-1 md:order-2 relative h-[280px] sm:h-[340px] lg:h-[400px] w-full overflow-hidden bg-black group">
                <Image src="/journey_3.png" alt="Clean Installation and AMC" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 06 // Integrated Contact Section */}
      <ContactSection />
    </main>
  );
}
