"use client";

import ErrorState from "@/shared/components/ui/ErrorState";
import { useWishlist } from "@/shared/hooks/useWishlist";
import { useAppSelector } from "@/shared/store/hooks";
import EmptyWishlist from "../components/EmptyWishlist";
import WishlistContent from "../components/WishlistContent";
import WishlistSkeleton from "../components/WishlistSkeleton";

export default function WishlistScreen() {
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);
  const wishlist = useWishlist();

  // useWishlist does not run for visitors, so this comes before its states.
  if (!isSignedIn) return <EmptyWishlist isSignedIn={false} />;

  if (wishlist.data) {
    return wishlist.data.data.length > 0 ? (
      <WishlistContent products={wishlist.data.data} />
    ) : (
      <EmptyWishlist isSignedIn />
    );
  }

  if (wishlist.isError) {
    return (
      <main className="container">
        <h1 className="sr-only">My Wishlist</h1>
        <ErrorState
          message={wishlist.error.message}
          onRetry={() => wishlist.refetch()}
          isRetrying={wishlist.isFetching}
        />
      </main>
    );
  }

  return <WishlistSkeleton />;
}
