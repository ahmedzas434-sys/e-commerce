"use client";

import { IconTag, IconTagsFilled } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import HoverHint from "@/shared/components/ui/HoverHint";
import PageBanner from "@/shared/components/ui/PageBanner";
import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";
import { useBrands } from "@/shared/hooks/useBrands";
import { ROUTES } from "@/shared/utils/routes";

const SKELETON_COUNT = 18;
const grid =
  "grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-6 *:nth-[-n+2]:enter-up-3 md:*:nth-[-n+4]:enter-up-3 lg:*:nth-[-n+6]:enter-up-3";
const card =
  "border-line block h-full rounded-2xl border bg-white p-3 text-center shadow-sm sm:p-5";
const picture = "aspect-square w-full rounded-xl";
const nameLine = "mt-3 mb-1 text-sm font-semibold";

/** One gray card. It has the same boxes as a real one. */
function BrandSkeleton() {
  return (
    <div className={card}>
      <Skeleton className={picture} />
      <div className={nameLine}>
        <SkeletonText className="mx-auto w-2/3" />
      </div>
      <HoverHint text="View Products" />
    </div>
  );
}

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
        height="tall"
        icon={<IconTagsFilled size={36} />}
      />

      <div className="animate-enter container py-10">
        {brands.isPending && (
          <>
            <p role="status" className="sr-only">
              Loading brands
            </p>
            <div aria-hidden className={grid}>
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <BrandSkeleton key={index} />
              ))}
            </div>
          </>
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
                  className={`group transition-shadow hover:shadow-md ${card}`}
                >
                  <Image
                    src={image}
                    alt=""
                    width={160}
                    height={160}
                    className={`bg-soft object-contain p-4 ${picture}`}
                  />
                  <h2
                    className={`text-navy group-hover:text-primary-600 transition-colors ${nameLine}`}
                  >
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
