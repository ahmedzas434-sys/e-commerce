"use client";

import { FadeToEmpty } from "@/shared/components/motion/Removable";
import ErrorState from "@/shared/components/ui/ErrorState";
import { useWishlist } from "@/shared/hooks/useWishlist";
import { useAppSelector } from "@/shared/store/hooks";
import EmptyWishlist from "../components/EmptyWishlist";
import WishlistContent from "../components/WishlistContent";

export default function WishlistScreen() {
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);
  const wishlist = useWishlist();

  // useWishlist does not run for visitors, so this comes before its states.
  if (!isSignedIn) return <EmptyWishlist isSignedIn={false} />;

  if (wishlist.isError && !wishlist.data) {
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

  return (
    <FadeToEmpty
      isEmpty={wishlist.data?.data.length === 0}
      isLoading={wishlist.isPending}
      empty={<EmptyWishlist isSignedIn />}
    >
      {/* Without products it shows gray blocks. */}
      <WishlistContent products={wishlist.data?.data} />
    </FadeToEmpty>
  );
}
