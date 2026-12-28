"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = { children: ReactNode };

/**
 * Fades its content in the first time it is scrolled into view. The
 * "motion-safe" classes do nothing when the user prefers reduced motion.
 */
export default function FadeIn({ children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      // Wait until 60px of the section are on the screen.
      { rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`motion-safe:transition motion-safe:duration-700 ${isVisible ? "" : "motion-safe:translate-y-6 motion-safe:opacity-0"}`}
    >
      {children}
    </div>
  );
}
