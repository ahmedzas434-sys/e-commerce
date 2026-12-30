import Skeleton from "@/shared/components/ui/Skeleton";

const ROW_COUNT = 3;

/** Same layout as CartContent, so the page does not jump. */
export default function CartSkeleton() {
  return (
    <main className="bg-soft py-8">
      <div className="container">
        <p role="status" className="sr-only">
          Loading your cart...
        </p>
        <Skeleton className="h-5 w-40" />
        <Skeleton className="mt-4 h-12 w-64" />
        <Skeleton className="mt-2 h-6 w-48" />
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {Array.from({ length: ROW_COUNT }, (_, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 sm:gap-6 sm:p-5"
              >
                <Skeleton className="size-24 shrink-0 sm:size-32" />
                <div className="grow space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-6 w-28" />
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-11" />
                </div>
              </div>
            ))}
          </div>
          <Skeleton className="h-100" />
        </div>
      </div>
    </main>
  );
}
