import Skeleton from "@/shared/components/ui/Skeleton";

export default function ProductSkeleton() {
  return (
    <div role="status" className="container grid gap-8 py-10 lg:grid-cols-2">
      <span className="sr-only">Loading product</span>
      <div>
        <Skeleton className="h-96 rounded-xl" />
        <div className="mt-4 flex gap-2">
          {[1, 2, 3, 4].map((thumbnail) => (
            <Skeleton key={thumbnail} className="size-16 sm:size-20" />
          ))}
        </div>
      </div>
      <div className="border-line self-start rounded-xl border p-6 shadow-sm">
        <div className="flex gap-2">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
        <Skeleton className="mt-4 h-8 w-3/4" />
        <Skeleton className="mt-4 h-4 w-1/3" />
        <Skeleton className="mt-6 h-10 w-1/3" />
        <Skeleton className="mt-6 h-24" />
        <div className="mt-6 grid grid-cols-2 gap-4">
          <Skeleton className="h-14 rounded-xl" />
          <Skeleton className="h-14 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
