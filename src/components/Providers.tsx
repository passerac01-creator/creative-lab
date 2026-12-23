"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { SpotlightTracker } from "@/components/ui/SpotlightTracker";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SpotlightTracker />
      {children}
    </MotionConfig>
  );
}
