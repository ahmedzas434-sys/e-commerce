import { productCard } from "./ProductCard";
import Skeleton, { SkeletonText } from "./Skeleton";

type Props = { view?: "grid" | "list" };

/** The boxes come from ProductCard, so both always have the same size. */
export default function ProductCardSkeleton({ view = "grid" }: Props) {
  const layout = productCard[view];

  return (
    <div className={layout.card}>
      <Skeleton className={layout.picture} />
      <div className={layout.details}>
        <SkeletonText className="w-20 text-xs" />
        <div className="mt-1">
          <SkeletonText />
          {/* Most names have two lines in the narrow cards of the grid. */}
          {view === "grid" && <SkeletonText className="w-2/3" />}
        </div>
        <div className={productCard.rating}>
          <Skeleton className="h-5 w-25" />
          <SkeletonText className="w-12 text-xs" />
        </div>
        <div className={productCard.priceRow}>
          <div className="text-lg">
            <SkeletonText className="w-18" />
            {/* On a phone most prices have two lines. */}
            <SkeletonText className="w-10 sm:hidden" />
          </div>
          <Skeleton className={productCard.addButton} />
        </div>
      </div>
    </div>
  );
}
