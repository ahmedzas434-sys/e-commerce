import type z from "zod";
import type { schema } from "../schema/signUpSchema";

export type signUpSchemaType = z.infer<typeof schema>;
