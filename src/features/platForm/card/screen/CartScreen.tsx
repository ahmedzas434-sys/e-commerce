"use client";

import ErrorState from "@/shared/components/ui/ErrorState";
import { useCart } from "@/shared/hooks/useCart";
import { useAppSelector } from "@/shared/store/hooks";
import CartContent from "../components/CartContent";
import CartSkeleton from "../components/CartSkeleton";
import EmptyCart from "../components/EmptyCart";

export default function CartScreen() {
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);
  const cart = useCart();

  // useCart does not run for visitors, so this comes before its states.
  if (!isSignedIn) return <EmptyCart isSignedIn={false} />;

  if (cart.data) {
    return cart.data.data.products.length > 0 ? (
      <CartContent cart={cart.data} />
    ) : (
      <EmptyCart isSignedIn />
    );
  }

  if (cart.isError) {
    return (
      <main className="container">
        <h1 className="sr-only">Shopping Cart</h1>
        <ErrorState
          message={cart.error.message}
          onRetry={() => cart.refetch()}
          isRetrying={cart.isFetching}
        />
      </main>
    );
  }

  return <CartSkeleton />;
}
