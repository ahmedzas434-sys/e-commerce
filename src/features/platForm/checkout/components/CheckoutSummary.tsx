import { IconCreditCard, IconLockFilled } from "@tabler/icons-react";
import Image from "next/image";
import Button from "@/shared/components/ui/Button";
import OrderTotals from "@/shared/components/ui/OrderTotals";
import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";
import SummaryCard from "@/shared/components/ui/SummaryCard";
import type { CartResponse } from "@/shared/types/cart";
import { formatPrice } from "@/shared/utils/price";
import type { PaymentMethod } from "../schema/checkoutSchema";

const texts = {
  cash: { button: "Place Order", pending: "Placing your order..." },
  card: { button: "Pay with Card", pending: "Opening payment page..." },
};

const list = "max-h-72 space-y-4 overflow-y-auto";
const row = "flex items-center gap-3";
const picture = "size-14 shrink-0 rounded-lg";

/** One gray product. It has the same boxes as a real one. */
function SummaryRowSkeleton() {
  return (
    <li className={row}>
      <Skeleton className={picture} />
      <div className="min-w-0 grow">
        <SkeletonText className="w-3/4 text-sm" />
        <SkeletonText className="w-20 text-xs" />
      </div>
      <SkeletonText className="w-16 text-sm" />
    </li>
  );
}

type Props = {
  /** Undefined while loading. Then its places are gray. */
  cart?: CartResponse;
  payment: PaymentMethod;
  isDisabled: boolean;
  isPlacing: boolean;
  error?: string;
};

export default function CheckoutSummary({
  cart,
  payment,
  isDisabled,
  isPlacing,
  error,
}: Props) {
  return (
    <SummaryCard cart={cart}>
      <ul className={list}>
        {!cart && (
          <>
            <SummaryRowSkeleton />
            <SummaryRowSkeleton />
          </>
        )}
        {cart?.data.products.map(({ _id, count, price, product }) => (
          <li key={_id} className={row}>
            <Image
              src={product.imageCover}
              alt=""
              width={56}
              height={56}
              className={`border border-gray-100 object-contain p-1 ${picture}`}
            />
            <div className="min-w-0 grow">
              <p className="text-navy line-clamp-2 text-sm font-medium">
                {product.title}
              </p>
              <p className="text-muted text-xs">
                {count} × {formatPrice(price)}
              </p>
            </div>
            <p className="text-navy shrink-0 text-sm font-semibold">
              {formatPrice(price * count)}
            </p>
          </li>
        ))}
      </ul>
      <OrderTotals total={cart?.data.totalCartPrice} />

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}
      <Button
        type="submit"
        disabled={isDisabled || isPlacing}
        aria-busy={isPlacing}
        className="shadow-primary-600/20 h-14 w-full shadow-lg"
      >
        {payment === "card" ? (
          <IconCreditCard size={20} />
        ) : (
          <IconLockFilled size={18} />
        )}
        {isPlacing ? texts[payment].pending : texts[payment].button}
      </Button>
    </SummaryCard>
  );
}
