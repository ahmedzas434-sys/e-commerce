import { IconArrowRight } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { PressLink } from "@/shared/components/motion/Press";
import { buttonStyles } from "./Button";

const looks = {
  /** A part of a page, for example a list without results. */
  section: {
    box: "py-16",
    icon: "bg-soft text-muted size-20 rounded-full",
    title: "mt-6 text-xl",
    text: "mt-2 max-w-md",
    action: "mt-6",
    secondAction: "mt-3",
  },
  /** The Search page without results. */
  search: {
    box: "py-20",
    icon: "size-20 rounded-full bg-gray-100 text-gray-400",
    title: "mt-5 text-lg",
    text: "mt-2",
    action: "mt-6",
    secondAction: "mt-3",
  },
  /** The empty cart page. */
  cart: {
    box: "py-25",
    icon: "size-32 rounded-full bg-gray-100 text-gray-300",
    title: "mt-8 text-2xl",
    text: "mt-3 max-w-md leading-relaxed",
    action: "shadow-primary-600/20 mt-8 h-13 px-8 shadow-lg",
    secondAction: "mt-3",
  },
  /** The empty wishlist page. */
  wishlist: {
    box: "py-20",
    icon: "size-20 rounded-2xl bg-gray-100 text-gray-400",
    title: "mt-6 text-xl",
    text: "mt-2 max-w-sm text-sm",
    action: "mt-6 w-full max-w-sm",
    secondAction: "mt-3 w-full max-w-sm",
  },
};

type Action = { label: string; href: string };

type Props = {
  look?: keyof typeof looks;
  icon: ReactNode;
  title: string;
  /** Use \n for a line break. */
  text: string;
  /** Optional link under the text, for example back to the shop. */
  action?: Action;
  /** Something else under the text, for example a button. */
  children?: ReactNode;
  /** A second, white link under the first one. */
  secondAction?: Action;
};

export default function EmptyState({
  look = "section",
  icon,
  title,
  text,
  action,
  secondAction,
  children,
}: Props) {
  const styles = looks[look];
  const isFullPage = look === "cart" || look === "wishlist";
  // A full page has no other title, so this one is its h1.
  const Title = isFullPage ? "h1" : "h2";

  return (
    <div
      className={`flex flex-col items-center px-4 text-center ${styles.box}`}
    >
      <div className={`flex items-center justify-center ${styles.icon}`}>
        {icon}
      </div>
      <Title className={`text-navy font-bold ${styles.title}`}>{title}</Title>
      <p className={`text-muted whitespace-pre-line ${styles.text}`}>{text}</p>
      {action && (
        <PressLink
          href={action.href}
          className={`${buttonStyles()} ${styles.action}`}
        >
          {action.label}
          {isFullPage && <IconArrowRight size={18} aria-hidden />}
        </PressLink>
      )}
      {secondAction && (
        <PressLink
          href={secondAction.href}
          className={`${buttonStyles("outline")} ${styles.secondAction}`}
        >
          {secondAction.label}
        </PressLink>
      )}
      {children && <div className={styles.action}>{children}</div>}
    </div>
  );
}
