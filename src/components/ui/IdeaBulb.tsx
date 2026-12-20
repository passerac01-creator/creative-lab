"use client";

import { useRef, type CSSProperties } from "react";
import { useInView } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Pictogramme d'ampoule qui s'allume (idée).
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
      <span className="idea-bulb__halo" />
      <span className="idea-bulb__rays">
        {Array.from({ length: 8 }, (_, index) => (
          <i key={index} style={{ "--r": index } as CSSProperties} />
        ))}
      </span>
      <span className="idea-bulb__disc">
        <svg viewBox="0 0 64 64" fill="none" className="idea-bulb__svg">
          <path
            className="idea-bulb__glass"
            d="M32 10.5c-9.1 0-16.5 7.3-16.5 16.3 0 5.5 2.7 9.4 6.3 12.5 1.9 1.6 3.1 3.5 3.5 5.9l.2 1.3h13l.2-1.3c.4-2.4 1.6-4.3 3.5-5.9 3.6-3.1 6.3-7 6.3-12.5 0-9-7.4-16.3-16.5-16.3Z"
          />
          <path
            className="idea-bulb__filament"
            d="M27.4 34.4c1.5-1.8 2.8-2.6 3.8-1.1 1 1.5 1 3.2 1.7 4.4.7-1.2.7-2.9 1.7-4.4 1-1.5 2.3-.7 3.8 1.1M32 37.7v4.6"
          />
          <path className="idea-bulb__base" d="M27 46.5h10M28.2 50.5h7.6M30 54.5h4" />
        </svg>
      </span>
    </div>
  );
}
