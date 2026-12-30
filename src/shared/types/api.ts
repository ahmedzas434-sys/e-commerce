export type ListResponse<T> = {
  /** Total for the filter, not the number of items on this page. */
  results: number;
  metadata: { currentPage: number; numberOfPages: number; limit: number };
  data: T[];
};

export type ApiErrorBody = {
  message?: string;
  errors?: { msg?: string };
};

/** What every server action returns. */
export type ActionResult<T> =
  | { ok: true; data: T }
  | {
      ok: false;
      message: string;
      /** HTTP status of the API, when it answered. */
      status?: number;
      sessionExpired?: boolean;
    };
