"use client";

import { useLanguage } from "@/lib/language-context";
import { motion } from "framer-motion";

export default function Process() {
  const { t } = useLanguage();

  return (
    <section id="process" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 text-center"
        >
          <span className="gradient-text">{t.process.title}</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--electric-blue)] via-[var(--neon-violet)] to-transparent hidden sm:block" />

          <div className="space-y-12">
            {t.process.steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex flex-col sm:flex-row gap-6 items-start ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="flex-1 md:text-right md:pr-12 hidden md:block">
                  {i % 2 === 0 && (
                    <>
                      <span className="text-5xl font-bold text-[var(--electric-blue)]/20">
                        {step.number}
                      </span>
                      <h3 className="text-2xl font-bold mt-2 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-[var(--text-secondary)]">
                        {step.description}
                      </p>
                    </>
                  )}
                </div>

                {/* Dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--electric-blue)] border-4 border-[var(--bg-primary)] z-10 hidden sm:block" />

                <div className="flex-1 md:pl-12 sm:pl-16">
                  <div className="md:hidden mb-2">
                    <span className="text-4xl font-bold text-[var(--electric-blue)]/30">
                      {step.number}
                    </span>
                  </div>
                  {(i % 2 !== 0 || true) && (
                    <div className={i % 2 === 0 ? "md:hidden" : ""}>
                      {i % 2 !== 0 && (
                        <span className="text-5xl font-bold text-[var(--electric-blue)]/20 hidden md:block">
                          {step.number}
                        </span>
                      )}
                      <h3 className="text-2xl font-bold mt-2 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-[var(--text-secondary)]">
                        {step.description}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
