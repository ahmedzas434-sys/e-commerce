"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";
import {
  ANIMATED_CARDS,
  cardVariants,
  fadeVariants,
  gridVariants,
} from "./timings";
import { useReveal } from "./useReveal";

type ListProps = { className?: string; children: ReactNode };

/** A list whose first cards come in one after another. */
export function RevealList({ className, children }: ListProps) {
  const { ref, isWaiting } = useReveal<HTMLUListElement>();

  return (
    <m.ul
      ref={ref}
      initial={false}
      // The items inside follow this name in their own variants.
      animate={isWaiting ? "waiting" : "shown"}
      variants={gridVariants}
      className={className}
    >
      {children}
    </m.ul>
  );
}

type ItemProps = ListProps & { index: number };

export function RevealItem({ index, className, children }: ItemProps) {
  const variants = useReducedMotion() ? fadeVariants : cardVariants;

  return (
    <m.li
      variants={index < ANIMATED_CARDS ? variants : undefined}
      className={className}
    >
      {children}
    </m.li>
  );
}
