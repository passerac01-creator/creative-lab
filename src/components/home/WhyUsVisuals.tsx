"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon } from "@/components/ui/icons";

/* [gauche, haut, largeur, hauteur] en %, pour chacun des six blocs. */
type Box = [number, number, number, number];
const LAYOUTS: Box[][] = [
  [[0, 0, 100, 16], [0, 22, 58, 50], [62, 22, 38, 22], [62, 50, 38, 22], [0, 78, 29, 22], [33, 78, 67, 22]],
  [[0, 0, 22, 100], [26, 0, 74, 38], [26, 44, 35, 56], [65, 44, 35, 25], [65, 75, 16, 25], [84, 75, 16, 25]],
  [[0, 0, 48, 62], [52, 0, 48, 28], [52, 34, 22, 28], [78, 34, 22, 28], [0, 68, 74, 32], [78, 68, 22, 32]],
];

/** Sur mesure : les mêmes blocs se recomposent en plusieurs mises en page. */
export function LayoutVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setStep((n) => (n + 1) % LAYOUTS.length), 2600);
    return () => window.clearInterval(timer);
  }, [inView]);

  return (
    <div ref={ref} className="why-layout" aria-hidden="true">
      {LAYOUTS[step].map(([left, top, width, height], index) => (
        <i
          key={index}
          style={
            {
              left: `${left}%`,
              top: `${top}%`,
              width: `${width}%`,
              height: `${height}%`,
              "--i": index,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Polyvalents : quatre métiers reliés au même centre. */
export function LinksVisual() {
  return (
    <div className="why-links" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {["M50 50 16 18", "M50 50 84 18", "M50 50 16 82", "M50 50 84 82"].map((d, index) => (
          <g key={d} style={{ "--i": index } as CSSProperties}>
            <path d={d} className="why-links__line" vectorEffect="non-scaling-stroke" />
            <path d={d} className="why-links__flow" vectorEffect="non-scaling-stroke" pathLength={100} />
          </g>
        ))}
      </svg>
      <b>
        <Icon name="sparkle" size={22} />
      </b>
      <span>Stratégie</span>
      <span>Design</span>
      <span>Technologie</span>
      <span>Image</span>
    </div>
  );
}

/** Créatifs avec méthode : le brouillon devient une ligne claire. */
export function SquiggleVisual() {
  return (
    <svg className="why-squiggle" viewBox="0 0 420 150" aria-hidden="true">
      <path
        pathLength={1}
        d="M14 82C30 20 78 24 66 78S18 128 40 66 118 8 108 70 52 146 84 84 164 12 152 78 104 136 134 86 196 34 196 80 178 112 206 88 240 62 258 76 284 78 396 76"
      />
      <circle cx="398" cy="76" r="8" />
    </svg>
  );
}

/** Techniquement solides : des fondations posées bloc après bloc. */
export function FoundationVisual() {
  return (
    <ul className="why-foundation" aria-hidden="true">
      {["Performance", "Accessibilité", "Sécurité", "Évolutivité"].map((label, index) => (
        <li key={label} style={{ "--i": index } as CSSProperties}>
          <span>{label}</span>
          <em>
            <Icon name="check" size={13} strokeWidth={2.4} />
          </em>
        </li>
      ))}
    </ul>
  );
}
