"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  /** What the button shows. */
  label: ReactNode;
  buttonClassName: string;
  panelClassName?: string;
  children: ReactNode;
};

/** A button that opens a panel. Used for the categories and the user menu. */
export default function Dropdown({
  label,
  buttonClassName,
  panelClassName = "",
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
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={buttonClassName}
      >
        {label}
      </button>
      {isOpen && (
        // Choosing a link or button inside also closes the panel.
        <div
          onClick={() => setIsOpen(false)}
          className={`border-line absolute top-full z-50 mt-3 w-56 rounded-xl border bg-white py-2 shadow-lg ${panelClassName}`}
        >
          {children}
        </div>
      )}
    </div>
  );
}
