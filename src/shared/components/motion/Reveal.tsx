"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { entrance, offsets, type Side } from "./timings";
import { useReveal } from "./useReveal";

type Props = {
  /** Where it comes from. On a phone it always comes from below. */
  from?: Side;
  className?: string;
  children: ReactNode;
};

/** A part of a page that fades and moves in once, when you scroll to it. */
export default function Reveal({ from = "below", className, children }: Props) {
  const { ref, isWaiting, isWide } = useReveal<HTMLDivElement>();
  const prefersNoMovement = useReducedMotion();
  const side = isWide ? from : "below";
  const offset = offsets[prefersNoMovement ? "none" : side];

  return (
    <m.div
      ref={ref}
      initial={false}
      animate={
        isWaiting ? { opacity: 0, ...offset } : { opacity: 1, x: 0, y: 0 }
      }
      transition={isWaiting ? { duration: 0 } : entrance}
      className={className}
    >
      {children}
    </m.div>
  );
}
