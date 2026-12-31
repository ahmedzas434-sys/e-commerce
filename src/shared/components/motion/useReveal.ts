import { useEffect, useRef, useState } from "react";

/** How much of the element must be on the screen before it comes in. */
const VISIBLE_PX = 60;

/**
 * Tells when something should wait below the screen and when it may come in.
 * It starts as "not waiting", so the server sends visible content: the first
 * screen shows at once, and the page also works without JavaScript.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [isWaiting, setIsWaiting] = useState(false);
  const [isWide, setIsWide] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    let isFirstCheck = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const { top } = entry.boundingClientRect;
        // Already on the screen when it appeared: leave it as it is.
        const isInFirstScreen = isFirstCheck && top < window.innerHeight;
        isFirstCheck = false;

        if (entry.isIntersecting || isInFirstScreen) {
          setIsWaiting(false);
          observer.disconnect(); // Once is enough.
        } else {
          setIsWide(window.matchMedia("(min-width: 48rem)").matches);
          setIsWaiting(true);
        }
      },
      { rootMargin: `0px 0px -${VISIBLE_PX}px 0px` },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, isWaiting, isWide };
}
