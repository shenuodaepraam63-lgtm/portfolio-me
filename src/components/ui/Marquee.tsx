"use client";

import { useLanguage } from "@/lib/language-context";
import { motion } from "framer-motion";

export default function Marquee() {
  const { t } = useLanguage();
  const items = [...t.marquee, ...t.marquee];

  return (
    <section className="py-8 border-y border-[var(--border)] overflow-hidden bg-[var(--bg-secondary)]/50">
      <div className="relative flex">
        <motion.div
          className="flex gap-12 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {items.map((item, i) => (
            <span
              key={i}
              className="text-sm md:text-base font-semibold tracking-[0.2em] text-[var(--text-muted)] uppercase flex items-center gap-12"
            >
              {item}
              <span className="text-[var(--electric-blue)]">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
