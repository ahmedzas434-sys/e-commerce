import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonStyles } from "./Button";

type Action = { label: string; href: string };

type Props = {
  icon: ReactNode;
  title: string;
  /** Use \n for a line break. */
  text: string;
  /** Optional link under the text, for example back to the shop. */
  action?: Action;
  /** A second, white link under the first one. */
  secondAction?: Action;
  /** For a page that shows nothing else: everything is larger. */
  isFullPage?: boolean;
};

export default function EmptyState({
  icon,
  title,
  text,
  action,
  secondAction,
  isFullPage = false,
}: Props) {
  // A full page has no other title, so this one is its h1.
  const Title = isFullPage ? "h1" : "h2";

  return (
    <div
      className={`flex flex-col items-center px-4 text-center ${isFullPage ? "py-25" : "py-16"}`}
    >
      <div
        className={`flex items-center justify-center rounded-full ${isFullPage ? "size-32 bg-gray-100 text-gray-300" : "bg-soft text-muted size-20"}`}
      >
        {icon}
      </div>
      <Title
        className={`text-navy font-bold ${isFullPage ? "mt-8 text-2xl" : "mt-6 text-xl"}`}
      >
        {title}
      </Title>
      <p
        className={`text-muted max-w-md whitespace-pre-line ${isFullPage ? "mt-3 leading-relaxed" : "mt-2"}`}
      >
        {text}
      </p>
      {action && (
        <Link
          href={action.href}
          className={`${buttonStyles()} ${isFullPage ? "shadow-primary-600/20 mt-8 h-13 px-8 shadow-lg" : "mt-6"}`}
        >
          {action.label}
          {isFullPage && <IconArrowRight size={18} aria-hidden />}
        </Link>
      )}
      {secondAction && (
        <Link
          href={secondAction.href}
          className={`mt-3 ${buttonStyles("outline")}`}
        >
          {secondAction.label}
        </Link>
      )}
    </div>
  );
}
