import Skeleton from "@/shared/components/ui/Skeleton";

/** Same layout as CheckoutForm, so the page does not jump. */
export default function CheckoutSkeleton() {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-3">
      <p role="status" className="sr-only">
        Loading checkout...
      </p>
      <div className="space-y-8 lg:col-span-2">
        {["Shipping", "Payment"].map((card) => (
          <div
            key={card}
            className="space-y-3 rounded-2xl border border-gray-100 bg-white p-4 sm:p-6"
          >
            <Skeleton className="mb-5 h-10 w-48" />
            <Skeleton className="h-19" />
            <Skeleton className="h-19" />
          </div>
        ))}
      </div>
      <Skeleton className="h-110" />
    </div>
  );
}
