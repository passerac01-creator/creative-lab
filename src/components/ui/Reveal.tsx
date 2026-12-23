"use client";

import { motion, useInView } from "motion/react";
import { useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  amount?: number;
  duration?: number;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Apparition au scroll. Le rendu SSR et le premier rendu client sont identiques
 * (aucune lecture de useReducedMotion ici) ; la préférence « réduire les animations »
 * est gérée par MotionConfig et par la règle CSS [data-reveal] de globals.css.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  x = 0,
  amount = 0.18,
  duration = 0.8,
}: RevealProps) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px -6% 0px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

type RevealStaggerProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
};

export function RevealGroup({
  children,
  className,
  delay = 0,
  stagger = 0.08,
}: RevealStaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -6% 0px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  y = 26,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.75, ease: EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Titre de section qui « monte » derrière un volet. Le texte n'est pas découpé
 * en mots : la traduction automatique FR → EN travaille sur les nœuds de texte.
 * L'observation se fait sur l'enveloppe, jamais sur l'élément masqué.
 */
export function RevealTitle({
  children,
  className,
  as = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  const Title = as === "h1" ? motion.h1 : motion.h2;
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -6% 0px" }}
    >
      <Title
        data-reveal=""
        className={className}
        variants={{
          hidden: { clipPath: "inset(0% -4% 100% -4%)", y: 56 },
          visible: {
            clipPath: "inset(-20% -4% -20% -4%)",
            y: 0,
            transition: { duration: 1.05, ease: EASE },
          },
        }}
      >
        {children}
      </Title>
    </motion.div>
  );
}

/** Pose `data-in="true"` une fois visible ; la chorégraphie est décrite en CSS. */
export function InView({
  children,
  className,
  amount = 0.25,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount });
  return (
    <div ref={ref} className={className} data-in={inView}>
      {children}
    </div>
  );
}
