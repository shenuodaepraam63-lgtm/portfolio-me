"use client";

import { useLanguage } from "@/lib/language-context";
import { skills } from "@/data/skills";
import { motion } from "framer-motion";

export default function Skills() {
  const { t } = useLanguage();

  const categories = [
    { key: "frontend", label: "Frontend", items: skills.frontend },
    { key: "backend", label: "Backend", items: skills.backend },
    { key: "database", label: "Database", items: skills.database },
    { key: "deployment", label: "Deployment", items: skills.deployment },
    { key: "development", label: "Development", items: skills.development },
  ];

  return (
    <section id="skills" className="py-24 md:py-32 bg-[var(--bg-secondary)]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 text-center"
        >
          <span className="gradient-text">{t.skills.title}</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40"
            >
              <h3 className="text-lg font-semibold text-[var(--bright-cyan)] mb-4">
                {cat.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-3 py-1.5 rounded-full text-sm font-medium bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border)] hover:border-[var(--electric-blue)] hover:text-[var(--text-primary)] transition-all cursor-default"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
