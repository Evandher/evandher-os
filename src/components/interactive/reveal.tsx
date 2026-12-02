"use client";
import { LazyMotion, m, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
const loadFeatures = () =>
  import("./motion-features").then((module) => module.default);
export function Reveal({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures} strict>
        <m.div
          initial={false}
          animate={{ y: [6, 0] }}
          transition={{ duration: 0.45 }}
        >
          {children}
        </m.div>
      </LazyMotion>
    </MotionConfig>
  );
}
