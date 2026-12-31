import * as z from "zod";
import { addressSchema } from "@/shared/schemas/addressSchema";

/** The fields of the "new address" form. */
export const newAddressSchema = addressSchema.extend({
  saveAddress: z.boolean(),
});

/** Everything the server needs for an order. It finds the cart by itself. */
export const checkoutSchema = z.object({
  address: addressSchema,
  saveAddress: z.boolean(),
  payment: z.enum(["cash", "card"]),
  /** The total the customer sees, to notice a cart that has changed. */
  total: z.number(),
});

export type NewAddress = z.infer<typeof newAddressSchema>;
export type CheckoutValues = z.infer<typeof checkoutSchema>;
export type PaymentMethod = CheckoutValues["payment"];
