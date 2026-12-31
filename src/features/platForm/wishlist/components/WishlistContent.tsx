import { IconHeartFilled } from "@tabler/icons-react";
import Link from "next/link";
import {
  RemovableCard,
  RemovableGrid,
} from "@/shared/components/motion/Removable";
import ProductCard from "@/shared/components/ui/ProductCard";
import ProductCardSkeleton from "@/shared/components/ui/ProductCardSkeleton";
import { SkeletonText } from "@/shared/components/ui/Skeleton";
import type { Product } from "@/shared/types/product";
import { ROUTES } from "@/shared/utils/routes";

const SKELETON_COUNT = 10;
const grid =
  "grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-5 *:nth-[-n+2]:enter-up-3 md:*:nth-[-n+3]:enter-up-3 lg:*:nth-[-n+5]:enter-up-3";
// The grid makes the card as tall as the others in its row.
const cell = "grid min-w-0 grid-cols-1";

type Props = {
  /** Undefined while loading. Then its places are gray. */
  products?: Product[];
};

export default function WishlistContent({ products }: Props) {
  return (
    <main className="bg-page animate-enter min-h-screen">
      <div className="border-b border-gray-100 bg-white">
        <div className="container py-8">
          <nav aria-label="Breadcrumb" className="text-muted text-sm">
            <ol className="flex gap-2">
              <li>
                <Link href={ROUTES.home} className="hover:text-primary-600">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-navy font-medium">
                Wishlist
              </li>
            </ol>
          </nav>

          <div className="mt-4 flex items-center gap-4">
            <span className="flex size-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <IconHeartFilled size={24} />
            </span>
            <div>
              <h1 className="text-navy text-2xl font-bold">My Wishlist</h1>
              <div role="status" className="text-muted text-sm">
                {products ? (
                  `${products.length} ${products.length === 1 ? "item" : "items"} saved`
                ) : (
                  <>
                    <span className="sr-only">Loading your wishlist</span>
                    <SkeletonText className="w-24" />
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The heart of a card removes it from here, like on every page. */}
      <div className="container py-8">
        {products ? (
          <RemovableGrid className={grid}>
            {products.map((product) => (
              <RemovableCard key={product._id} className={cell}>
                <ProductCard product={product} />
              </RemovableCard>
            ))}
          </RemovableGrid>
        ) : (
          <ul className={grid}>
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <li key={index} className={cell}>
                <ProductCardSkeleton />
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
