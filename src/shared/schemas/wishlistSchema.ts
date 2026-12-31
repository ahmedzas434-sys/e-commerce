import * as z from "zod";
import { productIdSchema } from "./cartSchema";

export const wishlistChangeSchema = z.object({
  productId: productIdSchema,
  /** true saves the product, false removes it. */
  save: z.boolean(),
});

export type WishlistChange = z.infer<typeof wishlistChangeSchema>;
