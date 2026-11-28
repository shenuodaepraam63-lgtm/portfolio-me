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
  const nodes = categories.flatMap((category) => category.items.map((item) => ({ name: item.name, category: category.label }))).slice(0, 14);
  const positions = [[8, 20], [25, 7], [46, 16], [70, 8], [86, 25], [7, 55], [26, 43], [74, 47], [91, 58], [16, 82], [40, 88], [61, 77], [82, 86], [52, 52]];

  return (
    <section id="skills" className="skills-section bg-[var(--bg-secondary)]/30 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2 initial={{ opacity: 0, y: 30, clipPath: "inset(0 0 100% 0)" }} whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-14 text-center text-4xl font-bold md:text-5xl lg:text-6xl"><span className="gradient-text">{t.skills.title}</span></motion.h2>

        <div className="skills-constellation relative mx-auto mb-16 h-[440px] max-w-5xl overflow-hidden rounded-3xl border border-white/[0.08] bg-black/20">
          <div className="constellation-lines" />
          <motion.div initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: .2 }} className="constellation-core"><span>SE.</span><small>STACK</small></motion.div>
          {nodes.map((node, index) => <motion.div key={`${node.name}-${index}`} initial={{ opacity: 0, scale: .4 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: .15 + index * .045, type: "spring" }} animate={{ y: [0, index % 2 ? -8 : 8, 0] }} style={{ left: `${positions[index][0]}%`, top: `${positions[index][1]}%` }} className="skill-node group"><span className="skill-node-dot" /><span className="skill-node-label">{node.name}</span><small>{node.category}</small></motion.div>)}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{categories.map((cat, i) => <motion.div key={cat.key} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/35 p-5"><h3 className="mb-3 text-sm font-semibold uppercase tracking-[.18em] text-[var(--bright-cyan)]">{cat.label}</h3><div className="flex flex-wrap gap-2">{cat.items.map((skill) => <span key={skill.name} className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-1.5 text-sm font-medium text-[var(--text-secondary)] transition-all hover:border-[var(--electric-blue)] hover:text-[var(--text-primary)]">{skill.name}</span>)}</div></motion.div>)}</div>
      </div>
    </section>
  );
}
