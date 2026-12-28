import { useSyncExternalStore } from "react";
import { RESET_EMAIL_KEY } from "@/shared/utils/resetEmail";

// Only this tab uses the value, so there are no changes to listen to.
const subscribe = () => () => {};

/**
 * The email from Forgot Password. `null` means there is none, `undefined`
 * means we don't know yet: the server cannot read sessionStorage.
 */
export function useResetEmail() {
  return useSyncExternalStore<string | null | undefined>(
    subscribe,
    () => sessionStorage.getItem(RESET_EMAIL_KEY),
    () => undefined,
  );
}
