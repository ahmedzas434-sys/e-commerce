import Link from "next/link";
import type { ReactNode } from "react";

type Props = { href: string; label: string; count: number; icon: ReactNode };

/** The heart and the cart of the navbar. The badge is hidden at 0. */
export default function IconLinkWithCount({ href, label, count, icon }: Props) {
  return (
    <Link
      href={href}
      aria-label={count > 0 ? `${label}, ${count} items` : label}
      className="text-muted hover:text-primary-600 relative flex size-10 items-center justify-center transition-colors"
    >
      {icon}
      {count > 0 && (
        <span className="bg-primary-600 absolute top-0 right-0 flex h-4.5 min-w-4.5 items-center justify-center rounded-full px-1 text-xs font-semibold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
