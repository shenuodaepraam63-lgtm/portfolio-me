"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { id: "home", key: "home" as const },
  { id: "about", key: "about" as const },
  { id: "projects", key: "projects" as const },
  { id: "services", key: "services" as const },
  { id: "contact", key: "contact" as const },
];
const logoParticles = Array.from({ length: 10 }, (_, i) => i);

export default function Navigation() {
  const { t, locale, setLocale, dir } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const sections = navLinks.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-28% 0px -58%", threshold: [0.05, 0.25, 0.5] });
    sections.forEach((section) => observer.observe(section));
    const handleScroll = () => setScrolled(window.scrollY > 35);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const toggleLocale = () => {
    setGlitch(true);
    setLocale(locale === "en" ? "ar" : "en");
    window.setTimeout(() => setGlitch(false), 420);
  };

  return (
    <>
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }} className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${scrolled ? "nav-glass" : "bg-transparent"}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between md:h-20">
            <button onClick={() => scrollTo("home")} className="particle-logo magnetic-button relative text-2xl font-bold tracking-tight" aria-label="Go home">
              {logoParticles.map((particle) => <i key={particle} style={{ ["--i" as string]: particle } as React.CSSProperties} />)}
              <span className="relative z-10 text-white">SE</span><span className="relative z-10 text-cyan-300">.</span>
            </button>

            <div className="hidden items-center gap-7 md:flex">
              {navLinks.map((link) => (
                <button key={link.id} onClick={() => scrollTo(link.id)} className={`nav-link relative text-sm font-medium transition-colors ${active === link.id ? "text-white" : "text-[var(--text-secondary)]"}`}>
                  {t.nav[link.key]}
                  <span className={`absolute -bottom-2 left-0 h-px bg-gradient-to-r from-cyan-300 to-violet-400 transition-all duration-300 ${active === link.id ? "w-full" : "w-0 group-hover:w-full"}`} />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button onClick={toggleLocale} className="magnetic-button flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-[var(--text-secondary)] backdrop-blur-md transition-all hover:border-cyan-300/50 hover:text-white" aria-label="Switch language">
                <Globe size={16} /><span>{locale === "en" ? "AR" : "EN"}</span>
              </button>
              <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-white md:hidden" aria-label="Toggle menu">{mobileOpen ? <X size={24} /> : <Menu size={24} />}</button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>{mobileOpen && (
        <motion.div initial={{ opacity: 0, x: dir === "rtl" ? -300 : 300 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir === "rtl" ? -300 : 300 }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed inset-0 z-40 flex items-center justify-center bg-[var(--bg-primary)]/98 backdrop-blur-2xl md:hidden">
          <div className="flex flex-col items-center gap-8">{navLinks.map((link, i) => <motion.button key={link.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} onClick={() => scrollTo(link.id)} className={`text-2xl font-semibold ${active === link.id ? "text-cyan-300" : "text-white"}`}>{t.nav[link.key]}</motion.button>)}</div>
        </motion.div>
      )}</AnimatePresence>
      {glitch && <div className="glitch-transition" aria-hidden="true" />}
    </>
  );
}
