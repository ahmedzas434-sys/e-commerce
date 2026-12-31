import { IconMinus, IconPlus } from "@tabler/icons-react";
import { PressButton } from "@/shared/components/motion/Press";

const button =
  "flex size-9 items-center justify-center rounded-lg shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40";

type Props = {
  title: string;
  count: number;
  stock: number;
  isSaving: boolean;
  onChange: (count: number) => void;
};

/** Minus and plus, from 1 to the stock. */
export default function QuantityStepper({
  title,
  count,
  stock,
  isSaving,
  onChange,
}: Props) {
  // One change at a time. While saving we use aria-disabled, because a button
  // that is really disabled loses the keyboard focus after every press.
  function change(newCount: number) {
    if (!isSaving) onChange(newCount);
  }

  return (
    <div className="flex w-fit items-center rounded-xl border border-gray-200 bg-gray-50 p-1">
      <PressButton
        type="button"
        aria-label={`Decrease quantity of ${title}`}
        disabled={count <= 1 || stock < 1}
        aria-disabled={isSaving}
        // The stock can become lower than the count. Then go down to the stock.
        onClick={() => change(Math.min(count - 1, stock))}
        className={`${button} text-body bg-white hover:bg-gray-100`}
      >
        <IconMinus size={16} />
      </PressButton>
      <span className="text-navy w-12 text-center font-bold">{count}</span>
      <PressButton
        type="button"
        aria-label={`Increase quantity of ${title}`}
        disabled={count >= stock}
        aria-disabled={isSaving}
        onClick={() => change(count + 1)}
        className={`${button} bg-primary-600 hover:bg-primary-700 text-white`}
      >
        <IconPlus size={16} />
      </PressButton>
    </div>
  );
}
