"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { lift, zoom } from "./timings";

type CardProps = {
  as?: "div" | "article";
  className?: string;
  children: ReactNode;
};

/** Rises a little under the mouse. A HoverPicture inside it zooms as well. */
export function HoverCard({ as = "div", className = "", children }: CardProps) {
  const Tag = m[as];
  const prefersNoMovement = useReducedMotion();

  return (
    <Tag
      initial={false}
      animate="rest"
      whileHover={prefersNoMovement ? undefined : "hover"}
      variants={lift}
      // The thin strip under the card fills the gap when it rises. Without it,
      // a mouse on the lower edge would lose the card and catch it again.
      className={`relative after:absolute after:inset-x-0 after:top-full after:h-1 ${className}`}
    >
      {children}
    </Tag>
  );
}

type PictureProps = { className?: string; children: ReactNode };

export function HoverPicture({ className, children }: PictureProps) {
  return (
    <m.span variants={zoom} className={className}>
      {children}
    </m.span>
  );
}
