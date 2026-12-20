"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { DashboardMockup, ShowreelMockup, StorefrontMockup } from "./Mockups";

export function HeroShowcase() {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 55, damping: 16, mass: 0.7 });
  const sy = useSpring(py, { stiffness: 55, damping: 16, mass: 0.7 });
  const amp = reduce ? 0 : 1;

  const browserX = useTransform(sx, [-0.5, 0.5], [-11 * amp, 11 * amp]);
  const browserY = useTransform(sy, [-0.5, 0.5], [-8 * amp, 8 * amp]);
  const dashX = useTransform(sx, [-0.5, 0.5], [16 * amp, -16 * amp]);
  const dashY = useTransform(sy, [-0.5, 0.5], [11 * amp, -11 * amp]);
  const reelX = useTransform(sx, [-0.5, 0.5], [-20 * amp, 20 * amp]);
  const reelY = useTransform(sy, [-0.5, 0.5], [13 * amp, -13 * amp]);
  const orbX = useTransform(sx, [-0.5, 0.5], [8 * amp, -8 * amp]);
  const orbY = useTransform(sy, [-0.5, 0.5], [6 * amp, -6 * amp]);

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
      className="hero-showcase"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hs-glow" aria-hidden="true" />

      <motion.div className="hs-orb-wrap" style={{ x: orbX, y: orbY }} aria-hidden="true">
        <div className="hs-ring">
          <svg viewBox="0 0 200 200" className="animate-spin-slow">
            <defs>
              <path
                id="hs-orbit-path"
                d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0"
              />
            </defs>
            <text className="hs-ring-text">
              <textPath href="#hs-orbit-path" startOffset="0%">
                STRATÉGIE · DESIGN · DÉVELOPPEMENT · MOTION · STRATÉGIE · DESIGN · DÉVELOPPEMENT ·
                MOTION ·
              </textPath>
            </text>
          </svg>
        </div>
        <div className="hs-orb">
          <span className="hs-orb-line hs-orb-line-a" />
          <span className="hs-orb-line hs-orb-line-b" />
          <span className="hs-orb-line hs-orb-line-c" />
        </div>
        <span className="hs-satellite" />
      </motion.div>

      <motion.div className="hs-layer hs-browser" style={{ x: browserX, y: browserY }} aria-hidden="true">
        <div className="hs-float hs-float-a">
          <div className="hs-window hs-window-light">
            <StorefrontMockup />
          </div>
        </div>
      </motion.div>

      <motion.div className="hs-layer hs-dash" style={{ x: dashX, y: dashY }} aria-hidden="true">
        <div className="hs-float hs-float-b">
          <div className="hs-window hs-window-dark">
            <DashboardMockup />
          </div>
        </div>
      </motion.div>

      <motion.div className="hs-layer hs-reel" style={{ x: reelX, y: reelY }} aria-hidden="true">
        <div className="hs-float hs-float-c">
          <div className="hs-window hs-window-reel">
            <ShowreelMockup />
          </div>
        </div>
      </motion.div>

      <div className="hs-chip hs-chip-a" aria-hidden="true">
        <span className="hs-chip-dot" />
        Design · Code · Motion
      </div>
      <div className="hs-chip hs-chip-b" aria-hidden="true">
        <span className="hs-chip-star">✦</span>
        Concepts studio — 2026
      </div>
    </div>
  );
}
