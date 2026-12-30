import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * False on the server and in the first browser render, then true. The first
 * browser render must equal the HTML of the server, or React reports an error.
 */
export function useIsHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
