import "server-only";

import { isAxiosError } from "axios";
import { cache } from "react";
import { apiClient } from "@/shared/services/apiClient";
import type { Category } from "@/shared/types/category";

/**
 * Reads one category on the server, or null when it does not exist. The page
 * and its title both need it: cache() makes them share one request.
 */
export const getCategory = cache(async (id: string) => {
  try {
    const { data } = await apiClient.get<{ data: Category }>(
      `/categories/${encodeURIComponent(id)}`,
    );
    return data.data;
  } catch (error) {
    const status = isAxiosError(error) ? error.response?.status : undefined;
    // 404: no category has this id. 400: the text is not an id at all.
    if (status === 404 || status === 400) return null;
    throw error;
  }
});
