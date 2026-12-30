"use client";

import { IconReceiptFilled } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ErrorState from "@/shared/components/ui/ErrorState";
import PageBanner from "@/shared/components/ui/PageBanner";
import { useCart } from "@/shared/hooks/useCart";
import { ROUTES } from "@/shared/utils/routes";
import CheckoutForm from "../components/CheckoutForm";
import CheckoutSkeleton from "../components/CheckoutSkeleton";
import { usePlaceOrder } from "../hooks/usePlaceOrder";

/** proxy.ts sends visitors to Login before they can open this page. */
export default function CheckoutScreen() {
  const router = useRouter();
  const cart = useCart();
  const order = usePlaceOrder();

  const hasItems = Boolean(cart.data?.data.products.length);
  // After an order the cart is empty too, but then My Orders opens.
  const mustLeave =
    Boolean(cart.data) && !hasItems && !order.isPlacing && !order.isPlaced;

  useEffect(() => {
    if (mustLeave) router.replace(ROUTES.cart);
  }, [mustLeave, router]);

  return (
    <main className="bg-page">
      <PageBanner
        title="Checkout"
        subtitle="Complete your order"
        icon={<IconReceiptFilled size={36} />}
        parents={[{ label: "Shopping Cart", href: ROUTES.cart }]}
      />

      <div className="container py-8">
        {cart.isError && !cart.data ? (
          <ErrorState
            message={cart.error.message}
            onRetry={() => cart.refetch()}
            isRetrying={cart.isFetching}
          />
        ) : cart.data && hasItems && !order.isPlaced ? (
          <CheckoutForm cart={cart.data} order={order} />
        ) : (
          <CheckoutSkeleton />
        )}
      </div>
    </main>
  );
}
