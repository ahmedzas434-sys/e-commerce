"use client";

import {
  IconEye,
  IconHeart,
  IconHeartFilled,
  IconPlus,
  IconRefresh,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { HoverCard, HoverPicture } from "@/shared/components/motion/HoverCard";
import Pop from "@/shared/components/motion/Pop";
import { PressButton, PressLink } from "@/shared/components/motion/Press";
import { useAddToCart } from "@/shared/hooks/useAddToCart";
import { useToggleWishlist } from "@/shared/hooks/useToggleWishlist";
import type { Product } from "@/shared/types/product";
import { formatPrice, getPrice } from "@/shared/utils/price";
import { ROUTES } from "@/shared/utils/routes";
import StarRating from "./StarRating";

const roundButton =
  "flex size-8 items-center justify-center rounded-full bg-white text-body shadow-md transition-colors hover:text-primary-600";

/** The boxes of the card. ProductCardSkeleton uses them too. */
export const productCard = {
  grid: {
    card: "border-line rounded-lg border bg-white",
    picture: "h-60 rounded-t-lg",
    details: "p-4",
  },
  list: {
    card: "border-line flex rounded-lg border bg-white",
    picture: "min-h-48 w-32 shrink-0 rounded-l-lg sm:w-56",
    // The padding on the right is for the round buttons.
    details: "flex min-w-0 grow flex-col justify-center p-4 pr-14 sm:pr-16",
  },
  rating: "mt-2 flex flex-wrap items-center gap-x-2",
  priceRow: "mt-2 flex items-center justify-between gap-2",
  addButton: "size-10 shrink-0 rounded-full",
};

type Props = {
  product: Product;
  /** "list" puts the image on the left and the details on the right. */
  view?: "grid" | "list";
  /** Loads the picture at once, for cards that are on the screen first. */
  isPictureUrgent?: boolean;
};

export default function ProductCard({
  product,
  view = "grid",
  isPictureUrgent = false,
}: Props) {
  const layout = productCard[view];
  const { title, category, imageCover, ratingsAverage, ratingsQuantity } =
    product;
  const { current, old, percentOff } = getPrice(product);
  const productUrl = ROUTES.product(product._id);
  const { addToCart, isAdding } = useAddToCart(product._id);
  const { isSaved, isLoaded, toggle } = useToggleWishlist(product);

  return (
    <HoverCard
      as="article"
      className={`transition-shadow hover:shadow-md ${layout.card}`}
    >
      {/* The title below is the same link, so keyboards skip this one. */}
      <Link
        href={productUrl}
        tabIndex={-1}
        aria-hidden
        className={`relative block overflow-hidden ${layout.picture}`}
      >
        <HoverPicture className="absolute inset-0 block">
          <Image
            src={imageCover}
            alt=""
            fill
            loading={isPictureUrgent ? "eager" : "lazy"}
            sizes="(min-width: 1280px) 240px, (min-width: 768px) 33vw, 50vw"
            className="object-contain"
          />
        </HoverPicture>
      </Link>

      {/* Below 0.5% it rounds to 0, and "-0%" says nothing. */}
      {percentOff > 0 && (
        <span className="bg-sale absolute top-3 left-3 rounded px-2 py-1 text-xs font-medium text-white">
          -{percentOff}%
        </span>
      )}

      <div className="absolute top-3 right-3 flex flex-col gap-2">
        <PressButton
          type="button"
          aria-label={
            isSaved
              ? `Remove ${title} from wishlist`
              : `Add ${title} to wishlist`
          }
          onClick={toggle}
          className={roundButton}
        >
          <Pop value={isLoaded ? isSaved : undefined}>
            {isSaved ? (
              <IconHeartFilled size={20} className="text-red-500" />
            ) : (
              <IconHeart size={20} />
            )}
          </Pop>
        </PressButton>
        <PressButton
          type="button"
          aria-label={`Compare ${title}`}
          onClick={() => toast.info("Compare: coming soon")}
          className={roundButton}
        >
          <IconRefresh size={20} />
        </PressButton>
        <PressLink
          href={productUrl}
          aria-label={`View ${title}`}
          className={roundButton}
        >
          <IconEye size={20} />
        </PressLink>
      </div>

      <div className={layout.details}>
        <p className="text-muted text-xs">{category.name}</p>
        <h3 className="text-body mt-1 font-medium">
          <Link
            href={productUrl}
            className="hover:text-primary-600 line-clamp-2"
          >
            {title}
          </Link>
        </h3>

        <div className={productCard.rating}>
          <StarRating rating={ratingsAverage} />
          <span className="text-muted text-xs">
            {ratingsAverage} ({ratingsQuantity})
          </span>
        </div>

        <div className={productCard.priceRow}>
          <p className="flex flex-wrap items-baseline gap-x-2">
            <span
              className={`text-lg font-bold ${old === null ? "text-navy" : "text-primary-600"}`}
            >
              {formatPrice(current)}
            </span>
            {old !== null && (
              <del className="text-muted text-sm">{formatPrice(old)}</del>
            )}
          </p>
          <PressButton
            type="button"
            aria-label={`Add ${title} to cart`}
            disabled={isAdding || product.quantity < 1}
            aria-busy={isAdding}
            onClick={() => addToCart()}
            className={`bg-primary-600 hover:bg-primary-700 flex items-center justify-center text-white transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${productCard.addButton} ${isAdding ? "motion-safe:animate-pulse" : ""}`}
          >
            <IconPlus size={20} />
          </PressButton>
        </div>
      </div>
    </HoverCard>
  );
}
