import "server-only";

import { cache } from "react";
import { getById } from "@/shared/services/getById";
import type { Product } from "@/shared/types/product";

/**
 * The layout, the page and its title all need it: cache() makes them share one
 * request.
 */
export const getProduct = cache((id: string) =>
  getById<Product>("products", id),
);
