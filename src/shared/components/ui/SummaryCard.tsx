import { IconShoppingBag } from "@tabler/icons-react";
import type { ReactNode } from "react";
import type { CartResponse } from "@/shared/types/cart";
import { getCartCount } from "@/shared/utils/getCartCount";
import { SkeletonText } from "./Skeleton";

type Props = {
  /** Undefined while loading. */
  cart?: CartResponse;
  children: ReactNode;
};

/** The "Order Summary" of the cart and of Checkout. Stays visible on desktop. */
export default function SummaryCard({ cart, children }: Props) {
  const count = cart && getCartCount(cart);

  return (
    <section
      aria-labelledby="summary-title"
      className="min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:sticky lg:top-24"
    >
      <div className="from-primary-600 to-primary-700 bg-linear-to-r px-6 py-4 text-white">
        <h2
          id="summary-title"
          className="flex items-center gap-2 text-lg font-bold"
        >
          <IconShoppingBag size={20} />
          Order Summary
        </h2>
        <p className="mt-1 text-sm">
          {count === undefined ? (
            <SkeletonText className="w-32" />
          ) : (
            `${count} ${count === 1 ? "item" : "items"} in your cart`
          )}
        </p>
      </div>
      <div className="space-y-5 p-6">{children}</div>
    </section>
  );
}
