import type z from "zod";
import type { schema } from "../schema/signUpSchema";

type fieldErrors = Partial<Record<keyof signUpSchemaType, string[]>>;
export type signUpSchemaType = z.infer<typeof schema>;
export type signUpActionType =
  | { success: true; message: string }
  | { success: boolean; message: string; fieldErrors?: fieldErrors };
