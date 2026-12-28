import { useEffect, useRef, useState } from "react";

/** A page is what fits on the screen: one big slide, or a few small cards. */
function getPageCount(track: HTMLElement) {
  return Math.max(1, Math.ceil((track.scrollWidth - 1) / track.clientWidth));
}

/** Loops: after the last page comes the first, and the other way round. */
function scrollToPage(track: HTMLElement | null, page: number) {
  if (!track) return;
  const count = getPageCount(track);
  track.scrollTo({ left: ((page + count) % count) * track.clientWidth });
}

/**
 * Moves a row of slides that uses CSS scroll snap. The scroll position decides
 * which page is current, so swiping works too.
 * Leave out autoplayMs for a slider that moves only when the user asks.
 */
export function useSlider(autoplayMs?: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersStill = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!autoplayMs || isPaused || prefersStill) return;

    // Runs again when `current` changes, so every page gets its full time.
    const timer = setInterval(
      () => scrollToPage(trackRef.current, current + 1),
      autoplayMs,
    );
    return () => clearInterval(timer);
  }, [autoplayMs, current, isPaused]);

  function goTo(page: number) {
    scrollToPage(trackRef.current, page);
  }

  /** Put this on the onScroll of the row. */
  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft, clientWidth, scrollWidth } = track;
    // The last page can be shorter, so the end of the row is the last page.
    const isAtEnd = scrollLeft + clientWidth >= scrollWidth - 2;
    setCurrent(
      isAtEnd ? getPageCount(track) - 1 : Math.round(scrollLeft / clientWidth),
    );
  }

  return { trackRef, current, goTo, handleScroll, setIsPaused };
}
