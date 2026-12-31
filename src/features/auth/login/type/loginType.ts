import type * as z from "zod";
import type { User } from "@/shared/schemas/userSchema";
import type { schema } from "../schema/loginSchema";

export type loginSchemaType = z.infer<typeof schema>;

/** What the API answers when the email and password are right. */
export type SignInResponse = {
  message: string;
  user: User & { role: string };
  token: string;
};
