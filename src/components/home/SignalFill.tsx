"use client";

import { motion } from "motion/react";

/** Jauge qui se remplit à l'arrivée dans l'écran. */
export function SignalFill({ width, muted = false }: { width: string; muted?: boolean }) {
  return (
    // L'enveloppe est observée : une barre à l'échelle 0 n'a pas de surface visible.
    <motion.span
      className="block h-full"
      initial="empty"
      whileInView="full"
      viewport={{ once: true }}
    >
      <motion.i
        data-reveal=""
        className={muted ? "is-muted" : undefined}
        style={{ width, originX: 0 }}
        variants={{ empty: { scaleX: 0 }, full: { scaleX: 1 } }}
        transition={{ duration: 1.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.span>
  );
}
