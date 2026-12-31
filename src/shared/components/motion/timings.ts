import { stagger, type Variants } from "motion/react";

// The timings and distances of the site's animations. Seconds and pixels.
// Only the entrance of a page (animate-enter) is in globals.css.

/** Starts fast and lands softly. It never goes too far, so nothing bounces. */
const softEase = [0.22, 1, 0.36, 1] as const;

/** A part of a page that comes in. */
export const entrance = { duration: 0.5, ease: softEase };
export const offsets = {
  /** For people who asked for less movement: only the fade is left. */
  none: { x: 0, y: 0 },
  below: { x: 0, y: 24 },
  left: { x: -40, y: 0 },
  right: { x: 40, y: 0 },
};
export type Side = "below" | "left" | "right";

/** Cards that come in one after another. The others are just there. */
export const ANIMATED_CARDS = 8;
export const gridVariants: Variants = {
  waiting: {},
  shown: { transition: { delayChildren: stagger(0.06) } },
};
const shown = { opacity: 1, y: 0, transition: entrance };
export const cardVariants: Variants = {
  // Nobody sees this step: the card is still below the screen.
  waiting: { opacity: 0, y: 24, transition: { duration: 0 } },
  shown,
};
/** The same without movement. */
export const fadeVariants: Variants = {
  waiting: { opacity: 0, transition: { duration: 0 } },
  shown,
};

/** Small answers to the mouse, the finger and the keyboard. */
export const feedback = { duration: 0.2, ease: softEase };
export const lift = { rest: { y: 0 }, hover: { y: -4 } };
export const zoom = { rest: { scale: 1 }, hover: { scale: 1.04 } };
export const press = { scale: 0.97, transition: { duration: 0.15 } };
export const pop = {
  scale: [1, 1.2, 1],
  transition: { duration: 0.25, ease: "easeOut" as const },
};

/** Things that open and close. */
export const openClose = { duration: 0.25, ease: softEase };
export const panel = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.2, ease: softEase },
};

/** Removed from the cart or the wishlist. */
export const fadeOut = { opacity: 0, transition: { duration: 0.2 } };
export const closeRow = {
  opacity: 0,
  height: 0,
  paddingBottom: 0,
  transition: openClose,
};
export const slide = { duration: 0.3, ease: softEase };

/** The same as below for a confirm box, 0.2s: it fades and grows a little. */
export const confirmMotion =
  "scale-95 opacity-0 transition-[opacity,scale,display,overlay] transition-discrete duration-200 ease-out open:scale-100 open:opacity-100 starting:open:scale-95 starting:open:opacity-0 backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-200 open:backdrop:opacity-100 starting:open:backdrop:opacity-0 motion-reduce:scale-100 motion-reduce:starting:open:scale-100";

/**
 * The mobile menu and the Search filters are native <dialog>s, and only the
 * browser can keep a closing one on the screen. So CSS moves them, 0.3s,
 * together with their overlay.
 */
const sidePanelMotion =
  "transition-[translate,display,overlay] transition-discrete duration-300 ease-out open:translate-x-0 backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:backdrop:opacity-100 starting:open:backdrop:opacity-0 motion-reduce:transition-none motion-reduce:backdrop:transition-none";
/** From the right side of the screen. */
export const mobileMenuMotion = `translate-x-full starting:open:translate-x-full ${sidePanelMotion}`;
/** From the left side. */
export const filtersMotion = `-translate-x-full starting:open:-translate-x-full ${sidePanelMotion}`;
