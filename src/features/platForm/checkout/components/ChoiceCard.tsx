import type { ReactNode } from "react";
import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";

/** The boxes of the card. ChoiceCardSkeleton uses them too. */
const choiceCard = {
  card: "flex items-center gap-4 rounded-xl border-2 p-4",
  icon: "size-10 shrink-0 rounded-lg",
  details: "min-w-0 grow",
  radio: "size-5 shrink-0",
};

type SkeletonProps = {
  /** On a phone the text of an address needs two lines. */
  isLong?: boolean;
};

export function ChoiceCardSkeleton({ isLong = false }: SkeletonProps) {
  return (
    <div className={`border-line ${choiceCard.card}`}>
      <Skeleton className={choiceCard.icon} />
      <div className={choiceCard.details}>
        <SkeletonText className="w-24" />
        <SkeletonText className="w-56 text-sm" />
        {isLong && <SkeletonText className="w-24 text-sm sm:hidden" />}
      </div>
      <Skeleton className={`rounded-full ${choiceCard.radio}`} />
    </div>
  );
}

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
      className={`has-focus-visible:outline-primary-600 cursor-pointer transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 ${choiceCard.card} ${isChecked ? "border-primary-600 bg-primary-50" : "border-line hover:border-primary-200"}`}
    >
      <span
        className={`flex items-center justify-center ${choiceCard.icon} ${isChecked ? "bg-primary-600 text-white" : "text-muted bg-gray-100"}`}
      >
        {icon}
      </span>
      <span className={choiceCard.details}>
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
        className={`accent-primary-600 outline-none ${choiceCard.radio}`}
      />
    </label>
  );
}
