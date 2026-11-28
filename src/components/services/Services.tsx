"use client";

import { useLanguage } from "@/lib/language-context";
import { motion } from "framer-motion";
import {
  Globe,
  AppWindow,
  LayoutDashboard,
  ShoppingCart,
  Database,
  Wrench,
} from "lucide-react";

const icons = [Globe, AppWindow, LayoutDashboard, ShoppingCart, Database, Wrench];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 md:py-32 bg-[var(--bg-secondary)]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16 text-center"
        >
          <span className="gradient-text">{t.services.title}</span>
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.items.map((service, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 hover:border-[var(--electric-blue)]/50 transition-all duration-300"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[var(--electric-blue)]/5 to-[var(--neon-violet)]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-[var(--electric-blue)]/10 flex items-center justify-center mb-4 group-hover:bg-[var(--electric-blue)]/20 transition-colors">
                    <Icon className="w-6 h-6 text-[var(--electric-blue)]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-[var(--text-primary)]">
                    {service.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
