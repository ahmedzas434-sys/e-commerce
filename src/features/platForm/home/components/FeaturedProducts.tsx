"use client";

import { IconShoppingBag } from "@tabler/icons-react";
import { PressLink } from "@/shared/components/motion/Press";
import Reveal from "@/shared/components/motion/Reveal";
import { RevealItem, RevealList } from "@/shared/components/motion/RevealList";
import { buttonStyles } from "@/shared/components/ui/Button";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import ProductCard from "@/shared/components/ui/ProductCard";
import ProductCardSkeleton from "@/shared/components/ui/ProductCardSkeleton";
import SectionHeading from "@/shared/components/ui/SectionHeading";
import { useProducts } from "@/shared/hooks/useProducts";
import { ROUTES } from "@/shared/utils/routes";

const PRODUCT_COUNT = 20;
const grid = "grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-5";

export default function FeaturedProducts() {
  const products = useProducts();

  return (
    <section className="container py-18">
      <Reveal className="mb-8">
        <SectionHeading title="Featured Products" />
      </Reveal>

      {products.isPending && (
        <div role="status" className={grid}>
          <span className="sr-only">Loading products</span>
          {Array.from({ length: PRODUCT_COUNT }, (_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      )}

      {products.isError && (
        <ErrorState
          message={products.error.message}
          onRetry={() => products.refetch()}
          isRetrying={products.isFetching}
        />
      )}

      {products.data?.length === 0 && (
        <EmptyState
          icon={<IconShoppingBag size={36} />}
          title="No products yet"
          text="Please come back later."
        />
      )}

      {products.data && products.data.length > 0 && (
        <RevealList className={grid}>
          {products.data.slice(0, PRODUCT_COUNT).map((product, index) => (
            // The grid makes the card as tall as the others in its row.
            <RevealItem
              key={product._id}
              index={index}
              className="grid min-w-0 grid-cols-1"
            >
              <ProductCard product={product} />
            </RevealItem>
          ))}
        </RevealList>
      )}

      {/* Also while loading, so nothing below it moves. */}
      {!products.isError && products.data?.length !== 0 && (
        <div className="mt-10 text-center">
          <PressLink href={ROUTES.shop} className={buttonStyles()}>
            View all products
          </PressLink>
        </div>
      )}
    </section>
  );
}
