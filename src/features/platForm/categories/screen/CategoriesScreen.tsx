"use client";

import { IconCategory, IconStack2Filled } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import HoverHint from "@/shared/components/ui/HoverHint";
import PageBanner from "@/shared/components/ui/PageBanner";
import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";
import { useCategories } from "@/shared/hooks/useCategories";
import { ROUTES } from "@/shared/utils/routes";

const SKELETON_COUNT = 10;
const grid =
  "grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-5 *:nth-[-n+2]:enter-up-3 md:*:nth-[-n+3]:enter-up-3 lg:*:nth-[-n+5]:enter-up-3";
const card =
  "border-line block h-full rounded-2xl border bg-white p-3 text-center shadow-sm sm:p-6";
const picture = "aspect-square w-full rounded-xl";
const nameLine = "mt-4 mb-2 font-bold";

/** One gray card. It has the same boxes as a real one. */
function CategorySkeleton() {
  return (
    <div className={card}>
      <Skeleton className={picture} />
      <div className={nameLine}>
        <SkeletonText className="mx-auto w-2/3" />
      </div>
      <HoverHint text="View Subcategories" />
    </div>
  );
}

export default function CategoriesScreen() {
  const categories = useCategories();

  return (
    <main className="bg-page">
      <PageBanner
        height="tall"
        title="All Categories"
        subtitle="Browse our wide range of product categories"
        breadcrumbLabel="Categories"
        icon={<IconStack2Filled size={36} />}
      />

      <div className="animate-enter container py-10">
        {categories.isPending && (
          <>
            <p role="status" className="sr-only">
              Loading categories
            </p>
            <div aria-hidden className={grid}>
              {Array.from({ length: SKELETON_COUNT }, (_, index) => (
                <CategorySkeleton key={index} />
              ))}
            </div>
          </>
        )}

        {categories.isError && !categories.data && (
          <ErrorState
            message={categories.error.message}
            onRetry={() => categories.refetch()}
            isRetrying={categories.isFetching}
          />
        )}

        {categories.data?.length === 0 && (
          <EmptyState
            icon={<IconCategory size={36} />}
            title="No categories yet"
            text="Please come back later."
          />
        )}

        {categories.data && categories.data.length > 0 && (
          <ul className={grid}>
            {categories.data.map(({ _id, name, image }) => (
              <li key={_id}>
                <Link
                  href={ROUTES.category(_id)}
                  className={`group transition-shadow hover:shadow-md ${card}`}
                >
                  <Image
                    src={image}
                    alt=""
                    width={240}
                    height={240}
                    className={`object-cover ${picture}`}
                  />
                  <h2
                    className={`text-navy group-hover:text-primary-600 transition-colors ${nameLine}`}
                  >
                    {name}
                  </h2>
                  <HoverHint text="View Subcategories" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
