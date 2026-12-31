"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { feedback } from "./timings";

type Props = { children: ReactNode };

/**
 * LazyMotion loads only the part of Motion that we use. "strict" reports an
 * error if somebody writes motion.div, which would load all of it.
 * reducedMotion="user" switches off movement for people who asked for that.
 */
export default function MotionProvider({ children }: Props) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={feedback}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
