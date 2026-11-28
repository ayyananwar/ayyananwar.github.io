import { ContactForm } from "@/components/shared/ContactForm";
import { Phone, MessageSquare, MapPin, Box } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Globus Elevators",
  description: "Schedule a site dimension survey or discuss architectural elevator plans with Globus Elevators engineers across our Noida, Kerala, Kolkata, and Ranchi offices.",
};

export default function ContactPage() {
  return (
    <main className="bg-black text-white selection:bg-[#C5A880] selection:text-black pt-28 sm:pt-36 pb-20 min-h-screen">
      <div className="container mx-auto px-5 sm:px-8 md:px-12 max-w-7xl">
        
        {/* Top Header */}
        <header className="pb-8 sm:pb-12 mb-8 sm:mb-12 border-b border-white/10">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block mb-2">
            DIRECT CONSULTATION
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight mb-3">
            Contact Our Engineers
          </h1>
          <p className="text-sm sm:text-base text-white/70 max-w-xl font-medium leading-relaxed mb-6">
            Review site dimensions and select the right elevator system with our engineering teams across India.
          </p>

          {/* Action Strip */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
            <a 
              href="tel:+919931334433" 
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C5A880] hover:bg-[#DFCAAE] text-black text-xs font-bold tracking-widest uppercase transition-colors rounded-none"
            >
              <Phone size={14} />
              <span>Call Us</span>
            </a>
            <a 
              href="https://wa.me/919931334433?text=Hi%20Globus%20Elevators%2C%20I%20would%20like%20to%20request%20a%20consultation" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent border border-white/20 hover:border-[#C5A880] text-white hover:text-[#C5A880] text-xs font-bold tracking-widest uppercase transition-colors rounded-none"
            >
              <MessageSquare size={14} />
              <span>WhatsApp</span>
            </a>
          </div>
        </header>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Main Form: Prioritized on Mobile */}
          <div className="lg:col-span-7 bg-[#0c0c0c] border border-white/10 p-6 sm:p-8 md:p-10 rounded-none shadow-2xl">
            <div className="mb-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] font-bold block mb-1">
                INQUIRY SUBMISSION
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Request Engineering Specifications
              </h2>
            </div>
            
            <ContactForm idPrefix="contact-page" buttonText="SUBMIT INQUIRY" source="Dedicated Contact Page" />
          </div>

          {/* Details & Regional Offices */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Headquarters Card */}
            <div className="border border-white/10 p-6 sm:p-7 bg-[#0c0c0c] rounded-none shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-[#C5A880] text-xs font-mono uppercase font-bold">
                  <MapPin size={14} />
                  <span>Headquarters</span>
                </div>
                <span className="text-[10px] font-mono uppercase bg-[#C5A880]/15 text-[#C5A880] px-2 py-0.5 font-bold">
                  NORTH / HQ
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-1.5">Globus Elevators (Noida)</h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-4 font-mono">
                A-76, Sector-63, Noida,<br />
                Uttar Pradesh, India.
              </p>
              <div className="bg-black/60 p-4 border border-white/10 rounded-none space-y-1.5 text-xs font-mono text-white/80">
                <p>
                  Direct: <a href="tel:+919931334433" className="text-[#C5A880] hover:underline">+91 99313 34433</a>
                </p>
                <p>
                  Alternate: <a href="tel:+919031761990" className="text-[#C5A880] hover:underline">+91 90317 61990</a>
                </p>
                <p>
                  Email: <a href="mailto:info@globuselevators.com" className="text-[#C5A880] hover:underline">info@globuselevators.com</a>
                </p>
              </div>
            </div>

            {/* Regional Offices Card */}
            <div className="border border-white/10 p-6 sm:p-7 bg-[#0c0c0c] rounded-none shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-[#C5A880] text-xs font-mono uppercase font-bold">
                <MapPin size={14} />
                <span>Regional Offices</span>
              </div>

              {/* Kerala Office */}
              <div className="bg-black/60 p-4 border border-white/5 rounded-none">
                <div className="flex justify-between items-center mb-1.5">
                  <h4 className="font-bold text-white text-xs sm:text-sm">Kerala Office</h4>
                  <span className="text-[10px] font-mono text-[#C5A880] uppercase">South Zone</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-mono">
                  A #114, Next to Ameena Hospital,<br />
                  Perinthalmanna Post,<br />
                  Malappuram District, Kerala – 679322
                </p>
              </div>

              {/* Kolkata Office */}
              <div className="bg-black/60 p-4 border border-white/5 rounded-none">
                <div className="flex justify-between items-center mb-1.5">
                  <h4 className="font-bold text-white text-xs sm:text-sm">Kolkata Office</h4>
                  <span className="text-[10px] font-mono text-[#C5A880] uppercase">East Zone</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-mono mb-2">
                  101, First Floor, Chader Hi Land Willows,<br />
                  New Town Action Area, Kolkata – 700135
                </p>
                <p className="text-xs font-mono text-white/80">
                  Contact: <a href="tel:+919204816259" className="text-[#C5A880] hover:underline">+91 92048 16259</a>
                </p>
              </div>

              {/* Ranchi Office */}
              <div className="bg-black/60 p-4 border border-white/5 rounded-none">
                <div className="flex justify-between items-center mb-1.5">
                  <h4 className="font-bold text-white text-xs sm:text-sm">Ranchi Office</h4>
                  <span className="text-[10px] font-mono text-[#C5A880] uppercase">Central Zone</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed font-mono mb-2">
                  1st Floor, Mahindra Arcade,<br />
                  Opp Kashmir Vastralaya, Main Road, Ranchi – 834001
                </p>
                <p className="text-xs font-mono text-white/80">
                  Contact: <a href="tel:+919973863786" className="text-[#C5A880] hover:underline">+91 99738 63786</a>
                </p>
              </div>
            </div>

            {/* Regional Hubs Coverage */}
            <div className="border border-white/10 p-6 sm:p-7 bg-[#0c0c0c] rounded-none shadow-xl">
              <div className="flex items-center gap-2 mb-4 text-[#C5A880] text-xs font-mono uppercase font-bold">
                <Box size={14} />
                <span>Pan-India Service Coverage</span>
              </div>
              <div className="space-y-3">
                <div className="bg-black/60 p-3.5 border border-white/10 rounded-none">
                  <span className="font-bold text-white block text-xs">North &amp; NCR</span>
                  <span className="text-xs text-white/60">Delhi NCR, Noida, UP, Punjab, Haryana</span>
                </div>
                <div className="bg-black/60 p-3.5 border border-white/10 rounded-none">
                  <span className="font-bold text-white block text-xs">Central &amp; East</span>
                  <span className="text-xs text-white/60">Kolkata (WB), Ranchi (Jharkhand), Bihar, Bhopal (MP), Chhattisgarh, Odisha, Assam</span>
                </div>
                <div className="bg-black/60 p-3.5 border border-white/10 rounded-none">
                  <span className="font-bold text-white block text-xs">South &amp; West</span>
                  <span className="text-xs text-white/60">Malappuram (Kerala), Karnataka, Pusad (Maharashtra)</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Map */}
        <div className="mt-12 sm:mt-16 border border-white/10 rounded-none overflow-hidden relative h-[240px] sm:h-[320px]">
          <iframe
            src="https://maps.google.com/maps?q=Globus%20Elevators%2C%20Ranchi&t=&z=17&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(1) invert(1) contrast(1.2) brightness(0.8)" }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Globus Elevators Location"
            className="absolute inset-0 z-0"
          />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
        </div>

      </div>
    </main>
  );
}
