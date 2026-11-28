"use client";

import { useEffect, useState } from "react";

export default function CursorSpotlight() {
  const [mode, setMode] = useState("");
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const root = document.documentElement;
    let activeMagnet: HTMLElement | null = null;
    const onMove = (event: PointerEvent) => {
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
      root.style.setProperty("--cursor-opacity", "1");

      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(".magnetic-button");
      const nextMode = (event.target as HTMLElement | null)?.closest(".cursor-project") ? "OPEN" : target ? "GO" : (event.target as HTMLElement | null)?.closest(".portrait-depth") ? "FOCUS" : "";
      setMode((current) => current === nextMode ? current : nextMode);
      if (target) {
        activeMagnet = target;
        const rect = target.getBoundingClientRect();
        const strength = 0.18;
        target.style.transform = `translate(${(event.clientX - (rect.left + rect.width / 2)) * strength}px, ${(event.clientY - (rect.top + rect.height / 2)) * strength}px)`;
      } else if (activeMagnet) {
        activeMagnet.style.transform = "";
        activeMagnet = null;
      }
    };
    const onLeave = () => {
      root.style.setProperty("--cursor-opacity", "0");
      if (activeMagnet) activeMagnet.style.transform = "";
      activeMagnet = null;
      setMode("");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div aria-hidden="true" className="cursor-spotlight"><span className={`cursor-mode-label ${mode ? "is-visible" : ""}`}>{mode}</span></div>;
}
