import { useEffect, useRef, useState } from "react";

function scrollToSlide(track: HTMLElement | null, index: number) {
  track?.scrollTo({ left: index * track.clientWidth });
}

/**
 * Moves a row of full-width slides that uses CSS scroll snap. The scroll
 * position decides which slide is current, so swiping works too.
 * Leave out autoplayMs for a slider that moves only when the user asks.
 */
export function useSlider(count: number, autoplayMs?: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersStill = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!autoplayMs || isPaused || prefersStill) return;

    // Runs again when `current` changes, so every slide gets its full time.
    const timer = setInterval(
      () => scrollToSlide(trackRef.current, (current + 1) % count),
      autoplayMs,
    );
    return () => clearInterval(timer);
  }, [autoplayMs, count, current, isPaused]);

  /** Loops: after the last slide comes the first, and the other way round. */
  function goTo(index: number) {
    scrollToSlide(trackRef.current, (index + count) % count);
  }

  /** Put this on the onScroll of the row. */
  function handleScroll() {
    const track = trackRef.current;
    if (track) setCurrent(Math.round(track.scrollLeft / track.clientWidth));
  }

  return { trackRef, current, goTo, handleScroll, setIsPaused };
}
