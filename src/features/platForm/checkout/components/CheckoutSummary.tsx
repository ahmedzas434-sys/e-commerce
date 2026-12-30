import { IconCreditCard, IconLockFilled } from "@tabler/icons-react";
import Image from "next/image";
import Button from "@/shared/components/ui/Button";
import OrderTotals from "@/shared/components/ui/OrderTotals";
import SummaryCard from "@/shared/components/ui/SummaryCard";
import type { CartResponse } from "@/shared/types/cart";
import { formatPrice } from "@/shared/utils/price";
import type { PaymentMethod } from "../schema/checkoutSchema";

const texts = {
  cash: { button: "Place Order", pending: "Placing your order..." },
  card: { button: "Pay with Card", pending: "Opening payment page..." },
};

type Props = {
  cart: CartResponse;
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
  const { products, totalCartPrice } = cart.data;

  return (
    <SummaryCard cart={cart}>
      <ul className="max-h-72 space-y-4 overflow-y-auto">
        {products.map(({ _id, count, price, product }) => (
          <li key={_id} className="flex items-center gap-3">
            <Image
              src={product.imageCover}
              alt=""
              width={56}
              height={56}
              className="size-14 shrink-0 rounded-lg border border-gray-100 object-contain p-1"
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
      <OrderTotals total={totalCartPrice} />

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
