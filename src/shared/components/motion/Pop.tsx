"use client";

import * as m from "motion/react-m";
import { useState, type ReactNode } from "react";
import { pop } from "./timings";

type Props = {
  /** Undefined while loading, so the first real value does not pop. */
  value: number | boolean | undefined;
  className?: string;
  children: ReactNode;
};

/** Grows for a moment when its value changes, but not when it becomes 0 or false. */
export default function Pop({ value, className, children }: Props) {
  const [lastValue, setLastValue] = useState(value);
  const [popCount, setPopCount] = useState(0);

  if (value !== lastValue) {
    setLastValue(value);
    if (lastValue !== undefined && value) setPopCount(popCount + 1);
  }

  return (
    // A new key starts the animation again.
    <m.span
      key={popCount}
      initial={false}
      animate={popCount > 0 ? pop : undefined}
      className={className}
    >
      {children}
    </m.span>
  );
}
