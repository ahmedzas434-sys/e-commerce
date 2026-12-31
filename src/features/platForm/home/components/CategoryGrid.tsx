"use client";

import { IconArrowRight, IconCategory } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { HoverCard, HoverPicture } from "@/shared/components/motion/HoverCard";
import Reveal from "@/shared/components/motion/Reveal";
import { RevealItem, RevealList } from "@/shared/components/motion/RevealList";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import SectionHeading from "@/shared/components/ui/SectionHeading";
import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";
import { useCategories } from "@/shared/hooks/useCategories";
import { ROUTES } from "@/shared/utils/routes";

const grid = "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6";
const card = "block h-full rounded-lg bg-white p-4 text-center shadow-sm";
const picture = "mx-auto mb-3 block size-20";
const SKELETON_COUNT = 10;

/** One gray card. It has the same boxes as a real one. */
function CategorySkeleton() {
  return (
    <div className={card}>
      <Skeleton className={`rounded-full ${picture}`} />
      <SkeletonText className="mx-auto w-20" />
    </div>
  );
}

export default function CategoryGrid() {
  const categories = useCategories();

  return (
    <section className="container pt-18 pb-10">
      <Reveal className="mb-10 flex flex-wrap items-center justify-between gap-x-4 gap-y-6">
        <SectionHeading title="Shop By Category" />
        <Link
          href={ROUTES.categories}
          className="text-primary-600 hover:text-primary-700 ml-auto flex items-center gap-2 font-medium transition-colors"
        >
          View All Categories
          <IconArrowRight size={20} />
        </Link>
      </Reveal>

      {categories.isPending && (
        <div role="status" className={grid}>
          <span className="sr-only">Loading categories</span>
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <CategorySkeleton key={index} />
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
        <RevealList className={grid}>
          {categories.data.map(({ _id, name, image }, index) => (
            <RevealItem key={_id} index={index}>
              <HoverCard className="h-full">
                <Link
                  href={ROUTES.category(_id)}
                  className={`hover:text-primary-600 font-medium transition-[color,box-shadow] hover:shadow-md ${card}`}
                >
                  <HoverPicture className={picture}>
                    <Image
                      src={image}
                      alt=""
                      width={80}
                      height={80}
                      className="size-20 rounded-full object-cover"
                    />
                  </HoverPicture>
                  {name}
                </Link>
              </HoverCard>
            </RevealItem>
          ))}
        </RevealList>
      )}
    </section>
  );
}
