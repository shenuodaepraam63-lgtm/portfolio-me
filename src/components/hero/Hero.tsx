"use client";

import { useLanguage } from "@/lib/language-context";
import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Image from "next/image";

const techIcons = [
  { name: "React", symbol: "⚛" },
  { name: "Next.js", symbol: "N" },
  { name: "Supabase", symbol: "⚡" },
  { name: "TypeScript", symbol: "TS" },
  { name: "Vercel", symbol: "▲" },
];

export default function Hero() {
  const { t, dir } = useLanguage();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[var(--electric-blue)]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[var(--neon-violet)]/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--deep-navy)]/40 rounded-full blur-[100px]" />
        
        {/* Code brackets decoration */}
        <div className="absolute right-[5%] top-1/4 text-[12rem] font-bold text-[var(--electric-blue)]/10 select-none hidden lg:block">
          </>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left content */}
          <div className="order-2 lg:order-1 z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 text-sm font-medium tracking-widest text-[var(--bright-cyan)] uppercase mb-6">
                <span className="w-8 h-px bg-[var(--bright-cyan)]" />
                {t.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-4"
            >
              <span className="block text-[var(--text-primary)]">
                {t.hero.name}
              </span>
              <span className="block gradient-text">{t.hero.surname}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-xl md:text-2xl text-[var(--text-secondary)] font-medium mb-6"
            >
              {t.hero.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-base md:text-lg text-[var(--text-muted)] max-w-lg mb-8 leading-relaxed"
            >
              {t.hero.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <button
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[var(--electric-blue)] to-[var(--neon-violet)] text-white font-semibold text-sm hover:shadow-lg hover:shadow-[var(--electric-blue)]/30 transition-all duration-300"
              >
                {t.hero.ctaPrimary}
                <Arrow
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
              <button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[var(--border)] text-[var(--text-primary)] font-semibold text-sm hover:border-[var(--electric-blue)] hover:bg-[var(--electric-blue)]/10 transition-all duration-300"
              >
                {t.hero.ctaSecondary}
              </button>
            </motion.div>

            {/* Tech icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex items-center gap-3"
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface)]/60 border border-[var(--border)]">
                {techIcons.map((tech) => (
                  <span
                    key={tech.name}
                    className="w-8 h-8 flex items-center justify-center text-xs font-bold text-[var(--text-secondary)]"
                    title={tech.name}
                  >
                    {tech.symbol}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right - Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="order-1 lg:order-2 relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md lg:max-w-lg aspect-[3/4]">
              {/* Glow behind portrait */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--electric-blue)]/30 via-transparent to-[var(--neon-violet)]/30 rounded-3xl blur-2xl scale-105" />
              
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
                <Image
                  src="/images/portraits/hero-portrait.png"
                  alt="SHENUODA EPRAAM"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  onError={(e) => {
                    // Fallback if image is missing
                    e.currentTarget.style.display = "none";
                  }}
                />
                {/* Gradient overlay at bottom */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--bg-primary)] to-transparent" />
              </div>

              {/* Decorative elements */}
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-[var(--electric-blue)]/30 rounded-xl" />
              <div className="absolute -top-4 -right-4 w-16 h-16 border border-[var(--neon-violet)]/30 rounded-xl" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-[var(--text-muted)] tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 rounded-full border border-[var(--border)] flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-[var(--electric-blue)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
