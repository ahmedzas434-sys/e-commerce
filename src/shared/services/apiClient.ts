import axios, { isAxiosError, isCancel, type AxiosError } from "axios";
import type { ApiErrorBody, ListResponse } from "@/shared/types/api";

const baseURL = process.env.NEXT_PUBLIC_API_URL;

if (!baseURL) {
  throw new Error(
    "NEXT_PUBLIC_API_URL is missing. Copy .env.example to .env.local and fill it in.",
  );
}

export const apiClient = axios.create({
  baseURL,
  timeout: 30000,
});

function getErrorMessage(error: AxiosError<ApiErrorBody>) {
  if (!error.response) {
    return "We couldn't reach the server. Check your connection and try again.";
  }

  const body = error.response.data;
  return (
    body?.errors?.msg ??
    body?.message ??
    "Something went wrong. Please try again later."
  );
}

// The error stays an AxiosError, so callers can still read its status.
// Only its message changes, to one we can show to the user.
apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (isAxiosError<ApiErrorBody>(error) && !isCancel(error)) {
      error.message = getErrorMessage(error);
    }
    return Promise.reject(error);
  },
);

// The API allows 50, but /subcategories answers wrongly with 50. 40 works for
// every list.
const PAGE_SIZE = 40;

/** Loads page 1 to learn the number of pages, then the others together. */
export async function fetchAllPages<T>(
  url: string,
  params: Record<string, string | undefined> = {},
  signal?: AbortSignal,
) {
  const fetchPage = async (page: number) => {
    const { data } = await apiClient.get<ListResponse<T>>(url, {
      params: { ...params, limit: PAGE_SIZE, page },
      signal,
    });
    return data;
  };

  const firstPage = await fetchPage(1);
  const otherPages = await Promise.all(
    Array.from(
      { length: Math.max(firstPage.metadata.numberOfPages - 1, 0) },
      (_, index) => fetchPage(index + 2),
    ),
  );

  return [firstPage, ...otherPages].flatMap((page) => page.data);
}
