"use client";

import { useLanguage } from "@/lib/language-context";
import { projects } from "@/data/projects";
import { motion } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";

export default function Projects() {
  const { t, locale } = useLanguage();

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-16"
        >
          <span className="gradient-text">{t.projects.title}</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, rotateX: 2, rotateY: i % 2 === 0 ? -2 : 2 }}
              style={{ transformPerspective: 1100 }}
              className="project-card group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/30 transition-all duration-500"
            >
              {/* Image placeholder */}
              <div className="project-media relative aspect-video overflow-hidden bg-gradient-to-br from-[var(--deep-navy)] to-[var(--bg-secondary)]">
                <div className="project-media-content absolute inset-0 flex items-center justify-center">
                  <Code2 className="w-16 h-16 text-[var(--text-muted)]/30" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-60" />
                
                {project.status === "in-development" && (
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium bg-[var(--neon-violet)]/20 text-[var(--neon-violet)] border border-[var(--neon-violet)]/30">
                    In Development
                  </span>
                )}
              </div>

              <div className="p-6">
                <span className="text-xs font-medium tracking-wider uppercase text-[var(--bright-cyan)]">
                  {locale === "ar" ? project.categoryAr : project.category}
                </span>
                <h3 className="text-2xl font-bold mt-2 mb-3 text-[var(--text-primary)] group-hover:text-[var(--electric-blue)] transition-colors">
                  {locale === "ar" ? project.nameAr : project.name}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4">
                  {locale === "ar"
                    ? project.descriptionAr
                    : project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--bg-secondary)] text-[var(--text-muted)] border border-[var(--border)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[var(--electric-blue)]/10 text-[var(--electric-blue)] hover:bg-[var(--electric-blue)]/20 transition-colors"
                    >
                      {t.projects.live}
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
