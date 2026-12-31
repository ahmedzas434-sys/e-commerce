"use client";

import {
  AnimatePresence,
  domMax,
  LazyMotion,
  useIsPresent,
} from "motion/react";
import * as m from "motion/react-m";
import type { ComponentProps, ReactNode } from "react";
import { closeRow, fadeOut, slide } from "./timings";

type ItemProps = ComponentProps<typeof m.li>;

/**
 * One row of a list, inside <AnimatePresence>. When it is removed it fades out
 * while its height closes, so everything below it slides up.
 */
export function RemovableRow(props: ItemProps) {
  const isPresent = useIsPresent();

  return (
    <m.li
      exit={closeRow}
      // Nobody can press a button of a row that is leaving.
      inert={!isPresent}
      style={isPresent ? undefined : { overflow: "hidden" }}
      {...props}
    />
  );
}

type GridProps = { className?: string; children: ReactNode };

/**
 * A grid of RemovableCards. Sliding to another place of a grid needs the full
 * version of Motion (domMax), so only the pages with this grid load it.
 */
export function RemovableGrid({ className = "", children }: GridProps) {
  return (
    <LazyMotion features={domMax} strict>
      <ul className={`relative ${className}`}>
        {/* popLayout: a leaving card gives its place free at once. */}
        <AnimatePresence initial={false} mode="popLayout">
          {children}
        </AnimatePresence>
      </ul>
    </LazyMotion>
  );
}

/** One card of the grid. It fades out, and the others slide into place. */
export function RemovableCard(props: ItemProps) {
  const isPresent = useIsPresent();

  return (
    <m.li
      layout="position"
      transition={slide}
      exit={fadeOut}
      inert={!isPresent}
      {...props}
    />
  );
}

type SwapProps = {
  /** Shown instead of the content when nothing is left. */
  empty: ReactNode;
  isEmpty: boolean;
  /** Gray blocks go away at once. Only real content fades out. */
  isLoading: boolean;
  children: ReactNode;
};

/** When the last item is removed, the page fades out before the empty one. */
export function FadeToEmpty({
  empty,
  isEmpty,
  isLoading,
  children,
}: SwapProps) {
  return (
    <AnimatePresence initial={false} mode="wait">
      {isEmpty ? (
        <div key="empty">{empty}</div>
      ) : (
        <m.div key="content" exit={isLoading ? undefined : fadeOut}>
          {children}
        </m.div>
      )}
    </AnimatePresence>
  );
}
