import Link from "next/link";
import type { ReactNode } from "react";
import { buttonStyles } from "./Button";

type Props = {
  icon: ReactNode;
  title: string;
  text: string;
  /** Optional link under the text, for example back to the shop. */
  action?: { label: string; href: string };
};

export default function EmptyState({ icon, title, text, action }: Props) {
  return (
    <div className="flex flex-col items-center px-4 py-16 text-center">
      <div className="bg-soft text-muted flex size-20 items-center justify-center rounded-full">
        {icon}
      </div>
      <h2 className="text-navy mt-6 text-xl font-bold">{title}</h2>
      <p className="text-muted mt-2 max-w-md">{text}</p>
      {action && (
        <Link href={action.href} className={`mt-6 ${buttonStyles()}`}>
          {action.label}
        </Link>
      )}
    </div>
  );
}
