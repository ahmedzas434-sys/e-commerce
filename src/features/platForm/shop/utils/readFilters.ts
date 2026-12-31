import type { ShopFilters } from "@/shared/utils/routes";

// An id of this API is 24 hexadecimal characters. It answers any other text
// with a server error, so we ignore it.
const ID_PATTERN = /^[0-9a-f]{24}$/i;

/** Reads the filters of the URL. The page (server) and the hook both use it. */
export function readFilters(
  getValue: (name: string) => string | string[] | null | undefined,
): ShopFilters {
  function readId(name: string) {
    const id = getValue(name);
    return typeof id === "string" && ID_PATTERN.test(id) ? id : undefined;
  }

  return {
    category: readId("category"),
    subcategory: readId("subcategory"),
    brand: readId("brand"),
  };
}
