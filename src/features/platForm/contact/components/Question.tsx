"use client";

import { IconChevronDown } from "@tabler/icons-react";
import * as m from "motion/react-m";
import { useState, type MouseEvent, type ReactNode } from "react";
import { openClose } from "@/shared/components/motion/timings";
import { useIsHydrated } from "@/shared/hooks/useIsHydrated";

type Props = { question: string; children: ReactNode };

/**
 * One question of the FAQ. It is still a native <details>, so it also opens
 * without JavaScript. With JavaScript, its height opens and closes slowly.
 */
export default function Question({ question, children }: Props) {
  const isHydrated = useIsHydrated();
  const [isOpen, setIsOpen] = useState(false);
  // A closed <details> hides its content at once, so while the height shrinks
  // it must stay open a little longer than isOpen.
  const [isInDetails, setIsInDetails] = useState(false);

  function open() {
    setIsOpen(true);
    setIsInDetails(true);
  }

  function handleClick(event: MouseEvent) {
    event.preventDefault(); // We open and close it ourselves.
    if (isOpen) setIsOpen(false);
    else open();
  }

  return (
    <details
      open={isInDetails}
      // The browser can open it too, when somebody searches in the page.
      onToggle={(event) => {
        if (event.currentTarget.open && !isInDetails) open();
      }}
    >
      <summary
        onClick={handleClick}
        className="text-primary-700 hover:text-primary-800 flex cursor-pointer list-none items-center justify-between gap-3 py-3 font-medium -outline-offset-2 [&::-webkit-details-marker]:hidden"
      >
        {question}
        <m.span
          aria-hidden
          initial={false}
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={openClose}
          className="shrink-0"
        >
          <IconChevronDown size={18} />
        </m.span>
      </summary>
      <m.div
        initial={false}
        animate={{ height: isOpen || !isHydrated ? "auto" : 0 }}
        transition={openClose}
        onAnimationComplete={() => {
          if (!isOpen) setIsInDetails(false);
        }}
        className="overflow-hidden"
      >
        <p className="pb-3 wrap-break-word">{children}</p>
      </m.div>
    </details>
  );
}
