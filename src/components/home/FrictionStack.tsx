"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

export type Friction = {
  number: string;
  title: string;
  tag: string;
  description: string;
  fix: string;
  visual: "hidden" | "shifted" | "manual" | "silent";
};

const BLOCKS: Record<Friction["visual"], number> = {
  hidden: 20,
  shifted: 4,
  manual: 4,
  silent: 11,
};

/** Illustration abstraite, sans texte : le problème, puis sa résolution en boucle. */
function FrictionVisual({ kind }: { kind: Friction["visual"] }) {
  return (
    <div className={`friction-visual friction-visual--${kind}`} aria-hidden="true">
      {Array.from({ length: BLOCKS[kind] }, (_, index) => (
        <i key={index} style={{ "--i": index } as React.CSSProperties} />
      ))}
    </div>
  );
}

function FrictionCard({
  item,
  index,
  total,
  progress,
}: {
  item: Friction;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.025]);
  return (
    <li className="friction-slot" style={{ "--i": index } as React.CSSProperties}>
      <motion.article className="friction-card" data-spot="" style={{ scale }}>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[0.6875rem] tracking-[0.12em] text-accent-ink">
              {item.number}
            </span>
            <span className="rounded-full border border-bone/12 px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-sage">
              {item.tag}
            </span>
          </div>
          <h3 className="mt-5 text-[clamp(2.2rem,4vw,3.5rem)] font-medium leading-[0.95] tracking-[-0.05em] text-bone">
            {item.title}
          </h3>
          <p className="mt-4 max-w-xl text-[0.97rem] leading-relaxed text-bone/70">
            {item.description}
          </p>
          <p className="mt-auto flex items-start gap-2.5 pt-5 text-[0.9rem] font-medium text-accent-ink">
            <span className="mt-[0.42em] size-2 shrink-0 bg-lime" aria-hidden="true" />
            {item.fix}
          </p>
        </div>
        <FrictionVisual kind={item.visual} />
      </motion.article>
    </li>
  );
}

/** Blocs qui se figent et s'empilent au scroll (position sticky). */
export function FrictionStack({ items }: { items: Friction[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 20%", "end end"] });
  return (
    <ol ref={ref} className="friction-stack">
      {items.map((item, index) => (
        <FrictionCard
          key={item.number}
          item={item}
          index={index}
          total={items.length}
          progress={scrollYProgress}
        />
      ))}
    </ol>
  );
}
