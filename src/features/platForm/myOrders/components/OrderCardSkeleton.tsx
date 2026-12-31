import { IconChevronDown } from "@tabler/icons-react";
import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";
import { orderCard } from "./OrderCard";

/** The boxes come from OrderCard, so both always have the same size. */
export default function OrderCardSkeleton() {
  return (
    <div className={orderCard.card}>
      <div className={orderCard.content}>
        <div className={orderCard.top}>
          <div>
            <SkeletonText className="w-32 text-lg" />
            <SkeletonText className="w-40 text-sm" />
          </div>
          <IconChevronDown
            size={24}
            aria-hidden
            className="text-muted shrink-0"
          />
        </div>

        <div className={orderCard.badges}>
          <SkeletonText className="mr-2 w-36" />
          <Skeleton className="h-6 w-18 rounded-full" />
          <Skeleton className="h-6 w-22 rounded-full" />
        </div>

        <div className={orderCard.bottom}>
          <div className={orderCard.images}>
            <Skeleton className="size-14" />
            <Skeleton className="size-14" />
          </div>
          <div>
            <SkeletonText className="ml-auto w-12 text-sm" />
            <SkeletonText className="w-24 text-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
