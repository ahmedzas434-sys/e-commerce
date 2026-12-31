import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";
import { addressCard, addressIcon } from "./AddressCard";

/** The boxes come from AddressCard, so both always have the same size. */
export default function AddressCardSkeleton() {
  return (
    <div className={addressCard.card}>
      {addressIcon}
      <div className={addressCard.details}>
        <SkeletonText className={`w-20 ${addressCard.name}`} />
        <div className={addressCard.street}>
          <SkeletonText className="w-3/4" />
          {/* On a phone most addresses have two lines. */}
          <SkeletonText className="w-1/2 sm:hidden" />
        </div>
        <div className={addressCard.contact}>
          <SkeletonText className="w-26" />
          <SkeletonText className="w-16" />
        </div>
      </div>
      <div className={addressCard.buttons}>
        <Skeleton className={addressCard.button} />
        <Skeleton className={addressCard.button} />
      </div>
    </div>
  );
}
