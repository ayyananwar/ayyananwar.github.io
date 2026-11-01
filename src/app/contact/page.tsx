import { ContactForm } from "@/components/shared/ContactForm";
import { Phone, MessageSquare, MapPin } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Globus Elevators",
  description: "Schedule a site dimension survey or discuss architectural elevator plans with Globus Elevators engineers in Noida.",
};

export default function ContactPage() {
  return (
    <main className="bg-black text-white selection:bg-white selection:text-black pt-28 sm:pt-36 pb-20 min-h-screen">
      <div className="container mx-auto px-5 sm:px-8 md:px-12 max-w-7xl">
        
        {/* Top Header */}
        <header className="pb-8 sm:pb-12 mb-8 sm:mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] block mb-2">
            Noida Engineering Office
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight mb-3">
            Contact Our Engineers
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-white/70 max-w-xl font-medium leading-relaxed mb-6">
            Submit your building details below to review elevator feasibility, civil dimensions, and pricing.
          </p>

          {/* Mobile Instant Action Strip */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
            <a 
              href="tel:+919931334433" 
              className="flex items-center justify-center gap-2 px-5 py-3.5 bg-[#C5A880] text-black text-xs font-bold tracking-wider uppercase hover:bg-[#DFCAAE] transition-colors"
            >
              <Phone size={14} />
              <span>Call Us</span>
            </a>
            <a 
              href="https://wa.me/919931334433?text=Hi%20Globus%20Elevators%2C%20I%20would%20like%20to%20request%20a%20consultation" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center gap-2 px-5 py-3.5 bg-[#25D366] text-black text-xs font-bold tracking-wider uppercase hover:opacity-90 transition-opacity"
            >
              <MessageSquare size={14} />
              <span>WhatsApp</span>
            </a>
          </div>
        </header>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Main Form: Prioritized on Mobile */}
          <div className="lg:col-span-7 bg-neutral-950 border border-white/5 p-6 sm:p-8 md:p-10 shadow-2xl">
            <div className="mb-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] block mb-1">Inquiry Form</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Project Feasibility Inquiry
              </h2>
            </div>
            
            <ContactForm idPrefix="contact-page" buttonText="Send Inquiry &rarr;" source="Dedicated Contact Page" theme="dark" />
          </div>

          {/* Details & Regional Coverage */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Headquarters Card */}
            <div className="border border-white/5 p-6 sm:p-7 bg-neutral-950 shadow-xl">
              <div className="flex items-center gap-2 mb-3 text-[#C5A880] text-xs font-mono uppercase">
                <MapPin size={14} />
                <span>Headquarters</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-1.5">Globus Elevators</h3>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed mb-5">
                A/151, Sector 69, Noida<br />
                Uttar Pradesh, India
              </p>
              <div className="bg-black/60 p-4 border border-white/5 space-y-1.5 text-xs font-mono text-white/80">
                <p>
                  Direct: <a href="tel:+919931334433" className="text-[#DFCAAE] hover:text-[#C5A880]">+91 99313 34433</a>
                </p>
                <p>
                  Alternate: <a href="tel:+919031761990" className="text-[#DFCAAE] hover:text-[#C5A880]">+91 90317 61990</a>
                </p>
                <p>
                  Email: <a href="mailto:info@globuselevators.com" className="text-[#DFCAAE] hover:text-[#C5A880]">info@globuselevators.com</a>
                </p>
              </div>
            </div>

            {/* Regional Hubs */}
            <div className="border border-white/5 p-6 sm:p-7 bg-neutral-950 shadow-xl">
              <span className="text-xs font-mono uppercase tracking-widest text-[#C5A880] block mb-4">
                Pan-India Service Coverage
              </span>
              <div className="space-y-3">
                <div className="bg-black/60 p-3.5 border border-white/5">
                  <span className="font-bold text-white block text-xs">North &amp; NCR</span>
                  <span className="text-xs text-white/60">Delhi NCR, Noida, UP, Punjab, Haryana</span>
                </div>
                <div className="bg-black/60 p-3.5 border border-white/5">
                  <span className="font-bold text-white block text-xs">Central &amp; East</span>
                  <span className="text-xs text-white/60">Bhopal (MP), Chhattisgarh, Kolkata (WB), Bihar, Ranchi (Jharkhand), Odisha, Assam</span>
                </div>
                <div className="bg-black/60 p-3.5 border border-white/5">
                  <span className="font-bold text-white block text-xs">South &amp; West</span>
                  <span className="text-xs text-white/60">Karnataka, Kerala, Pusad (Maharashtra)</span>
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
