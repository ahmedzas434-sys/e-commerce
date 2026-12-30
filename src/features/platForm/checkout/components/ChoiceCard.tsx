import type { ReactNode } from "react";

type Props = {
  /** The same for all choices of one question. */
  name: string;
  isChecked: boolean;
  onSelect: () => void;
  icon: ReactNode;
  title: string;
  text: string;
};

/** A radio button that looks like a card. */
export default function ChoiceCard({
  name,
  isChecked,
  onSelect,
  icon,
  title,
  text,
}: Props) {
  return (
    <label
      className={`has-focus-visible:outline-primary-600 flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 ${isChecked ? "border-primary-600 bg-primary-50" : "border-line hover:border-primary-200"}`}
    >
      <span
        className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${isChecked ? "bg-primary-600 text-white" : "text-muted bg-gray-100"}`}
      >
        {icon}
      </span>
      <span className="min-w-0 grow">
        <span className="text-navy block font-semibold wrap-break-word">
          {title}
        </span>
        <span className="text-muted block text-sm wrap-break-word">{text}</span>
      </span>
      <input
        type="radio"
        name={name}
        checked={isChecked}
        onChange={onSelect}
        className="accent-primary-600 size-5 shrink-0 outline-none"
      />
    </label>
  );
}
