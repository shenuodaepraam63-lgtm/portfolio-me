"use client";

import { useEffect } from "react";

export default function CursorSpotlight() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const root = document.documentElement;
    let activeMagnet: HTMLElement | null = null;
    const onMove = (event: PointerEvent) => {
      root.style.setProperty("--cursor-x", `${event.clientX}px`);
      root.style.setProperty("--cursor-y", `${event.clientY}px`);
      root.style.setProperty("--cursor-opacity", "1");

      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(".magnetic-button");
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
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <div aria-hidden="true" className="cursor-spotlight" />;
}
