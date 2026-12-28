import { IconArrowRight } from "@tabler/icons-react";

type Props = { text: string };

/**
 * The green text of a card. It waits for a hover or the keyboard focus, but
 * only on devices that can hover: touch screens always show it. The card needs
 * the "group" class.
 */
export default function HoverHint({ text }: Props) {
  return (
    <span className="text-primary-600 inline-flex items-center gap-1 text-xs font-medium transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:text-sm [@media(hover:hover)]:opacity-0">
      {text}
      <IconArrowRight size={16} className="shrink-0" />
    </span>
  );
}
