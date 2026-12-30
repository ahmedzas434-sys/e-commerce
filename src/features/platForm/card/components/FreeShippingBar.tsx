import { IconTruckFilled } from "@tabler/icons-react";
import { formatPrice } from "@/shared/utils/price";
import { STORE } from "@/shared/utils/storeInfo";

type Props = { total: number };

export default function FreeShippingBar({ total }: Props) {
  const goal = STORE.freeShippingFrom;

  if (total >= goal) {
    return (
      <div className="bg-primary-50 text-primary-700 flex items-center gap-3 rounded-xl p-4">
        <span className="bg-primary-100 text-primary-600 flex size-10 shrink-0 items-center justify-center rounded-full">
          <IconTruckFilled size={20} />
        </span>
        <div>
          <p className="font-semibold">Free Shipping!</p>
          <p className="text-sm">You qualify for free delivery</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-orange-50 p-4">
      <p className="flex items-center gap-2 text-sm font-medium">
        <IconTruckFilled size={20} className="shrink-0 text-orange-500" />
        Add {formatPrice(goal - total)} for free shipping
      </p>
      {/* Only a picture of the text above, so screen readers skip it. */}
      <div
        aria-hidden
        className="mt-3 h-2 overflow-hidden rounded-full bg-orange-100"
      >
        <div
          style={{ width: `${(total / goal) * 100}%` }}
          className="h-full rounded-full bg-orange-400 transition-[width] duration-500"
        />
      </div>
    </div>
  );
}
