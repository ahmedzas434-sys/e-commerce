import "server-only";

import { cache } from "react";
import { getById } from "@/shared/services/getById";
import type { Category } from "@/shared/types/category";

/** The page and its title both need it: cache() makes them share one request. */
export const getCategory = cache((id: string) =>
  getById<Category>("categories", id),
);
