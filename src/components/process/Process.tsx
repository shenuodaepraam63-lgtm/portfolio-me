"use client";

import { useRef } from "react";
import { useLanguage } from "@/lib/language-context";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function Process() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 75%", "end 55%"] });
  const lineProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const lineGlow = useTransform(lineProgress, [0, 1], [0, 1]);

  return (
    <section ref={sectionRef} id="process" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2 initial={{ opacity: 0, y: 30, clipPath: "inset(0 0 100% 0)" }} whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }} viewport={{ once: true }} transition={{ duration: .8 }} className="mb-16 text-center text-4xl font-bold md:text-5xl lg:text-6xl"><span className="gradient-text">{t.process.title}</span></motion.h2>
        <div className="relative">
          <div className="process-line-base hidden sm:block" />
          <motion.div style={{ scaleY: lineProgress, opacity: lineGlow }} className="process-line-progress hidden sm:block" />
          <div className="space-y-12">{t.process.steps.map((step, i) => <motion.div key={step.number} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ delay: i * .1 }} className={`process-step relative flex flex-col items-start gap-6 sm:flex-row ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
            <div className="hidden flex-1 md:block md:pr-12 md:text-right">{i % 2 === 0 && <StepCopy step={step} />}</div>
            <motion.div whileInView={{ scale: [0.6, 1.15, 1] }} viewport={{ once: true }} className="process-dot absolute left-8 top-0 z-10 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-[var(--bg-primary)] bg-[var(--electric-blue)] shadow-[0_0_22px_rgba(79,220,255,.8)] md:left-1/2 sm:block" />
            <div className="flex-1 pl-0 sm:pl-16 md:pl-12">{i % 2 !== 0 ? <StepCopy step={step} /> : <div className="md:hidden"><StepCopy step={step} /></div>}</div>
          </motion.div>)}</div>
        </div>
      </div>
    </section>
  );
}

function StepCopy({ step }: { step: { number: string; title: string; description: string } }) {
  return <div><span className="text-5xl font-bold text-[var(--electric-blue)]/25">{step.number}</span><h3 className="mt-2 mb-2 text-2xl font-bold">{step.title}</h3><p className="text-[var(--text-secondary)]">{step.description}</p></div>;
}
