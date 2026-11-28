import { HeroScrollytelling } from "@/components/home/HeroScrollytelling";
import { AboutSection } from "@/components/home/AboutSection";
import { GE360Showcase } from "@/components/products/GE360Showcase";
import { CoreOfferings } from "@/components/home/CoreOfferings";
import { RealizedInstallations } from "@/components/home/RealizedInstallations";
import { HowWeWork } from "@/components/home/HowWeWork";
import { ContactSection } from "@/components/home/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-[#C5A880] selection:text-black overflow-x-clip">
      {/* 00 // Hero Section Scroll Animation */}
      <HeroScrollytelling />

      {/* 01 // About Globus (Image 1 Top) */}
      <AboutSection />

      {/* 02 // Residential Flagship: GE 360 & Built-In Safety Systems (Image 1 Middle & Bottom) */}
      <GE360Showcase />

      {/* 03 // Elevator Systems: Core Offerings (Image 3 Top) */}
      <CoreOfferings />

      {/* 04 // Recent Projects: Realized Installations (Image 3 Bottom) */}
      <RealizedInstallations />

      {/* 05 // Our Process: How We Work with Scroll-Driven Steps (Image 2 Top) */}
      <HowWeWork />

      {/* 06 // Direct Consultation: Start Your Project (Image 2 Bottom) */}
      <ContactSection />
    </main>
  );
}
