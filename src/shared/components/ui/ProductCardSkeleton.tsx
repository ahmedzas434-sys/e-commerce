import Skeleton from "./Skeleton";

/** Same size as ProductCard, so the page does not jump when products arrive. */
export default function ProductCardSkeleton() {
  return (
    <div className="border-line rounded-lg border">
      <Skeleton className="h-60" />
      <div className="space-y-3 p-4">
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-5" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-10" />
      </div>
    </div>
  );
}
