"use client";

import { useLanguage } from "@/lib/language-context";
import Navigation from "@/components/navigation/Navigation";
import Hero from "@/components/hero/Hero";
import Marquee from "@/components/ui/Marquee";
import About from "@/components/about/About";
import Services from "@/components/services/Services";
import Projects from "@/components/projects/Projects";
import Skills from "@/components/skills/Skills";
import Process from "@/components/process/Process";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";
import SmoothScroll from "@/components/ui/SmoothScroll";
import CursorSpotlight from "@/components/ui/CursorSpotlight";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CommandPalette from "@/components/ui/CommandPalette";

export default function Home() {
  const { dir } = useLanguage();

  return (
    <SmoothScroll>
      <CursorSpotlight />
      <ScrollProgress />
      <CommandPalette />
      <main className="relative" dir={dir}>
        <Navigation />
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Process />
        <Contact />
        <Footer />
      </main>
    </SmoothScroll>
  );
}
