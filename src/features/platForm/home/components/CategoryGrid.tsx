"use client";

import { IconArrowRight, IconCategory } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import SectionHeading from "@/shared/components/ui/SectionHeading";
import Skeleton from "@/shared/components/ui/Skeleton";
import { useCategories } from "@/shared/hooks/useCategories";
import { ROUTES } from "@/shared/utils/routes";

const grid = "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6";
const SKELETON_COUNT = 10;

export default function CategoryGrid() {
  const categories = useCategories();

  return (
    <section className="container pt-18 pb-10">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-6">
        <SectionHeading title="Shop By Category" />
        <Link
          href={ROUTES.categories}
          className="text-primary-600 hover:text-primary-700 ml-auto flex items-center gap-2 font-medium transition-colors"
        >
          View All Categories
          <IconArrowRight size={20} />
        </Link>
      </div>

      {categories.isPending && (
        <div className={grid}>
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <Skeleton key={index} className="h-37" />
          ))}
        </div>
      )}

      {categories.isError && (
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
                className="hover:text-primary-600 block h-full rounded-lg bg-white p-4 text-center font-medium shadow-sm transition hover:shadow-md"
              >
                <Image
                  src={image}
                  alt=""
                  width={80}
                  height={80}
                  className="mx-auto mb-3 size-20 rounded-full object-cover"
                />
                {name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
