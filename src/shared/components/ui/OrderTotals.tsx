import { formatPrice } from "@/shared/utils/price";
import { STORE } from "@/shared/utils/storeInfo";
import { SkeletonText } from "./Skeleton";

const row = "flex items-baseline justify-between gap-4";

type Props = {
  /**
   * From the API. It never contains a shipping fee. Undefined while loading:
   * then the prices are gray.
   */
  total?: number;
};

export default function OrderTotals({ total }: Props) {
  const isShippingFree = total !== undefined && total >= STORE.freeShippingFrom;
  const price =
    total === undefined ? (
      <SkeletonText className="w-24" />
    ) : (
      formatPrice(total)
    );

  return (
    <dl className="space-y-3">
      <div className={row}>
        <dt>Subtotal</dt>
        <dd className="text-navy font-medium">{price}</dd>
      </div>
      <div className={row}>
        <dt>Shipping</dt>
        <dd
          className={`font-medium ${isShippingFree ? "text-primary-600" : "text-navy"}`}
        >
          {total === undefined ? (
            <SkeletonText className="w-24" />
          ) : isShippingFree ? (
            "FREE"
          ) : (
            "Not included"
          )}
        </dd>
      </div>
      <div
        className={`text-navy border-t border-dashed border-gray-200 pt-3 ${row}`}
      >
        <dt className="font-semibold">Total</dt>
        <dd className="text-2xl font-bold">{price}</dd>
      </div>
    </dl>
  );
}
