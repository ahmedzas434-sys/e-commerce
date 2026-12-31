import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";
import { cartRow } from "./CartRow";

/** The boxes come from CartRow, so both always have the same size. */
export default function CartRowSkeleton() {
  return (
    <div className={cartRow.card}>
      <Skeleton className={cartRow.picture} />
      <div className={cartRow.details}>
        <SkeletonText className={`w-3/4 ${cartRow.title}`} />
        <Skeleton className={`h-6 w-28 align-top ${cartRow.category}`} />
        <div className={cartRow.price}>
          <SkeletonText className="w-32 text-lg" />
        </div>
        <div className={cartRow.bottom}>
          <Skeleton className="h-11.5 w-32.5 rounded-xl" />
          <div className={cartRow.total}>
            <div>
              <SkeletonText className="w-10 text-xs" />
              <SkeletonText className="w-19 text-xl" />
            </div>
            <Skeleton className={cartRow.removeButton} />
          </div>
        </div>
      </div>
    </div>
  );
}
