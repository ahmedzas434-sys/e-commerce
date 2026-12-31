import {
  useMutation,
  useQueryClient,
  type MutationKey,
} from "@tanstack/react-query";
import { toast } from "sonner";
import {
  addAddressAction,
  deleteAddressAction,
  updateAddressAction,
} from "@/shared/services/addressActions";
import type { SavedAddress } from "@/shared/schemas/addressSchema";
import type { AddressesResponse } from "@/shared/types/address";
import type { ActionResult } from "@/shared/types/api";
import { queryKeys } from "@/shared/utils/queryKeys";
import { SessionExpiredError, unwrapAction } from "@/shared/utils/unwrapAction";

/**
 * Every change of the addresses answers with the new list. We put it where
 * useAddresses reads it, so this page and Checkout change together.
 */
function useAddressMutation<Variables>(
  action: (variables: Variables) => Promise<ActionResult<AddressesResponse>>,
  successMessage: string,
  mutationKey?: MutationKey,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey,
    // Mutations with the same scope wait for each other: one change at a time.
    scope: { id: "addresses" },
    mutationFn: (variables: Variables) => unwrapAction(action(variables)),
    onSuccess: async (addresses) => {
      // A list that is still loading is older than this one.
      await queryClient.cancelQueries({ queryKey: queryKeys.addresses });
      queryClient.setQueryData(queryKeys.addresses, addresses);
      toast.success(successMessage);
    },
    onError: (error) => {
      // Providers.tsx already shows the message and opens Login.
      if (error instanceof SessionExpiredError) return;
      // The list may be old, for example after a change in another tab.
      queryClient.invalidateQueries({ queryKey: queryKeys.addresses });
    },
  });
}

/** With an id it changes that address. Without one it adds a new address. */
export function useSaveAddress(id?: string) {
  const queryClient = useQueryClient();
  const mutationKey = queryKeys.saveAddress;
  const { mutate, ...mutation } = useAddressMutation(
    ({ name, ...address }: SavedAddress) =>
      id
        ? updateAddressAction({ ...address, id })
        : addAddressAction({ ...address, name }),
    "Your address is saved.",
    mutationKey,
  );

  function save(address: SavedAddress, onSuccess: () => void) {
    // A double click can be faster than the disabled button.
    if (queryClient.isMutating({ mutationKey }) > 0) return;
    mutate(address, { onSuccess });
  }

  return { ...mutation, save };
}

export function useDeleteAddress() {
  return useAddressMutation(deleteAddressAction, "The address is deleted.");
}
