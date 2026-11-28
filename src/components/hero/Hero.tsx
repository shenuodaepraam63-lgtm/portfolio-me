"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowLeft, Code2, Layers3, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import Image from "next/image";

const techIcons = [
  { name: "React", symbol: "R", tone: "cyan" },
  { name: "Next.js", symbol: "N", tone: "white" },
  { name: "TypeScript", symbol: "TS", tone: "violet" },
  { name: "Node.js", symbol: "JS", tone: "blue" },
];

const particles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 61) % 100}%`,
  delay: `${(index % 7) * 0.45}s`,
  duration: `${5 + (index % 5)}s`,
  size: `${index % 3 === 0 ? 3 : 2}px`,
}));

export default function Hero() {
  const { t, dir } = useLanguage();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;
  const [entered, setEntered] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 80, damping: 18, mass: 0.7 });
  const smoothY = useSpring(pointerY, { stiffness: 80, damping: 18, mass: 0.7 });
  const portraitX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const portraitY = useTransform(smoothY, [-1, 1], [12, -12]);
  const portraitRotate = useTransform(smoothX, [-1, 1], [2.5, -2.5]);
  const gridX = useTransform(smoothX, [-1, 1], [10, -10]);
  const gridY = useTransform(smoothY, [-1, 1], [6, -6]);
  const spotlightX = useTransform(smoothX, [-1, 1], ["15%", "85%"]);
  const spotlightY = useTransform(smoothY, [-1, 1], ["20%", "80%"]);

  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    pointerY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const signalLines = useMemo(() => ["02 / 06", "BUILD / SHIP", "SE. SYSTEM"], []);

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="hero-scene relative isolate min-h-screen overflow-hidden pt-24"
    >
      <motion.div
        className="hero-spotlight pointer-events-none"
        style={{ left: spotlightX, top: spotlightY }}
      />
      <div className="hero-grid pointer-events-none absolute inset-0" />
      <motion.div className="hero-grid-drift pointer-events-none absolute inset-0" style={{ x: gridX, y: gridY }} />

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <span className="light-trail trail-one" />
        <span className="light-trail trail-two" />
        <span className="light-trail trail-three" />
        <div className="hero-orb orb-blue" />
        <div className="hero-orb orb-violet" />
        {particles.map((particle) => (
          <i
            key={particle.id}
            className="hero-particle"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-[1440px] items-center px-5 pb-20 sm:px-8 lg:px-12">
        <div className="grid w-full items-center gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(480px,1.08fr)] lg:gap-0">
          <div className="relative z-20 max-w-3xl pb-10 lg:pb-0">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={entered ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-cyan-300/80"
            >
              <span className="h-px w-12 bg-cyan-300" />
              {t.hero.eyebrow}
              <span className="font-mono text-slate-600">{signalLines[0]}</span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: "105%" }}
                animate={entered ? { y: 0 } : undefined}
                transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="hero-title text-[clamp(3.7rem,10vw,9rem)] font-bold leading-[0.82] tracking-[-0.08em]"
              >
                <span className="block text-white">{t.hero.name}</span>
              </motion.h1>
            </div>
            <div className="overflow-hidden pb-3">
              <motion.h1
                initial={{ y: "105%" }}
                animate={entered ? { y: 0 } : undefined}
                transition={{ duration: 0.9, delay: 0.78, ease: [0.16, 1, 0.3, 1] }}
                className="hero-title text-[clamp(3.7rem,10vw,9rem)] font-bold leading-[0.82] tracking-[-0.08em]"
              >
                <span className="gradient-text">{t.hero.surname}</span>
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={entered ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 1.02 }}
              className="mt-7 max-w-xl"
            >
              <p className="mb-3 text-xl font-medium text-slate-200 sm:text-2xl">{t.hero.tagline}</p>
              <p className="max-w-lg text-sm leading-7 text-slate-400 sm:text-base">{t.hero.description}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={entered ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 1.16 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <button onClick={() => scrollTo("projects")} className="magnetic-button group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition-transform hover:-translate-y-1">
                {t.hero.ctaPrimary}
                <Arrow size={17} className="transition-transform group-hover:translate-x-1" />
              </button>
              <button onClick={() => scrollTo("contact")} className="magnetic-button inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition-all hover:border-cyan-300/60 hover:bg-cyan-300/10">
                {t.hero.ctaSecondary}
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={entered ? { opacity: 1 } : undefined}
              transition={{ duration: 0.7, delay: 1.35 }}
              className="mt-10 flex items-center gap-5 text-[10px] font-medium uppercase tracking-[0.24em] text-slate-500"
            >
              <span>{signalLines[1]}</span>
              <span className="h-px w-16 bg-gradient-to-r from-cyan-300/70 to-transparent" />
              <span>{signalLines[2]}</span>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={entered ? { opacity: 1, y: 0 } : undefined} transition={{ duration: .6, delay: 1.48 }} className="system-status mt-7 w-fit">
              <span className="system-status-dot" />
              <span>SYSTEM ONLINE</span>
              <i />
              <span>AVAILABLE FOR SELECT PROJECTS</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 30 }}
            animate={entered ? { opacity: 1, scale: 1, x: 0 } : undefined}
            transition={{ duration: 1.15, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto flex h-[min(74vh,760px)] w-full max-w-[720px] items-end justify-center lg:justify-end"
          >
            <div className="portrait-halo pointer-events-none absolute bottom-[7%] right-[8%] h-[78%] w-[70%] rounded-full" />
            <motion.div className="portrait-depth absolute bottom-0 right-[-3%] z-10 h-[95%] w-[94%]" style={{ x: portraitX, y: portraitY, rotate: portraitRotate }}>
              <div className="portrait-glow pointer-events-none absolute inset-[12%] rounded-full" />
              <Image
                src="/portrait-hero-tight.png"
                alt=""
                aria-hidden="true"
                width={1833}
                height={2039}
                className="portrait-rim portrait-rim-blue absolute inset-0 h-full w-full object-contain object-bottom"
              />
              <Image
                src="/portrait-hero-tight.png"
                alt=""
                aria-hidden="true"
                width={1833}
                height={2039}
                className="portrait-rim portrait-rim-violet absolute inset-0 h-full w-full object-contain object-bottom"
              />
              <Image
                src="/portrait-mobile.png"
                alt=""
                aria-hidden="true"
                width={1200}
                height={1500}
                className="portrait-source portrait-source-mobile absolute inset-0 h-full w-full object-contain object-bottom"
              />
              <Image
                src="/portrait-hero.png"
                alt="SHENUODA EPRAAM"
                width={2048}
                height={2096}
                priority
                className="portrait-source portrait-source-desktop relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_30px_45px_rgba(0,0,0,0.58)]"
              />
              <span className="portrait-grain pointer-events-none absolute inset-[8%] z-20" />
            </motion.div>

            <motion.div
              style={{ x: useTransform(smoothX, [-1, 1], [18, -18]), y: useTransform(smoothY, [-1, 1], [10, -10]) }}
              className="floating-chip chip-top absolute right-[7%] top-[14%] z-20"
            >
              <Sparkles size={14} className="text-cyan-300" />
              <span>Creative / 01</span>
            </motion.div>
            <motion.div
              style={{ x: useTransform(smoothX, [-1, 1], [-14, 14]), y: useTransform(smoothY, [-1, 1], [-8, 8]) }}
              className="floating-chip chip-side absolute left-[2%] top-[40%] z-20"
            >
              <Code2 size={14} className="text-violet-300" />
              <span>Full-Stack</span>
            </motion.div>
            <motion.div
              style={{ x: useTransform(smoothX, [-1, 1], [10, -10]), y: useTransform(smoothY, [-1, 1], [8, -8]) }}
              className="floating-chip chip-bottom absolute bottom-[15%] right-[3%] z-20"
            >
              <Layers3 size={14} className="text-blue-300" />
              <span>Digital / 03</span>
            </motion.div>

            <div className="absolute bottom-[2%] left-[9%] z-20 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/50 px-3 py-2 backdrop-blur-md">
              {techIcons.map((tech) => (
                <span key={tech.name} title={tech.name} className={`tech-dot tech-${tech.tone}`}>
                  {tech.symbol}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={entered ? { opacity: 1 } : undefined} transition={{ delay: 1.5 }} className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-slate-500">
        <span>Scroll to explore</span>
        <motion.span animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="h-9 w-px bg-gradient-to-b from-cyan-300 to-transparent" />
      </motion.div>
    </section>
  );
}
