import Skeleton from "@/shared/components/ui/Skeleton";

/** Same size as AddressCard, so the page does not jump. */
export default function AddressCardSkeleton() {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5">
      <Skeleton className="size-11 shrink-0" />
      <div className="grow">
        <Skeleton className="h-6 w-24" />
        <Skeleton className="mt-1 h-5" />
        <Skeleton className="mt-3 h-5 w-40" />
      </div>
      <Skeleton className="h-9 w-20 shrink-0" />
    </div>
  );
}
