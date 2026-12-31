"use client";
import MotionProvider from "@/shared/components/motion/MotionProvider";
import type { User } from "@/shared/schemas/userSchema";
import { makeStore } from "@/shared/store/store";
import { authActions } from "@/shared/store/slices/authSlice";
import { queryKeys } from "@/shared/utils/queryKeys";
import { ROUTES } from "@/shared/utils/routes";
import { SessionExpiredError } from "@/shared/utils/unwrapAction";
import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { isAxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { toast } from "sonner";

function shouldRetry(failureCount: number, error: Error) {
  if (error instanceof SessionExpiredError) return false;
  const status = isAxiosError(error) ? error.response?.status : undefined;
  // 4xx means the request itself is wrong, so sending it again cannot help.
  if (status && status >= 400 && status < 500) return false;
  return failureCount < 2;
}

function makeQueryClient(onSessionExpired: (message: string) => void) {
  // Called for every failed query and mutation of the site.
  function onError(error: Error) {
    if (!(error instanceof SessionExpiredError)) return;
    queryClient.removeQueries({ queryKey: queryKeys.private });
    onSessionExpired(error.message);
  }

  const queryClient = new QueryClient({
    queryCache: new QueryCache({ onError }),
    mutationCache: new MutationCache({ onError }),
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        retry: shouldRetry,
        refetchOnWindowFocus: false,
      },
    },
  });
  return queryClient;
}

type Props = { user: User | null; children: ReactNode };

export default function Providers({ user, children }: Props) {
  const router = useRouter();
  // useState runs this once per browser session and once per server request.
  const [store] = useState(() => makeStore(user));

  /** When the API refuses the token: sign out here too, then open Login. */
  function handleSessionExpired(message: string) {
    // The cart and the wishlist can fail together. Handle only the first one.
    if (!store.getState().auth.user) return;

    store.dispatch(authActions.clearUser());
    toast.error(message);
    const { pathname, search } = window.location;
    router.push(ROUTES.loginAndReturn(pathname + search));
  }

  const [queryClient] = useState(() => makeQueryClient(handleSessionExpired));

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <MotionProvider>{children}</MotionProvider>
        {process.env.NODE_ENV === "development" && (
          <ReactQueryDevtools initialIsOpen={false} />
        )}
      </QueryClientProvider>
    </Provider>
  );
}
