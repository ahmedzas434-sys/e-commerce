"use client";

import { IconFolderFilled, IconFolderOpenFilled } from "@tabler/icons-react";
import Link from "next/link";
import { buttonStyles } from "@/shared/components/ui/Button";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import HoverHint from "@/shared/components/ui/HoverHint";
import Skeleton from "@/shared/components/ui/Skeleton";
import { useSubcategories } from "@/shared/hooks/useSubcategories";
import type { Category } from "@/shared/types/category";
import { ROUTES } from "@/shared/utils/routes";

const SKELETON_COUNT = 8;
const grid = "grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4";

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
    <section className="mt-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-navy text-lg font-bold">
          {count
            ? `${count} ${count === 1 ? "Subcategory" : "Subcategories"} in ${category.name}`
            : `Subcategories in ${category.name}`}
        </h2>
        <Link href={productsLink.href} className={buttonStyles()}>
          {productsLink.label}
        </Link>
      </div>

      {subcategories.isPending && (
        <div role="status" className={grid}>
          <span className="sr-only">Loading subcategories</span>
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <Skeleton key={index} className="h-44 rounded-2xl" />
          ))}
        </div>
      )}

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
                className="group border-line block h-full rounded-2xl border bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-6"
              >
                <span className="bg-primary-50 text-primary-600 flex size-14 items-center justify-center rounded-xl">
                  <IconFolderOpenFilled size={28} />
                </span>
                <h3 className="text-navy group-hover:text-primary-600 mt-4 mb-2 font-bold wrap-break-word transition-colors sm:text-lg">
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
