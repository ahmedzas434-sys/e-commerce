import { useIsMutating } from "@tanstack/react-query";
import { IconShoppingCartFilled } from "@tabler/icons-react";
import Link from "next/link";
import { SkeletonText } from "@/shared/components/ui/Skeleton";
import type { CartResponse } from "@/shared/types/cart";
import { getCartCount } from "@/shared/utils/getCartCount";
import { queryKeys } from "@/shared/utils/queryKeys";
import { ROUTES } from "@/shared/utils/routes";
import CartRow from "./CartRow";
import CartRowSkeleton from "./CartRowSkeleton";
import ClearCartButton from "./ClearCartButton";
import OrderSummary from "./OrderSummary";

const SKELETON_COUNT = 3;

type Props = {
  /** Undefined while loading. Then its places are gray. */
  cart?: CartResponse;
};

export default function CartContent({ cart }: Props) {
  // True while any change of the cart is being saved.
  const isSaving = useIsMutating({ mutationKey: queryKeys.cart }) > 0;
  const count = cart && getCartCount(cart);

  return (
    <main className="bg-soft py-8">
      <div className="container">
        <nav aria-label="Breadcrumb" className="text-muted text-sm">
          <ol className="flex gap-2">
            <li>
              <Link href={ROUTES.home} className="hover:text-primary-600">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-navy font-medium">
              Shopping Cart
            </li>
          </ol>
        </nav>

        <h1 className="text-navy mt-4 flex items-center gap-3 text-2xl font-bold sm:text-3xl">
          <span className="bg-primary-600 flex size-12 items-center justify-center rounded-xl text-white">
            <IconShoppingCartFilled size={26} />
          </span>
          Shopping Cart
        </h1>
        <div role="status" className="text-muted mt-2">
          {count === undefined ? (
            <>
              <span className="sr-only">Loading your cart</span>
              <SkeletonText className="w-52" />
            </>
          ) : (
            <>
              You have{" "}
              <strong className="text-primary-600 font-semibold">
                {count} {count === 1 ? "item" : "items"}
              </strong>{" "}
              in your cart
            </>
          )}
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            <ul className="space-y-4">
              {cart
                ? cart.data.products.map((item) => (
                    <CartRow key={item._id} item={item} isSaving={isSaving} />
                  ))
                : Array.from({ length: SKELETON_COUNT }, (_, index) => (
                    <CartRowSkeleton key={index} />
                  ))}
            </ul>
            <div className="border-line mt-6 flex justify-end border-t pt-6">
              <ClearCartButton isDisabled={isSaving || !cart} />
            </div>
          </div>
          <OrderSummary cart={cart} />
        </div>
      </div>
    </main>
  );
}
