import type * as z from "zod";
import type { signUpSchema } from "@/shared/schemas/auth";

export type signUpSchemaType = z.infer<typeof signUpSchema>;
