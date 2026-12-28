import {
  IconStar,
  IconStarFilled,
  IconStarHalfFilled,
} from "@tabler/icons-react";

type Props = { rating: number; size?: number };

/** A star is half filled from .5 up: 3.9 shows three and a half stars. */
export default function StarRating({ rating, size = 20 }: Props) {
  return (
    <span
      role="img"
      aria-label={`Rated ${rating} out of 5`}
      className="text-star inline-flex shrink-0"
    >
      {[1, 2, 3, 4, 5].map((star) => {
        if (rating >= star) return <IconStarFilled key={star} size={size} />;

        return (
          <span key={star} className="relative">
            <IconStar size={size} />
            {rating >= star - 0.5 && (
              <IconStarHalfFilled size={size} className="absolute inset-0" />
            )}
          </span>
        );
      })}
    </span>
  );
}
