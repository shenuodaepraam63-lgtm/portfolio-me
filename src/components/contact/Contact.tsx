"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { motion } from "framer-motion";
import { Mail, MessageCircle, Github, Linkedin, Send } from "lucide-react";

export default function Contact() {
  const { t } = useLanguage();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Contact: ${formState.projectType || "General"} - ${formState.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\nProject Type: ${formState.projectType}\nBudget: ${formState.budget}\n\nMessage:\n${formState.message}`
    );
    window.location.href = `mailto:shenuodaepraam@gmail.com?subject=${subject}&body=${body}`;
    setStatus("success");
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[var(--bg-secondary)]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="gradient-text">{t.contact.title}</span>
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            {t.contact.description}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <a
              href="mailto:shenuodaepraam@gmail.com"
              className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)]/40 hover:border-[var(--electric-blue)]/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--electric-blue)]/10 flex items-center justify-center group-hover:bg-[var(--electric-blue)]/20 transition-colors">
                <Mail className="w-5 h-5 text-[var(--electric-blue)]" />
              </div>
              <div>
                <p className="font-medium text-[var(--text-primary)]">{t.contact.email}</p>
                <p className="text-sm text-[var(--text-muted)]">shenuodaepraam@gmail.com</p>
              </div>
            </a>

            <a
              href="https://wa.me/201229660142"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)]/40 hover:border-[var(--electric-blue)]/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--electric-blue)]/10 flex items-center justify-center group-hover:bg-[var(--electric-blue)]/20 transition-colors">
                <MessageCircle className="w-5 h-5 text-[var(--electric-blue)]" />
              </div>
              <div>
                <p className="font-medium text-[var(--text-primary)]">{t.contact.whatsapp}</p>
                <p className="text-sm text-[var(--text-muted)]">+20 122 966 0142</p>
              </div>
            </a>

            <a
              href="https://github.com/shenuodaepraam63-lgtm"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)]/40 hover:border-[var(--electric-blue)]/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--electric-blue)]/10 flex items-center justify-center group-hover:bg-[var(--electric-blue)]/20 transition-colors">
                <Github className="w-5 h-5 text-[var(--electric-blue)]" />
              </div>
              <div>
                <p className="font-medium text-[var(--text-primary)]">GitHub</p>
                <p className="text-sm text-[var(--text-muted)]">@shenuodaepraam63-lgtm</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/shenuoda-epraam-bb3786449"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)]/40 hover:border-[var(--electric-blue)]/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--electric-blue)]/10 flex items-center justify-center group-hover:bg-[var(--electric-blue)]/20 transition-colors">
                <Linkedin className="w-5 h-5 text-[var(--electric-blue)]" />
              </div>
              <div>
                <p className="font-medium text-[var(--text-primary)]">LinkedIn</p>
                <p className="text-sm text-[var(--text-muted)]">Shenuoda Epraam</p>
              </div>
            </a>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-5 p-6 md:p-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">{t.contact.form.name}</label>
                <input type="text" required value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--electric-blue)] transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">{t.contact.form.email}</label>
                <input type="email" required value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--electric-blue)] transition-colors" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">{t.contact.form.projectType}</label>
                <input type="text" value={formState.projectType} onChange={(e) => setFormState({ ...formState, projectType: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--electric-blue)] transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">{t.contact.form.budget}</label>
                <input type="text" value={formState.budget} onChange={(e) => setFormState({ ...formState, budget: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--electric-blue)] transition-colors" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">{t.contact.form.message}</label>
              <textarea required rows={5} value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--electric-blue)] transition-colors resize-none" />
            </div>

            <button type="submit" disabled={status === "sending"} className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[var(--electric-blue)] to-[var(--neon-violet)] text-white font-semibold hover:shadow-lg hover:shadow-[var(--electric-blue)]/30 transition-all disabled:opacity-60">
              <Send size={18} />
              {status === "sending" ? t.contact.form.sending : status === "success" ? t.contact.form.success : t.contact.form.submit}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
