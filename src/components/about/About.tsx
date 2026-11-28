"use client";

import { useLanguage } from "@/lib/language-context";
import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
              <span className="gradient-text">{t.about.title}</span>
            </h2>
            <div className="space-y-6">
              {t.about.content.map((para, i) => (
                <p
                  key={i}
                  className="text-lg text-[var(--text-secondary)] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="aspect-square max-w-md mx-auto relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--electric-blue)]/20 to-[var(--neon-violet)]/20 rounded-3xl blur-2xl" />
              <Image src="/portrait-about.png" alt="SHENUODA EPRAAM" width={900} height={1100} className="pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom opacity-35 mix-blend-screen" />
              <div className="relative h-full rounded-3xl border border-[var(--border)] bg-[var(--surface)]/50 backdrop-blur-sm p-8 flex flex-col justify-center gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-[var(--electric-blue)]" />
                    <span className="text-[var(--text-secondary)]">
                      Full-Stack Development
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-[var(--neon-violet)]" />
                    <span className="text-[var(--text-secondary)]">
                      UI/UX Focused
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-[var(--bright-cyan)]" />
                    <span className="text-[var(--text-secondary)]">
                      AI-Assisted Workflows
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-[var(--purple-accent)]" />
                    <span className="text-[var(--text-secondary)]">
                      Based in Egypt
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
