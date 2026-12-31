import { IconArrowLeft, IconLockFilled } from "@tabler/icons-react";
import Link from "next/link";
import { PressLink } from "@/shared/components/motion/Press";
import { buttonStyles } from "@/shared/components/ui/Button";
import OrderTotals from "@/shared/components/ui/OrderTotals";
import Skeleton from "@/shared/components/ui/Skeleton";
import SummaryCard from "@/shared/components/ui/SummaryCard";
import type { CartResponse } from "@/shared/types/cart";
import { ROUTES } from "@/shared/utils/routes";
import FreeShippingBar from "./FreeShippingBar";

type Props = {
  /** Undefined while loading. */
  cart?: CartResponse;
};

export default function OrderSummary({ cart }: Props) {
  const total = cart?.data.totalCartPrice;

  return (
    <SummaryCard cart={cart}>
      {total === undefined ? (
        <Skeleton className="h-18 rounded-xl" />
      ) : (
        <FreeShippingBar total={total} />
      )}
      <OrderTotals total={total} />

      <PressLink
        href={ROUTES.checkout}
        className={`w-full ${buttonStyles()} shadow-primary-600/20 h-14 shadow-lg`}
      >
        <IconLockFilled size={18} />
        Proceed to Checkout
      </PressLink>
      <Link
        href={ROUTES.shop}
        className="text-primary-600 hover:text-primary-700 flex items-center justify-center gap-2 text-sm font-medium"
      >
        <IconArrowLeft size={16} />
        Continue Shopping
      </Link>
    </SummaryCard>
  );
}
