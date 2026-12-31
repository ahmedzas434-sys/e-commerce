"use client";

import { IconPackage, IconShoppingBag } from "@tabler/icons-react";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import PageBanner from "@/shared/components/ui/PageBanner";
import ProductCard from "@/shared/components/ui/ProductCard";
import ProductCardSkeleton from "@/shared/components/ui/ProductCardSkeleton";
import { SkeletonText } from "@/shared/components/ui/Skeleton";
import SortSelect from "@/shared/components/ui/SortSelect";
import { useProducts } from "@/shared/hooks/useProducts";
import { ROUTES } from "@/shared/utils/routes";
import { sortProducts } from "@/shared/utils/sortProducts";
import FilterChips from "../components/FilterChips";
import { useFilterNames } from "../hooks/useFilterNames";
import { useShopFilters } from "../hooks/useShopFilters";
import { SORT_OPTIONS } from "../utils/sortOptions";

const SKELETON_COUNT = 10;
// The first row on a computer.
const FIRST_PICTURES = 5;
const grid =
  "grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-5 *:nth-[-n+2]:enter-up-3 md:*:nth-[-n+3]:enter-up-3 lg:*:nth-[-n+5]:enter-up-3";

export default function ShopScreen() {
  const { filters, sort, setSort } = useShopFilters();
  const { category, subcategory, brand } = filters;
  const { names, isLoading: isNameLoading } = useFilterNames(filters);
  const products = useProducts({ category, brand });

  // The API cannot filter by subcategory, so we do it on the loaded products.
  const matching = products.data?.filter(
    (product) =>
      !subcategory ||
      product.subcategory.some(({ _id }) => _id === subcategory),
  );
  const visible = matching && sortProducts(matching, sort);

  const isFiltered = Boolean(category || subcategory || brand);
  // "Products" shows when the id is unknown.
  const filterName =
    names.subcategory ?? names.category ?? names.brand ?? "Products";
  const filterTitle = isNameLoading ? undefined : filterName;

  return (
    <main className="bg-page">
      <PageBanner
        height="short"
        title={isFiltered ? filterTitle : "All Products"}
        subtitle={
          isFiltered
            ? "Browse the products of your selection"
            : "Explore our complete product collection"
        }
        icon={<IconPackage size={36} />}
        parents={
          isFiltered ? [{ label: "All Products", href: ROUTES.shop }] : []
        }
      />

      <div className="animate-enter container py-8">
        <FilterChips
          filters={filters}
          names={names}
          isLoading={isNameLoading}
          sort={sort}
        />

        {!products.isError && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div role="status" className="text-muted text-sm">
              {visible ? (
                `Showing ${visible.length} ${visible.length === 1 ? "product" : "products"}`
              ) : (
                <>
                  <span className="sr-only">Loading products</span>
                  <SkeletonText className="w-36" />
                </>
              )}
            </div>
            <SortSelect
              options={SORT_OPTIONS}
              value={sort}
              onChange={setSort}
            />
          </div>
        )}

        {/* The names of the products are h3, so they need an h2 above them. */}
        <h2 className="sr-only">Products</h2>

        {products.isPending && (
          <div className={grid}>
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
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

        {visible?.length === 0 && (
          <EmptyState
            icon={<IconShoppingBag size={36} />}
            title="No products found"
            text="There are no products here yet. Take a look at the rest of the store."
            action={{ label: "View all products", href: ROUTES.shop }}
          />
        )}

        {visible && visible.length > 0 && (
          <div className={grid}>
            {visible.map((product, index) => (
              <ProductCard
                key={product._id}
                product={product}
                isPictureUrgent={index < FIRST_PICTURES}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
