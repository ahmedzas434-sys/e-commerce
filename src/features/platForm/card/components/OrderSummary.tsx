import {
  IconArrowLeft,
  IconLockFilled,
  IconShoppingBag,
} from "@tabler/icons-react";
import Link from "next/link";
import { buttonStyles } from "@/shared/components/ui/Button";
import { formatPrice } from "@/shared/utils/price";
import { ROUTES } from "@/shared/utils/routes";
import { STORE } from "@/shared/utils/storeInfo";
import FreeShippingBar from "./FreeShippingBar";

const row = "flex items-baseline justify-between gap-4";

type Props = {
  /** For example "3 items". */
  countText: string;
  /** From the API. It never contains a shipping fee. */
  total: number;
};

export default function OrderSummary({ countText, total }: Props) {
  const isShippingFree = total >= STORE.freeShippingFrom;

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
        <p className="mt-1 text-sm">{countText} in your cart</p>
      </div>

      <div className="space-y-5 p-6">
        <FreeShippingBar total={total} />

        <dl className="space-y-3">
          <div className={row}>
            <dt>Subtotal</dt>
            <dd className="text-navy font-medium">{formatPrice(total)}</dd>
          </div>
          <div className={row}>
            <dt>Shipping</dt>
            <dd
              className={`font-medium ${isShippingFree ? "text-primary-600" : "text-navy"}`}
            >
              {isShippingFree ? "FREE" : "Not included"}
            </dd>
          </div>
          <div
            className={`text-navy border-t border-dashed border-gray-200 pt-3 ${row}`}
          >
            <dt className="font-semibold">Total</dt>
            <dd className="text-2xl font-bold">{formatPrice(total)}</dd>
          </div>
        </dl>

        <Link
          href={ROUTES.checkout}
          className={`w-full ${buttonStyles()} shadow-primary-600/20 h-14 shadow-lg`}
        >
          <IconLockFilled size={18} />
          Proceed to Checkout
        </Link>
        <Link
          href={ROUTES.shop}
          className="text-primary-600 hover:text-primary-700 flex items-center justify-center gap-2 text-sm font-medium"
        >
          <IconArrowLeft size={16} />
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}
