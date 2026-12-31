"use server";

import {
  addressChangeSchema,
  addressIdSchema,
  savedAddressSchema,
  type AddressChange,
  type SavedAddress,
} from "@/shared/schemas/addressSchema";
import type { AddressesResponse } from "@/shared/types/address";
import type { ActionResult } from "@/shared/types/api";
import { serverApi } from "./serverApi";

export async function getAddressesAction() {
  return serverApi<AddressesResponse>({ url: "/addresses" });
}

/** The API answers with the whole new list. */
export async function addAddressAction(
  values: SavedAddress,
): Promise<ActionResult<AddressesResponse>> {
  // The form checks this too, but anyone can call a server action directly.
  const input = savedAddressSchema.safeParse(values);
  if (!input.success) {
    return { ok: false, message: input.error.issues[0].message };
  }
  return serverApi({ method: "POST", url: "/addresses", data: input.data });
}

/** The API answers with one address, so we read the whole list again. */
export async function updateAddressAction(
  values: AddressChange,
): Promise<ActionResult<AddressesResponse>> {
  const input = addressChangeSchema.safeParse(values);
  if (!input.success) {
    return { ok: false, message: input.error.issues[0].message };
  }

  const { id, ...data } = input.data;
  const updated = await serverApi<unknown>({
    method: "PUT",
    url: `/addresses/${id}`,
    data,
  });
  if (!updated.ok && updated.sessionExpired) return updated;

  const addresses = await getAddressesAction();
  if (!addresses.ok) return addresses;

  // For a deleted address the API only says "Cannot read properties of null".
  if (!addresses.data.data.some(({ _id }) => _id === id)) {
    return {
      ok: false,
      message:
        "This address no longer exists. It was deleted, maybe in another tab.",
    };
  }
  return updated.ok ? addresses : updated;
}

/** The API answers with the addresses that are left. */
export async function deleteAddressAction(
  addressId: string,
): Promise<ActionResult<AddressesResponse>> {
  const id = addressIdSchema.safeParse(addressId);
  if (!id.success) return { ok: false, message: "This address is not valid." };
  return serverApi({ method: "DELETE", url: `/addresses/${id.data}` });
}
