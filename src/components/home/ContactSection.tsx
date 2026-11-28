"use client";

import { useState } from "react";
import { ContactForm } from "@/components/shared/ContactForm";
import { Phone, MessageSquare, MapPin, Box, ChevronRight, ChevronUp } from "lucide-react";

export function ContactSection() {
  const [mobileFormOpen, setMobileFormOpen] = useState(true);

  return (
    <section id="contact" className="relative z-20 py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 lg:px-24 bg-black text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 sm:pb-12 mb-10 sm:mb-16 gap-6 border-b border-white/10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block mb-2">
              DIRECT CONSULTATION
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white leading-none">
              Start Your Project
            </h2>
          </div>
          <div className="max-w-md md:border-l md:border-white/20 md:pl-6">
            <p className="text-sm sm:text-base text-white/70 font-medium leading-relaxed">
              Review the dimensions and select the right elevator system with our senior engineering team in Noida.
            </p>
          </div>
        </div>

        {/* 2-Column Responsive Layout (matches Image 2 desktop & mobile mockups) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Get In Touch & Stylized Dark Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0c0c0c] border border-white/10 p-6 sm:p-8 rounded-none space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block">
                GET IN TOUCH
              </span>

              {/* Two Quick Action Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <a 
                  href="tel:+919931334433" 
                  className="py-3.5 px-3 bg-[#C5A880] hover:bg-[#DFCAAE] text-black text-xs font-bold tracking-widest uppercase transition-colors rounded-none flex items-center justify-center gap-2"
                >
                  <Phone size={14} className="shrink-0" />
                  <span>CALL US</span>
                </a>
                <a 
                  href="https://wa.me/919931334433?text=Hi%20Globus%20Elevators%2C%20I%20would%20like%20to%20request%20an%20engineering%20consultation" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="py-3.5 px-3 bg-transparent border border-white/20 hover:border-[#C5A880] text-white hover:text-[#C5A880] text-xs font-bold tracking-widest uppercase transition-colors rounded-none flex items-center justify-center gap-2"
                >
                  <MessageSquare size={14} className="shrink-0" />
                  <span>WHATSAPP</span>
                </a>
              </div>

              {/* Headquarters Details */}
              <div className="flex items-start gap-3 pt-2">
                <MapPin size={18} className="text-[#C5A880] shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-white leading-tight">Headquarters (Noida)</h4>
                    <span className="text-[10px] font-mono uppercase bg-[#C5A880]/15 text-[#C5A880] px-1.5 py-0.5">HQ</span>
                  </div>
                  <p className="text-xs text-white/60 mt-1 leading-relaxed">
                    A-76, Sector-63, Noida, Uttar Pradesh, India.
                  </p>
                </div>
              </div>

              {/* Regional Offices Strip */}
              <div className="border-t border-white/10 pt-4 space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C5A880] font-bold block">
                  REGIONAL OFFICES
                </span>

                <div className="space-y-2.5 text-xs">
                  {/* Kerala Office */}
                  <div className="bg-black/40 p-2.5 border border-white/5 rounded-none">
                    <span className="text-white font-bold block">Kerala Office</span>
                    <p className="text-[11px] text-white/60 mt-0.5 leading-relaxed">
                      A #114, Next to Ameena Hospital, Perinthalmanna Post, Malappuram District, Kerala – 679322
                    </p>
                  </div>

                  {/* Kolkata Office */}
                  <div className="bg-black/40 p-2.5 border border-white/5 rounded-none">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-bold">Kolkata Office</span>
                      <a href="tel:+919204816259" className="text-[10px] font-mono text-[#C5A880] hover:underline">+91 92048 16259</a>
                    </div>
                    <p className="text-[11px] text-white/60 mt-0.5 leading-relaxed">
                      101, 1st Floor, Chader Hi Land Willows, New Town Action Area, Kolkata – 700135
                    </p>
                  </div>

                  {/* Ranchi Office */}
                  <div className="bg-black/40 p-2.5 border border-white/5 rounded-none">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-bold">Ranchi Office</span>
                      <a href="tel:+919973863786" className="text-[10px] font-mono text-[#C5A880] hover:underline">+91 99738 63786</a>
                    </div>
                    <p className="text-[11px] text-white/60 mt-0.5 leading-relaxed">
                      1st Floor, Mahindra Arcade, Opp Kashmir Vastralaya, Main Road, Ranchi – 834001
                    </p>
                  </div>
                </div>
              </div>

              {/* Service Coverage Details */}
              <div className="flex items-start gap-3 pt-1 border-t border-white/10">
                <Box size={18} className="text-[#C5A880] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-white/80 font-bold block">
                    OUR SERVICE COVERAGE
                  </span>
                  <p className="text-xs text-white/60 mt-1 leading-relaxed">
                    Delhi NCR, Noida, U.P., Kerala, West Bengal, Jharkhand, Punjab, Haryana
                  </p>
                </div>
              </div>

              {/* Stylized Dark Architectural Map Preview */}
              <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#070707] border border-white/10 rounded-none">
                <svg 
                  className="absolute inset-0 w-full h-full opacity-60" 
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 400 200"
                  preserveAspectRatio="xMidYMid slice"
                >
                  {/* Grid / Streets */}
                  <line x1="-50" y1="40" x2="450" y2="120" stroke="#333" strokeWidth="2.5" />
                  <line x1="-50" y1="120" x2="450" y2="200" stroke="#2a2a2a" strokeWidth="2" />
                  <line x1="80" y1="-20" x2="20" y2="220" stroke="#2a2a2a" strokeWidth="1.5" />
                  <line x1="180" y1="-20" x2="100" y2="220" stroke="#444" strokeWidth="3" />
                  <line x1="280" y1="-20" x2="220" y2="220" stroke="#333" strokeWidth="2" />
                  <line x1="380" y1="-20" x2="310" y2="220" stroke="#222" strokeWidth="1.5" />
                  
                  {/* Secondary roads */}
                  <line x1="120" y1="30" x2="240" y2="10" stroke="#222" strokeWidth="1" />
                  <line x1="150" y1="90" x2="300" y2="60" stroke="#222" strokeWidth="1" />
                  <line x1="60" y1="150" x2="250" y2="170" stroke="#222" strokeWidth="1" />

                  {/* Sector Labels */}
                  <text x="50" y="70" fill="#777" fontSize="10" fontFamily="monospace">Sector 62</text>
                  <text x="170" y="145" fill="#777" fontSize="10" fontFamily="monospace">Sector 63</text>
                  <text x="310" y="175" fill="#555" fontSize="10" fontFamily="monospace">Noida</text>

                  {/* Globus Marker Pin */}
                  <g transform="translate(195, 80)">
                    <circle cx="0" cy="0" r="10" fill="#C5A880" fillOpacity="0.2" />
                    <circle cx="0" cy="0" r="4" fill="#C5A880" />
                    <text x="10" y="4" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Globus Elevators</text>
                  </g>
                </svg>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Right Column: Specification Inquiry Form */}
          <div className="lg:col-span-7 bg-[#0c0c0c] border border-white/10 p-6 sm:p-8 rounded-none">
            
            {/* Mobile Form Toggle Header */}
            <div 
              className="flex items-center justify-between cursor-pointer lg:cursor-default mb-6"
              onClick={() => setMobileFormOpen(!mobileFormOpen)}
            >
              <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block">
                REQUEST ENGINEERING SPECIFICATIONS
              </span>
              <div className="lg:hidden text-white/60">
                {mobileFormOpen ? <ChevronUp size={18} /> : <ChevronRight size={18} />}
              </div>
            </div>

            {/* Form */}
            {mobileFormOpen && (
              <ContactForm 
                idPrefix="consult" 
                buttonText="SUBMIT INQUIRY" 
                source="Homepage Spec Request" 
              />
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
