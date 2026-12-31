"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import type { ComponentProps } from "react";
import { press } from "./timings";

const MotionLink = m.create(Link);

/** A button that gives in a little while it is pressed. */
export function PressButton(props: ComponentProps<typeof m.button>) {
  return <m.button whileTap={press} {...props} />;
}

/** The same for a link that looks like a button. */
export function PressLink(props: ComponentProps<typeof MotionLink>) {
  return <MotionLink whileTap={press} {...props} />;
}
