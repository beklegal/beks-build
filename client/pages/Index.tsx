import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import TechStack from "@/components/sections/TechStack";
import CTASection from "@/components/sections/CTASection";
import { Reveal } from "@/components/motion/Reveal";

export default function Index() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-950 to-black">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <Reveal><TechStack /></Reveal>
        <Reveal><CTASection /></Reveal>
      </main>
      <Footer />
    </div>
  );
}
