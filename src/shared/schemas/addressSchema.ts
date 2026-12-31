import * as z from "zod";
import { phoneSchema } from "./auth";
import { productIdSchema } from "./cartSchema";

/** The API accepts anything here, so these checks are the only ones. */
export const addressSchema = z.object({
  details: z
    .string()
    .trim()
    .min(5, { error: "Please enter your street, building and flat" })
    .max(200, { error: "The address can have 200 characters at most" }),
  city: z
    .string()
    .trim()
    .min(2, { error: "Please enter your city" })
    .max(50, { error: "The city can have 50 characters at most" }),
  phone: phoneSchema,
});

/** An address that is saved in the account. It also has a name, like "Home". */
export const savedAddressSchema = addressSchema.extend({
  name: z
    .string()
    .trim()
    .min(2, { error: "Please name this address, for example Home" })
    .max(50, { error: "The name can have 50 characters at most" }),
});

export type SavedAddress = z.infer<typeof savedAddressSchema>;

// All ids of the API look the same.
export const addressIdSchema = productIdSchema;

/** A change of a saved address. The API never changes the name. */
export const addressChangeSchema = addressSchema.extend({
  id: addressIdSchema,
});

export type AddressChange = z.infer<typeof addressChangeSchema>;
