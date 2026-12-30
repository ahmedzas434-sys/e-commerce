"use server";

import type { AddressesResponse } from "@/shared/types/address";
import { serverApi } from "./serverApi";

export async function getAddressesAction() {
  return serverApi<AddressesResponse>({ url: "/addresses" });
}
