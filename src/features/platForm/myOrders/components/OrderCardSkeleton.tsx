import Skeleton from "@/shared/components/ui/Skeleton";

/** Same size as a closed OrderCard, so the page does not jump. */
export default function OrderCardSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-6">
      <Skeleton className="h-7 w-36" />
      <Skeleton className="mt-1 h-4 w-44" />
      <Skeleton className="mt-4 h-6 w-64 max-w-full" />
      <div className="mt-4 flex items-end justify-between">
        <Skeleton className="size-14" />
        <Skeleton className="h-12 w-24" />
      </div>
    </div>
  );
}
