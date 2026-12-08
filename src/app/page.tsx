import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Preloader } from "@/components/layout/Preloader";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { DecideSection } from "@/components/sections/DecideSection";
import { Projects } from "@/components/sections/Projects";
import { BentoAbout } from "@/components/sections/BentoAbout";
import { Experience } from "@/components/sections/Experience";
import { TechStack } from "@/components/sections/TechStack";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#f3f0e7] text-[#121212]">
      <SmoothScroll />
      <Preloader />
      <Navbar />

      <main className="flex-grow">
        <Hero />
        <DecideSection />
        <Projects />
        <BentoAbout />
        <Experience />
        <TechStack />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
