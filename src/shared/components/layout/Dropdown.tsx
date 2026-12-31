"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { panel } from "@/shared/components/motion/timings";

type Props = {
  /** What the button shows. */
  label: ReactNode;
  /** For screen readers, when the button shows only an icon. */
  buttonLabel?: string;
  buttonClassName: string;
  /** Position, size, border and corners of the panel. */
  panelClassName: string;
  children: ReactNode;
};

/** A button that opens a panel. Used for the categories and the user menu. */
export default function Dropdown({
  label,
  buttonLabel,
  buttonClassName,
  panelClassName,
  children,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // While open, a click or a Tab outside closes it, and so does Escape.
  useEffect(() => {
    if (!isOpen) return;

    function closeIfOutside(event: Event) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    }

    document.addEventListener("pointerdown", closeIfOutside);
    document.addEventListener("focusin", closeIfOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeIfOutside);
      document.removeEventListener("focusin", closeIfOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={buttonLabel}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={buttonClassName}
      >
        {label}
      </button>
      {/* Keeps the closing panel on the screen until it has faded out. */}
      <AnimatePresence>
        {isOpen && (
          // Choosing a link or button inside also closes the panel.
          <m.div
            {...panel}
            onClick={(event) => {
              if ((event.target as Element).closest("a, button"))
                setIsOpen(false);
            }}
            className={`border-line absolute top-full z-50 bg-white ${panelClassName}`}
          >
            {children}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
