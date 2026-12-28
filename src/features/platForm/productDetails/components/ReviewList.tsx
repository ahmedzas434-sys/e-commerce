import { IconMessage } from "@tabler/icons-react";
import { useState } from "react";
import Button from "@/shared/components/ui/Button";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import Skeleton from "@/shared/components/ui/Skeleton";
import StarRating from "@/shared/components/ui/StarRating";
import type { Product } from "@/shared/types/product";
import { useReviews } from "../hooks/useReviews";

const REVIEWS_PER_STEP = 10;

type Props = { product: Product };

export default function ReviewList({ product }: Props) {
  const reviews = useReviews(product._id);
  const [visibleCount, setVisibleCount] = useState(REVIEWS_PER_STEP);

  if (reviews.isPending) {
    return (
      <div role="status" className="space-y-4">
        <span className="sr-only">Loading reviews</span>
        {[1, 2, 3].map((review) => (
          <Skeleton key={review} className="h-24" />
        ))}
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
      <ul className="divide-line divide-y">
        {reviews.data
          .slice(0, visibleCount)
          .map(({ _id, user, rating, review, createdAt }) => (
            <li key={_id} className="py-4 first:pt-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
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
