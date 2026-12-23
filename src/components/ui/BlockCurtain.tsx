"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

/** Départ de chaque colonne (0–1) : un ordre irrégulier, mais fixe pour le SSR. */
const STARTS = [0.32, 0.08, 0.45, 0.2, 0, 0.38, 0.14, 0.5, 0.26, 0.05, 0.42, 0.18];

function Column({ progress, start }: { progress: MotionValue<number>; start: number }) {
  const scaleY = useTransform(progress, [start, start + 0.5], [0, 1]);
  return <motion.span className="block-curtain__col" style={{ scaleY }} />;
}

/** Colonnes de blocs qui montent au scroll et ouvrent la section suivante. */
export function BlockCurtain() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 55%"] });
  return (
    <div ref={ref} className="block-curtain" aria-hidden="true">
      {STARTS.map((start, index) => (
        <Column key={index} progress={scrollYProgress} start={start} />
      ))}
    </div>
  );
}
