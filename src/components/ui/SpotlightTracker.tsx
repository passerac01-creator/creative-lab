"use client";

import { useEffect } from "react";

/**
 * Un seul écouteur pour toute la page : transmet la position du pointeur aux
 * blocs `[data-spot]` (halo de bordure) et à `[data-orb]` (lumière de l'orbe).
 */
export function SpotlightTracker() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
      return;
    }
    let frame = 0;
    let last: PointerEvent | null = null;

    const update = () => {
      frame = 0;
      if (!last) return;
      const { clientX, clientY, target } = last;
      const card = target instanceof Element ? target.closest<HTMLElement>("[data-spot]") : null;
      if (card) {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${clientX - box.left}px`);
        card.style.setProperty("--my", `${clientY - box.top}px`);
      }
      const orb = document.querySelector<HTMLElement>("[data-orb]");
      if (orb) {
        const box = orb.getBoundingClientRect();
        if (box.bottom > 0 && box.top < window.innerHeight) {
          const dx = (clientX - box.left - box.width / 2) / window.innerWidth;
          const dy = (clientY - box.top - box.height / 2) / window.innerHeight;
          orb.style.setProperty("--ox", dx.toFixed(3));
          orb.style.setProperty("--oy", dy.toFixed(3));
        }
      }
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
