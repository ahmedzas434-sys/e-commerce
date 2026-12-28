import "server-only";

import { isAxiosError } from "axios";
import { apiClient } from "./apiClient";

/** Reads one item on the server, or null when it does not exist. */
export async function getById<T>(
  resource: "categories" | "products",
  id: string,
) {
  try {
    const { data } = await apiClient.get<{ data: T }>(
      `/${resource}/${encodeURIComponent(id)}`,
    );
    return data.data;
  } catch (error) {
    const status = isAxiosError(error) ? error.response?.status : undefined;
    // 404: nothing has this id. 400: the text is not an id at all.
    if (status === 404 || status === 400) return null;
    throw error;
  }
}
