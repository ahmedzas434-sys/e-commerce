"use client";

import { IconFolderFilled, IconFolderOpenFilled } from "@tabler/icons-react";
import Link from "next/link";
import { PressLink } from "@/shared/components/motion/Press";
import { buttonStyles } from "@/shared/components/ui/Button";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import HoverHint from "@/shared/components/ui/HoverHint";
import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";
import { useSubcategories } from "@/shared/hooks/useSubcategories";
import type { Category } from "@/shared/types/category";
import { ROUTES } from "@/shared/utils/routes";

const SKELETON_COUNT = 12;
const grid =
  "grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 *:nth-[-n+2]:enter-up-3 md:*:nth-[-n+3]:enter-up-3 lg:*:nth-[-n+4]:enter-up-3";
const section = "mt-6";
const header = "mb-6 flex flex-wrap items-center justify-between gap-4";
const heading = "text-navy text-lg font-bold";
const card =
  "border-line block h-full rounded-2xl border bg-white p-4 shadow-sm sm:p-6";
const nameLine = "mt-4 mb-2 font-bold sm:text-lg";

const folderIcon = (
  <span className="bg-primary-50 text-primary-600 flex size-14 items-center justify-center rounded-xl">
    <IconFolderOpenFilled size={28} />
  </span>
);

/** The gray cards. They have the same boxes as the real ones. */
function SubcategoryCardsSkeleton() {
  return (
    <>
      <p role="status" className="sr-only">
        Loading subcategories
      </p>
      <div aria-hidden className={grid}>
        {Array.from({ length: SKELETON_COUNT }, (_, index) => (
          <div key={index} className={card}>
            {folderIcon}
            <div className={nameLine}>
              <SkeletonText className="w-2/3" />
            </div>
            <HoverHint text="Browse Products" />
          </div>
        ))}
      </div>
    </>
  );
}

/** While the category itself is not known yet. */
export function SubcategoryListSkeleton() {
  return (
    <section className={section}>
      <div className={header}>
        <SkeletonText className={`w-64 ${heading}`} />
        <Skeleton className="h-12 w-64 rounded-xl" />
      </div>
      <SubcategoryCardsSkeleton />
    </section>
  );
}

type Props = { category: Category };

export default function SubcategoryList({ category }: Props) {
  // The hook keeps only the subcategories of this category.
  const subcategories = useSubcategories(category._id);
  const count = subcategories.data?.length;
  const productsLink = {
    label: `View all ${category.name} products`,
    href: ROUTES.shopWith({ category: category._id }),
  };

  if (count === 0) {
    return (
      <EmptyState
        icon={<IconFolderFilled size={36} />}
        title={`${category.name} has no subcategories`}
        text="You can go straight to its products."
        action={productsLink}
      />
    );
  }

  return (
    <section className={section}>
      <div className={header}>
        <h2 className={heading}>
          {/* The place of the number, until it is known. */}
          {subcategories.isPending && (
            <>
              <Skeleton className="inline-block h-[0.8em] w-5 rounded" />{" "}
            </>
          )}
          {count} {count === 1 ? "Subcategory" : "Subcategories"} in{" "}
          {category.name}
        </h2>
        <PressLink href={productsLink.href} className={buttonStyles()}>
          {productsLink.label}
        </PressLink>
      </div>

      {subcategories.isPending && <SubcategoryCardsSkeleton />}

      {subcategories.isError && !subcategories.data && (
        <ErrorState
          message={subcategories.error.message}
          onRetry={() => subcategories.refetch()}
          isRetrying={subcategories.isFetching}
        />
      )}

      {subcategories.data && (
        <ul className={grid}>
          {subcategories.data.map(({ _id, name }) => (
            <li key={_id}>
              <Link
                href={ROUTES.shopWith({ subcategory: _id })}
                className={`group transition-shadow hover:shadow-md ${card}`}
              >
                {folderIcon}
                <h3
                  className={`text-navy group-hover:text-primary-600 wrap-break-word transition-colors ${nameLine}`}
                >
                  {name}
                </h3>
                <HoverHint text="Browse Products" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
