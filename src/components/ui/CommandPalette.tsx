"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Command, Languages, Layers3, Mail, Terminal } from "lucide-react";

const commands = [
  { id: "projects", label: "Open project archive", hint: "projects", icon: Layers3 },
  { id: "contact", label: "Open contact channel", hint: "contact", icon: Mail },
  { id: "build", label: "Toggle build mode", hint: "build mode", icon: Terminal },
  { id: "language", label: "Switch language", hint: "العربية / English", icon: Languages },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const visible = commands.filter((command) => `${command.label} ${command.hint}`.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setOpen((value) => !value); }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const run = (id: string) => {
    if (id === "build") window.dispatchEvent(new CustomEvent("toggle-build-mode"));
    if (id === "language") window.dispatchEvent(new CustomEvent("toggle-language"));
    if (id === "projects" || id === "contact") document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false); setQuery("");
  };

  return <>
    <button onClick={() => setOpen(true)} className="command-trigger magnetic-button fixed bottom-5 left-5 z-40 hidden items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-2 font-mono text-[10px] uppercase tracking-[.16em] text-slate-400 backdrop-blur-md transition-colors hover:border-cyan-300/50 hover:text-cyan-200 sm:flex"><Command size={13} /> <span>Command</span><kbd>⌘ K</kbd></button>
    <AnimatePresence>{open && <motion.div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/70 px-4 pt-[15vh] backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setOpen(false)}><motion.div onMouseDown={(event) => event.stopPropagation()} initial={{ opacity: 0, y: -20, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: .98 }} className="command-panel w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020] shadow-2xl"><div className="flex items-center gap-3 border-b border-white/10 px-5"><Terminal size={17} className="text-cyan-300" /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Type a command..." className="h-14 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-600" /><kbd className="rounded border border-white/10 px-2 py-1 font-mono text-[10px] text-slate-500">ESC</kbd></div><div className="p-2">{visible.map((command) => { const Icon = command.icon; return <button key={command.id} onClick={() => run(command.id)} className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-white/[.06]"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-300/[.08] text-cyan-300"><Icon size={16} /></span><span className="flex-1"><strong className="block text-sm font-medium text-slate-200">{command.label}</strong><small className="font-mono text-[10px] uppercase tracking-[.12em] text-slate-600">{command.hint}</small></span><ArrowRight size={15} className="text-slate-600 transition-transform group-hover:translate-x-1 group-hover:text-cyan-300" /></button>; })}</div><div className="border-t border-white/10 px-5 py-3 font-mono text-[10px] text-slate-600">SE / COMMAND PALETTE / {visible.length} COMMANDS</div></motion.div></motion.div>}</AnimatePresence>
  </>;
}
