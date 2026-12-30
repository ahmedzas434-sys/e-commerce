import { IconCircleCheckFilled, IconClockFilled } from "@tabler/icons-react";

const box = "flex items-start gap-3 rounded-xl border p-4";

type Props = {
  isPlaced: boolean;
  isWaiting: boolean;
  isLate: boolean;
  checkAgain: () => void;
};

/** The message above the list, right after an order. */
export default function NewOrderMessage({
  isPlaced,
  isWaiting,
  isLate,
  checkAgain,
}: Props) {
  return (
    // Always here, so screen readers notice when its text changes.
    <div role="status">
      {isPlaced && (
        <div
          className={`${box} border-primary-200 bg-primary-50 text-primary-700`}
        >
          <IconCircleCheckFilled size={24} className="shrink-0" />
          <div>
            <p className="font-semibold">Your order is placed</p>
            <p className="text-sm">
              Thank you! You can follow it on this page.
            </p>
          </div>
        </div>
      )}

      {(isWaiting || isLate) && (
        <div className={`${box} border-orange-200 bg-orange-50`}>
          <IconClockFilled size={24} className="shrink-0 text-orange-500" />
          <div>
            <p className="text-navy font-semibold">
              {isWaiting
                ? "Your new order is on its way to this page"
                : "Your new order is not here yet"}
            </p>
            <p className="text-sm">
              {isWaiting
                ? "This takes a moment after a card payment."
                : "Please don't pay again. It can take a few minutes. "}
              {isLate && (
                <button
                  type="button"
                  onClick={checkAgain}
                  className="text-primary-600 font-medium underline"
                >
                  Check again
                </button>
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
