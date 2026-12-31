import type { ReactNode } from "react";

type Props = {
  isPending: boolean;
  /** For example "Saving...". Not much longer than the normal text. */
  pendingText: string;
  /** The normal text, with its icon. */
  children: ReactNode;
};

/**
 * The text of a button that saves something. While saving, the normal text is
 * only invisible, so it still takes its place and the button keeps its size.
 */
export default function ButtonText({
  isPending,
  pendingText,
  children,
}: Props) {
  return (
    <span className="relative">
      <span
        className={`flex items-center justify-center gap-2 ${isPending ? "invisible" : ""}`}
      >
        {children}
      </span>
      {isPending && (
        <span className="absolute inset-0 flex items-center justify-center whitespace-nowrap">
          {pendingText}
        </span>
      )}
    </span>
  );
}
