"use client";

import { useRef } from "react";
import { useLanguage } from "@/lib/language-context";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Globe, AppWindow, LayoutDashboard, ShoppingCart, Database, Wrench } from "lucide-react";

const icons = [Globe, AppWindow, LayoutDashboard, ShoppingCart, Database, Wrench];

function ServiceCard({ service, index }: { service: { title: string; description: string }; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 160, damping: 18 });
  const y = useSpring(py, { stiffness: 160, damping: 18 });
  const rotateX = useTransform(y, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-5, 5]);
  const Icon = icons[index];

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };
  const reset = () => { px.set(0); py.set(0); };

  return (
    <motion.div ref={cardRef} onPointerMove={move} onPointerLeave={reset} style={{ rotateX, rotateY }} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ delay: index * 0.08 }} className="service-card group relative rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 p-6 transition-colors duration-300">
      <span className="service-number">0{index + 1}</span>
      <div className="service-card-shine" />
      <div className="relative z-10">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--electric-blue)]/10 transition-colors group-hover:bg-[var(--electric-blue)]/20"><Icon className="h-6 w-6 text-[var(--electric-blue)]" /></div>
        <h3 className="mb-2 text-xl font-semibold text-[var(--text-primary)]">{service.title}</h3>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{service.description}</p>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const { t } = useLanguage();
  return (
    <section id="services" className="bg-[var(--bg-secondary)]/30 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2 initial={{ opacity: 0, y: 30, clipPath: "inset(0 0 100% 0)" }} whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="mb-16 text-center text-4xl font-bold md:text-5xl lg:text-6xl"><span className="gradient-text">{t.services.title}</span></motion.h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{t.services.items.map((service, i) => <ServiceCard key={i} service={service} index={i} />)}</div>
      </div>
    </section>
  );
}
