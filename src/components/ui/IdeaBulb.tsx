"use client";

import { useRef, type CSSProperties } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Suspension : ampoule à filament au bout d'un fil, qui s'allume (idée).
 * L'état de base est déjà allumé (lisible sans JS et avec animations réduites) ;
 * `is-lit` déclenche l'allumage quand l'ampoule entre dans le viewport.
 */
export function IdeaBulb({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const lit = useInView(ref, { once: true, amount: 0.45 });

  return (
    <div
      ref={ref}
      className={cn("idea-bulb", lit && "is-lit", className)}
      style={style}
      aria-hidden="true"
    >
      <span className="idea-bulb__cord" />
      <span className="idea-bulb__halo" />
      <span className="idea-bulb__disc">
        <svg viewBox="0 0 80 124" fill="none" className="idea-bulb__svg">
          <defs>
            <linearGradient id="bulb-glass" x1="16" y1="30" x2="66" y2="116" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="0.45" stopColor="#ffe9c4" stopOpacity="0.38" />
              <stop offset="1" stopColor="#ffc56b" stopOpacity="0.55" />
            </linearGradient>
            <radialGradient id="bulb-glow" cx="40" cy="78" r="30" gradientUnits="userSpaceOnUse">
              <stop stopColor="#fff3d6" />
              <stop offset="0.45" stopColor="#ffd48a" stopOpacity="0.75" />
              <stop offset="1" stopColor="#ffb84d" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="bulb-metal" x1="28" y1="0" x2="52" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0a1b35" />
              <stop offset="0.38" stopColor="#5d86c9" />
              <stop offset="0.6" stopColor="#1c3a6e" />
              <stop offset="1" stopColor="#071226" />
            </linearGradient>
          </defs>
          {/* Verre soufflé, lueur puis filament. */}
          <path
            className="idea-bulb__glass"
            d="M31 31v6c0 7-4 11-9 17.500C17 61 13 68 13 78a27 27 0 0 0 54 0c0-10-4-17-9-23.500C53 48 49 44 49 37v-6Z"
          />
          <circle className="idea-bulb__glow" cx="40" cy="78" r="26" />
          <path className="idea-bulb__stem" d="M36.500 31v20l-5 9M43.500 31v20l5 9" />
          <path
            className="idea-bulb__filament"
            d="M31.500 60c-2 9-1 19 2 26 2.200-8 2.600-17 4-24 1.400 8 1.800 17 2.500 25 .7-8 1.100-17 2.500-25 1.400 7 1.800 16 4 24 3-7 4-17 2-26"
          />
          <path className="idea-bulb__shine" d="M20.500 75c.4-7 3-12 6.500-17" />
          {/* Douille : bague, corps, collerette. */}
          <rect x="35" y="2" width="10" height="6" rx="2" fill="url(#bulb-metal)" />
          <path d="M33 7h14l4 6v15H29V13Z" fill="url(#bulb-metal)" />
          <rect x="27" y="26" width="26" height="6" rx="2.500" fill="url(#bulb-metal)" />
        </svg>
      </span>
    </div>
  );
}
