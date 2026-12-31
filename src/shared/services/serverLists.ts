import "server-only";

import { unstable_cache } from "next/cache";
import { CATALOG_STALE_TIME, queryKeys } from "@/shared/utils/queryKeys";
import type { ShopFilters } from "@/shared/utils/routes";
import { fetchAllPages } from "./apiClient";
import { fetchProducts } from "./fetchProducts";
import { isClickInsideSite } from "./isClickInsideSite";

// A slow API must not keep the page waiting. Then the browser loads the list.
const MAX_WAIT_MS = 3000;

/** A list, and where TanStack Query keeps it. */
export type ServerList = {
  queryKey: readonly unknown[];
  data: unknown;
  /** When it came from the API. After 5 minutes the browser reads it again. */
  readAt: number;
};

/**
 * Next.js keeps the answer for 5 minutes and gives it to every visitor. So this
 * is only for lists that are the same for everybody, never for user data.
 */
async function readList(
  queryKey: readonly unknown[],
  load: (signal: AbortSignal) => Promise<unknown>,
): Promise<ServerList | null> {
  const read = unstable_cache(
    async () => ({
      data: await load(AbortSignal.timeout(MAX_WAIT_MS)),
      readAt: Date.now(),
    }),
    ["list", JSON.stringify(queryKey)],
    { revalidate: CATALOG_STALE_TIME / 1000 },
  );

  try {
    return { queryKey, ...(await read()) };
  } catch {
    // The browser tries again. If that fails too, it shows "Try again".
    return null;
  }
}

const readCategories = () =>
  readList(queryKeys.categories, (signal) =>
    fetchAllPages("/categories", {}, signal),
  );

const readProducts = ({ category, brand }: ShopFilters) =>
  readList(queryKeys.products({ category, brand }), (signal) =>
    fetchProducts({ category, brand }, signal),
  );

/**
 * After a click inside the site, the browser already has these lists or shows
 * the skeleton at once. Waiting for the server would only make it slower.
 */
async function readTogether(reads: () => Promise<ServerList | null>[]) {
  if (await isClickInsideSite()) return [];
  return (await Promise.all(reads())).filter((list) => list !== null);
}

export function getHomeLists() {
  return readTogether(() => [readCategories(), readProducts({})]);
}

/** The products, and the lists with the names of the used filters. */
export function getShopLists(filters: ShopFilters) {
  return readTogether(() => {
    const reads = [readProducts(filters)];
    if (filters.category) reads.push(readCategories());
    if (filters.subcategory) {
      reads.push(
        readList(queryKeys.subcategories, (signal) =>
          fetchAllPages("/subcategories", {}, signal),
        ),
      );
    }
    if (filters.brand) {
      reads.push(
        readList(queryKeys.brands, (signal) =>
          fetchAllPages("/brands", {}, signal),
        ),
      );
    }
    return reads;
  });
}
