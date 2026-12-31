import * as z from "zod";

/** The ids of the API: 24 letters (a to f) and digits. */
export const productIdSchema = z.string().regex(/^[0-9a-f]{24}$/i);

export const cartChangeSchema = z.object({
  productId: productIdSchema,
  quantity: z.int().min(1),
});

export type CartChange = z.infer<typeof cartChangeSchema>;
