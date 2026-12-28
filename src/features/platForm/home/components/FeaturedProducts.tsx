"use client";

import { IconShoppingBag } from "@tabler/icons-react";
import Link from "next/link";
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
      <div className="mb-8">
        <SectionHeading title="Featured Products" />
      </div>

      {products.isPending && (
        <div className={grid}>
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
        <>
          <div className={grid}>
            {products.data.slice(0, PRODUCT_COUNT).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href={ROUTES.shop} className={buttonStyles()}>
              View all products
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
