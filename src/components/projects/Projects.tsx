"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/language-context";
import { projects, type Project } from "@/data/projects";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, ArrowUpRight, X, Code2 } from "lucide-react";

export default function Projects() {
  const { t, locale } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const trackX = useTransform(scrollYProgress, [0, 1], ["0%", isMobile ? "0%" : "-48%"]);

  // Keep the archive touch-friendly on narrow screens without changing the desktop scroll narrative.
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const openCaseStudy = (event: React.MouseEvent<HTMLElement>, project: Project) => {
    if ((event.target as HTMLElement).closest("a")) return;
    setSelected(project);
  };

  return (
    <section ref={sectionRef} id="projects" className="projects-section relative min-h-[260vh] py-24 md:py-32">
      <div className="projects-sticky sticky top-0 flex min-h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex items-end justify-between gap-6 md:mb-14">
            <div className="overflow-hidden"><motion.h2 initial={{ y: "110%", opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: .8, ease: [0.16,1,.3,1] }} className="mask-heading text-4xl font-bold md:text-5xl lg:text-7xl"><span className="gradient-text">{t.projects.title}</span></motion.h2></div>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[.3em] text-slate-500 md:block">04 / 06 — Project archive</span>
          </div>
        </div>

        <motion.div style={{ x: trackX }} className="projects-track flex w-max gap-5 px-5 sm:gap-7 sm:px-8 lg:gap-8 lg:px-12">
          {projects.map((project, i) => (
            <motion.article key={project.id} onClick={(event) => openCaseStudy(event, project)} initial={{ opacity: 0, y: 45, clipPath: "inset(18% 0 18% 0 round 24px)" }} whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0% 0 round 24px)" }} viewport={{ once: true, amount: .28 }} transition={{ duration: .75, delay: i * .08, ease: [0.16,1,.3,1] }} whileHover={{ y: -10, rotateX: 2, rotateY: i % 2 === 0 ? -2 : 2 }} style={{ transformPerspective: 1100 }} className="project-card cursor-project group relative w-[min(78vw,560px)] flex-none cursor-pointer overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]/45 transition-all duration-500">
              <div className="project-media relative aspect-[1.34] overflow-hidden bg-gradient-to-br from-[var(--deep-navy)] to-[var(--bg-secondary)]">
                {project.image ? <Image src={project.image} alt={project.name} fill sizes="(max-width: 768px) 84vw, 560px" className="project-real-image object-cover" /> : <div className="absolute inset-0 flex items-center justify-center"><Code2 className="h-16 w-16 text-slate-500/35" /></div>}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-80" />
                <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.22em] text-slate-300 backdrop-blur-md">ARCHIVE {String(i + 1).padStart(3, "0")}</span>
                {project.status === "in-development" && <span className="absolute right-5 top-5 rounded-full border border-violet-300/30 bg-violet-400/20 px-3 py-1.5 text-xs font-medium text-violet-200">In Development</span>}
              </div>
              <div className="relative p-6 sm:p-8">
                <span className="text-xs font-medium uppercase tracking-[.18em] text-[var(--bright-cyan)]">{locale === "ar" ? project.categoryAr : project.category}</span>
                <div className="mt-2 flex items-start justify-between gap-5"><h3 className="text-2xl font-bold text-white transition-colors group-hover:text-cyan-200 sm:text-3xl">{locale === "ar" ? project.nameAr : project.name}</h3><ArrowUpRight className="mt-1 shrink-0 text-slate-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300" size={22} /></div>
                <p className="mb-5 mt-3 text-sm leading-7 text-[var(--text-secondary)]">{locale === "ar" ? project.descriptionAr : project.description}</p>
                <div className="mb-6 flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="rounded-md border border-[var(--border)] bg-[var(--bg-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">{tech}</span>)}</div>
                <div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[.2em] text-slate-600">Click to inspect</span>{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="magnetic-button inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[.08] px-4 py-2 text-sm font-medium text-cyan-200 transition-all hover:border-cyan-300/60 hover:bg-cyan-300/[.15]">{t.projects.live}<ExternalLink size={14} /></a>}</div>
              </div>
            </motion.article>
          ))}
        </motion.div>
        <div className="mx-auto mt-10 flex w-full max-w-[1440px] items-center gap-4 px-5 sm:px-8 lg:px-12"><span className="h-px flex-1 bg-gradient-to-r from-cyan-300/60 to-transparent" /><span className="text-[10px] uppercase tracking-[.28em] text-slate-500">Scroll to explore / click to inspect</span><span className="h-px flex-1 bg-gradient-to-l from-violet-300/50 to-transparent" /></div>
      </div>

      <AnimatePresence>{selected && <CaseStudy project={selected} locale={locale} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}

function CaseStudy({ project, locale, onClose }: { project: Project; locale: string; onClose: () => void }) {
  return <motion.div className="case-study-modal fixed inset-0 z-[70] overflow-y-auto bg-[#03050b]/95 p-5 backdrop-blur-2xl sm:p-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <motion.div initial={{ y: 35, scale: .96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, scale: .98 }} transition={{ type: "spring", damping: 24 }} className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[var(--surface)] shadow-2xl">
      <div className="relative aspect-video overflow-hidden">{project.image && <Image src={project.image} alt={project.name} fill sizes="(max-width: 1024px) 100vw, 1024px" className="object-cover" />}<div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-transparent to-transparent" /><button onClick={onClose} aria-label="Close case study" className="magnetic-button absolute right-5 top-5 rounded-full border border-white/15 bg-black/35 p-3 text-white backdrop-blur-md"><X size={20} /></button><span className="absolute bottom-6 left-6 font-mono text-xs uppercase tracking-[.25em] text-cyan-200">CASE STUDY / {project.id.padStart(3, "0")}</span></div>
      <div className="grid gap-8 p-7 md:grid-cols-[1fr_240px] md:p-10"><div><span className="text-xs uppercase tracking-[.2em] text-cyan-300">{locale === "ar" ? project.categoryAr : project.category}</span><h2 className="mt-3 text-4xl font-bold text-white md:text-6xl">{locale === "ar" ? project.nameAr : project.name}</h2><p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">{locale === "ar" ? project.descriptionAr : project.description}</p>{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="magnetic-button mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950">Open live project <ExternalLink size={15} /></a>}</div><div><p className="mb-3 font-mono text-[10px] uppercase tracking-[.24em] text-slate-500">System stack</p><div className="flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="rounded-md border border-white/10 bg-white/[.04] px-3 py-2 text-xs text-slate-300">{tech}</span>)}</div></div></div>
    </motion.div>
  </motion.div>;
}
