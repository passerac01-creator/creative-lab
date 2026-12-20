"use client";

import Image from "next/image";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { IdeaBulb } from "@/components/ui/IdeaBulb";

const people = [
  {
    key: "artisan",
    src: "/images/people/cutout-artisan.webp",
    alt: "Artisan africain souriant tenant un bol en bois sculpté",
  },
  {
    key: "agri",
    src: "/images/people/cutout-agri.webp",
    alt: "Agricultrice africaine souriante tenant une caisse de légumes frais",
  },
  {
    key: "host",
    src: "/images/people/cutout-host.webp",
    alt: "Directrice d'hôtel africaine pensive et souriante, main près du menton",
  },
] as const;

/**
 * Scène du héros : uniquement les trois portraits détourés et l'ampoule.
 * Au scroll, les plans se déploient horizontalement (translation en X
 * contrariée : le plan gauche file à gauche, les plans centre/droite
 * glissent à droite, l'ampoule balaye vers la droite en s'élevant).
 */
export function HeroStage() {
  const reduce = useReducedMotion();
  const amp = reduce ? 0 : 1;
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 95, damping: 26, mass: 0.55 });

  // Déploiement horizontal progressif (0 → 760 px de scroll).
  const artisanX = useTransform(smoothY, [0, 380, 760], [0, -54 * amp, -122 * amp]);
  const hostX = useTransform(smoothY, [0, 380, 760], [0, 46 * amp, 82 * amp]);
  const agriX = useTransform(smoothY, [0, 380, 760], [0, 68 * amp, 144 * amp]);
  const bulbX = useTransform(smoothY, [0, 380, 760], [0, 92 * amp, 186 * amp]);

  // Translation verticale, rotations et échelle complètent la chorégraphie.
  const artisanY = useTransform(smoothY, [0, 760], [0, -34 * amp]);
  const agriY = useTransform(smoothY, [0, 760], [0, -68 * amp]);
  const hostY = useTransform(smoothY, [0, 760], [0, 40 * amp]);
  const bulbY = useTransform(smoothY, [0, 760], [0, -168 * amp]);
  const bulbRotate = useTransform(smoothY, [0, 760], [0, 13 * amp]);
  const bulbScale = useTransform(smoothY, [0, 540], [1, 1 + 0.1 * amp]);
  const bulbOpacity = useTransform(
    smoothY,
    [0, 260, 430],
    reduce ? [1, 1, 1] : [1, 0.65, 0],
  );
  const artisanRotate = useTransform(smoothY, [0, 760], [0, -2.8 * amp]);
  const agriRotate = useTransform(smoothY, [0, 760], [0, 2.6 * amp]);
  const hostRotate = useTransform(smoothY, [0, 760], [0, 1.3 * amp]);

  // Parallaxe douce à la souris (désactivée au tactile et en mouvement réduit).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 55, damping: 16, mass: 0.7 });
  const hostXPointer = useTransform(sx, [-0.5, 0.5], [6 * amp, -6 * amp]);
  const artisanXPointer = useTransform(sx, [-0.5, 0.5], [-8 * amp, 8 * amp]);
  const agriXPointer = useTransform(sx, [-0.5, 0.5], [9 * amp, -9 * amp]);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reduce) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - bounds.left) / bounds.width - 0.5);
    py.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const handlePointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      ref={stageRef}
      className="hero-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-stage__glow" aria-hidden="true" />
      <div className="hero-stage__floor" aria-hidden="true" />

      <div className="hero-stage__actors">
        {people.map((person) => {
          const style =
            person.key === "host"
              ? { x: hostX, y: hostY, rotate: hostRotate }
              : person.key === "agri"
                ? { x: agriX, y: agriY, rotate: agriRotate }
                : { x: artisanX, y: artisanY, rotate: artisanRotate };
          const pointerX =
            person.key === "host"
              ? hostXPointer
              : person.key === "agri"
                ? agriXPointer
                : artisanXPointer;

          return (
            <motion.div
              key={person.key}
              className={`hero-person hero-person--${person.key}`}
              style={style}
              aria-hidden="true"
            >
              <motion.div className="hero-person__inner" style={{ x: pointerX }}>
                <Image
                  src={person.src}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 640px) 68vw, (max-width: 1024px) 48vw, 480px"
                  className="object-contain object-bottom"
                  draggable={false}
                />
              </motion.div>
            </motion.div>
          );
        })}

        <motion.div
          className="hero-stage__bulb"
          style={{
            x: bulbX,
            y: bulbY,
            rotate: bulbRotate,
            scale: bulbScale,
            opacity: bulbOpacity,
          }}
          aria-hidden="true"
        >
          <IdeaBulb style={{ "--bulb-size": "clamp(4.2rem, 16.5cqw, 6.4rem)" } as CSSProperties} />
          <span className="hero-stage__bulb-label">
            <span className="hs-chip-dot" />
            Idée en lumière
          </span>
        </motion.div>
      </div>
    </div>
  );
}
