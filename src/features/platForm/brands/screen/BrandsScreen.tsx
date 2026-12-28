"use client";

import { IconTag, IconTagsFilled } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import HoverHint from "@/shared/components/ui/HoverHint";
import PageBanner from "@/shared/components/ui/PageBanner";
import Skeleton from "@/shared/components/ui/Skeleton";
import { useBrands } from "@/shared/hooks/useBrands";
import { ROUTES } from "@/shared/utils/routes";

const SKELETON_COUNT = 12;
const grid = "grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-6";

export default function BrandsScreen() {
  // The hook loads every page of the API, so no brand is missing.
  const brands = useBrands();

  return (
    <main className="bg-page">
      <PageBanner
        title="Top Brands"
        subtitle="Shop from your favorite brands"
        breadcrumbLabel="Brands"
        color="purple"
        icon={<IconTagsFilled size={36} />}
      />

      <div className="container py-10">
        {brands.isPending && (
          <div role="status" className={grid}>
            <span className="sr-only">Loading brands</span>
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <Skeleton key={index} className="h-60 rounded-2xl" />
            ))}
          </div>
        )}

        {brands.isError && !brands.data && (
          <ErrorState
            message={brands.error.message}
            onRetry={() => brands.refetch()}
            isRetrying={brands.isFetching}
          />
        )}

        {brands.data?.length === 0 && (
          <EmptyState
            icon={<IconTag size={36} />}
            title="No brands yet"
            text="Please come back later."
          />
        )}

        {brands.data && brands.data.length > 0 && (
          <ul className={grid}>
            {brands.data.map(({ _id, name, image }) => (
              <li key={_id}>
                <Link
                  href={ROUTES.shopWith({ brand: _id })}
                  className="group border-line block h-full rounded-2xl border bg-white p-3 text-center shadow-sm transition-shadow hover:shadow-md sm:p-5"
                >
                  <Image
                    src={image}
                    alt=""
                    width={160}
                    height={160}
                    className="bg-soft aspect-square w-full rounded-xl object-contain p-4"
                  />
                  <h2 className="text-navy group-hover:text-primary-600 mt-3 mb-1 text-sm font-semibold transition-colors">
                    {name}
                  </h2>
                  <HoverHint text="View Products" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
