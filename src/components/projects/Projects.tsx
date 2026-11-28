"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { projects } from "@/data/projects";
import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, Code2, ArrowUpRight } from "lucide-react";

export default function Projects() {
  const { t, locale } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const trackX = useTransform(scrollYProgress, [0, 1], ["0%", isMobile ? "0%" : "-48%"]);

  return (
    <section ref={sectionRef} id="projects" className="projects-section relative min-h-[260vh] py-24 md:py-32">
      <div className="projects-sticky sticky top-0 flex min-h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex items-end justify-between gap-6 md:mb-14">
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "110%", opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="mask-heading text-4xl font-bold md:text-5xl lg:text-7xl"
              >
                <span className="gradient-text">{t.projects.title}</span>
              </motion.h2>
            </div>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-500 md:block">04 / 06 — Selected work</span>
          </div>
        </div>

        <motion.div style={{ x: trackX }} className="projects-track flex w-max gap-5 px-5 sm:gap-7 sm:px-8 lg:gap-8 lg:px-12">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 45, clipPath: "inset(18% 0 18% 0 round 24px)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0% 0 round 24px)" }}
              viewport={{ once: true, amount: 0.28 }}
              transition={{ duration: 0.75, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -10, rotateX: 2, rotateY: i % 2 === 0 ? -2 : 2 }}
              style={{ transformPerspective: 1100 }}
              className="project-card group relative w-[min(78vw,560px)] flex-none overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]/45 transition-all duration-500"
            >
              <div className="project-media relative aspect-[1.34] overflow-hidden bg-gradient-to-br from-[var(--deep-navy)] to-[var(--bg-secondary)]">
                <div className="project-media-content absolute inset-0 flex items-center justify-center">
                  <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/[0.04]">
                    <Code2 className="h-14 w-14 text-[var(--text-muted)]/45" />
                    <span className="absolute -right-3 -top-3 text-[10px] font-mono text-cyan-300/70">0{i + 1}</span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(79,220,255,.18),transparent_28%),radial-gradient(circle_at_20%_80%,rgba(139,92,246,.2),transparent_34%)]" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-80" />
                <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/25 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-300 backdrop-blur-md">Case study / {String(i + 1).padStart(2, "0")}</span>
                {project.status === "in-development" && (
                  <span className="absolute right-5 top-5 rounded-full border border-[var(--neon-violet)]/30 bg-[var(--neon-violet)]/20 px-3 py-1.5 text-xs font-medium text-[var(--neon-violet)]">In Development</span>
                )}
              </div>

              <div className="relative p-6 sm:p-8">
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--bright-cyan)]">
                  {locale === "ar" ? project.categoryAr : project.category}
                </span>
                <div className="mt-2 flex items-start justify-between gap-5">
                  <h3 className="text-2xl font-bold text-[var(--text-primary)] transition-colors group-hover:text-[var(--bright-cyan)] sm:text-3xl">
                    {locale === "ar" ? project.nameAr : project.name}
                  </h3>
                  <ArrowUpRight className="mt-1 shrink-0 text-slate-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300" size={22} />
                </div>
                <p className="mb-5 mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                  {locale === "ar" ? project.descriptionAr : project.description}
                </p>
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">{tech}</span>
                  ))}
                </div>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="magnetic-button inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.08] px-4 py-2 text-sm font-medium text-cyan-200 transition-all hover:border-cyan-300/60 hover:bg-cyan-300/15">
                    {t.projects.live}
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>

        <div className="mx-auto mt-10 flex w-full max-w-[1440px] items-center gap-4 px-5 sm:px-8 lg:px-12">
          <span className="h-px flex-1 bg-gradient-to-r from-cyan-300/60 to-transparent" />
          <span className="text-[10px] uppercase tracking-[0.28em] text-slate-500">Scroll to explore</span>
          <span className="h-px flex-1 bg-gradient-to-l from-violet-300/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}
