import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative z-20 pt-16 sm:pt-20 pb-12 px-5 sm:px-8 md:px-12 lg:px-24 bg-black border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Main 3-Column Footer Grid (matches Image 2 mockup) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-14 border-b border-white/10">
          
          {/* Column 1: Brand & Bio */}
          <div className="md:col-span-6 lg:col-span-6 flex flex-col items-start pr-4">
            <Link href="/" className="flex items-center gap-2.5 mb-4 text-2xl font-black tracking-tighter text-white hover:text-white/80 transition-colors">
              <div className="relative w-7 h-7 flex-shrink-0">
                <Image 
                  src="/logo_site-icon.png" 
                  alt="Globus Elevators Emblem" 
                  fill 
                  className="object-contain"
                />
              </div>
              <span>GLOBUS<span className="text-[#C5A880]">.</span></span>
            </Link>
            <p className="text-white/60 max-w-sm text-xs sm:text-sm leading-relaxed font-medium">
              High-tolerance vertical transportation engineering. Built for structural safety, architectural integration, and whisper-quiet operation.
            </p>
          </div>

          {/* Column 2: Explore */}
          <div className="md:col-span-3 lg:col-span-3 flex flex-col space-y-2.5">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#C5A880] uppercase mb-2">
              EXPLORE
            </h4>
            <Link href="/" className="text-white/70 hover:text-[#C5A880] transition-colors text-xs sm:text-sm">Home</Link>
            <Link href="/about" className="text-white/70 hover:text-[#C5A880] transition-colors text-xs sm:text-sm">About Us</Link>
            <Link href="/services" className="text-white/70 hover:text-[#C5A880] transition-colors text-xs sm:text-sm">Services</Link>
            <Link href="/products" className="text-white/70 hover:text-[#C5A880] transition-colors text-xs sm:text-sm">Our Elevators</Link>
            <Link href="/gallery" className="text-white/70 hover:text-[#C5A880] transition-colors text-xs sm:text-sm">Gallery</Link>
            <Link href="/contact" className="text-white/70 hover:text-[#C5A880] transition-colors text-xs sm:text-sm">Consultation</Link>
          </div>

          {/* Column 3: Contact */}
          <div className="md:col-span-3 lg:col-span-3 flex flex-col space-y-2.5">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#C5A880] uppercase mb-2">
              CONTACT
            </h4>
            <a 
              href="mailto:info@globuselevators.com" 
              className="text-white/70 hover:text-[#C5A880] transition-colors text-xs sm:text-sm font-mono"
            >
              info@globuselevators.com
            </a>
            <div className="pt-1 space-y-1 text-xs text-white/60">
              <p className="font-semibold text-white/80">HQ: A-76, Sector-63, Noida, U.P.</p>
              <p className="text-[11px] font-mono text-[#C5A880]">Offices: Kerala &bull; Kolkata &bull; Ranchi</p>
              <div className="pt-1 space-y-0.5 font-mono text-[11px] text-white/60">
                <p>Noida: <a href="tel:+919931334433" className="hover:text-white">+91 99313 34433</a></p>
                <p>Kolkata: <a href="tel:+919204816259" className="hover:text-white">+91 92048 16259</a></p>
                <p>Ranchi: <a href="tel:+919973863786" className="hover:text-white">+91 99738 63786</a></p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-white/50 gap-4 font-mono">
          <p>&copy; 2025 Globus Elevators. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <Link href="/about" className="hover:text-[#C5A880] transition-colors">Sitemap</Link>
            <span>|</span>
            <Link href="/about" className="hover:text-[#C5A880] transition-colors">Privacy Policy</Link>
            <span>|</span>
            <Link href="/about" className="hover:text-[#C5A880] transition-colors">Terms of Use</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
