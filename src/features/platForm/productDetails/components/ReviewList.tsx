import { IconMessage } from "@tabler/icons-react";
import { useState } from "react";
import Button from "@/shared/components/ui/Button";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";
import StarRating from "@/shared/components/ui/StarRating";
import type { Product } from "@/shared/types/product";
import { useReviews } from "../hooks/useReviews";

const REVIEWS_PER_STEP = 10;
const list = "divide-line divide-y";
const row = "py-4 first:pt-0";
const firstLine = "flex flex-wrap items-center gap-x-3 gap-y-1";

type Props = { product: Product };

export default function ReviewList({ product }: Props) {
  const reviews = useReviews(product._id);
  const [visibleCount, setVisibleCount] = useState(REVIEWS_PER_STEP);

  if (reviews.isPending) {
    return (
      <div role="status">
        <span className="sr-only">Loading reviews</span>
        <ul className={list}>
          {[1, 2, 3].map((review) => (
            <li key={review} className={row}>
              <div className={firstLine}>
                <SkeletonText className="w-20" />
                <Skeleton className="h-4 w-20" />
                <SkeletonText className="w-20 text-xs" />
              </div>
              <SkeletonText className="mt-1 w-2/3" />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (reviews.isError) {
    return (
      <ErrorState
        message={reviews.error.message}
        onRetry={() => reviews.refetch()}
        isRetrying={reviews.isFetching}
      />
    );
  }

  if (reviews.data.length === 0) {
    return (
      <EmptyState
        icon={<IconMessage size={36} />}
        title="No written reviews yet"
        text={
          product.ratingsQuantity > 0
            ? "Customers rated this product, but nobody wrote about it."
            : "Nobody has reviewed this product yet."
        }
      />
    );
  }

  return (
    <>
      <ul className={list}>
        {reviews.data
          .slice(0, visibleCount)
          .map(({ _id, user, rating, review, createdAt }) => (
            <li key={_id} className={row}>
              <div className={firstLine}>
                <p className="text-navy font-semibold">{user.name}</p>
                <StarRating rating={rating} size={16} />
                <time dateTime={createdAt} className="text-muted text-xs">
                  {new Date(createdAt).toLocaleDateString("en-GB", {
                    dateStyle: "medium",
                  })}
                </time>
              </div>
              <p className="mt-1 wrap-break-word">{review}</p>
            </li>
          ))}
      </ul>
      {reviews.data.length > visibleCount && (
        <Button
          variant="outline"
          onClick={() => setVisibleCount(visibleCount + REVIEWS_PER_STEP)}
          className="mt-4"
        >
          Show more reviews
        </Button>
      )}
    </>
  );
}
