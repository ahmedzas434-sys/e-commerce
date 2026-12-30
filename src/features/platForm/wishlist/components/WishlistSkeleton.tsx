import ProductCardSkeleton from "@/shared/components/ui/ProductCardSkeleton";
import Skeleton from "@/shared/components/ui/Skeleton";

const CARD_COUNT = 5;

/** Same layout as WishlistContent, so the page does not jump. */
export default function WishlistSkeleton() {
  return (
    <main className="bg-page min-h-screen">
      <p role="status" className="sr-only">
        Loading your wishlist...
      </p>
      <div className="border-b border-gray-100 bg-white">
        <div className="container py-8">
          <Skeleton className="h-5 w-32" />
          <div className="mt-4 flex items-center gap-4">
            <Skeleton className="size-12" />
            <Skeleton className="h-13 w-40" />
          </div>
        </div>
      </div>
      <div className="container grid grid-cols-2 gap-3 py-8 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: CARD_COUNT }, (_, index) => (
          <ProductCardSkeleton key={index} />
        ))}
      </div>
    </main>
  );
}
