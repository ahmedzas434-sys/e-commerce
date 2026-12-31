import * as z from "zod";

/** Used by passwordSchema and by the strength bar, so they always agree. */
export const PASSWORD_RULES = {
  length: /.{8,}/,
  uppercase: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /[0-9]/,
  // Every symbol of a normal keyboard. The API accepts all of them.
  symbol: /[!-/:-@[-`{-~]/,
};

/** Shown under a new password. It names every rule of PASSWORD_RULES. */
export const PASSWORD_HINT =
  "At least 8 characters, with a capital letter, a small letter, a number and a symbol";

/** The rules for a new password. Login does not use them. */
export const passwordSchema = z
  .string()
  .min(1, {
    error: "Password is required",
  })
  .regex(PASSWORD_RULES.length, {
    error: "Password must be at least 8 characters",
  })
  .regex(PASSWORD_RULES.uppercase, {
    error: "Password must contain at least one uppercase letter",
  })
  .regex(PASSWORD_RULES.lowercase, {
    error: "Password must contain at least one lowercase letter",
  })
  .regex(PASSWORD_RULES.number, {
    error: "Password must contain at least one number",
  })
  .regex(PASSWORD_RULES.symbol, {
    error: "Password must contain at least one symbol, like @ # * or ?",
  });

export const phoneSchema = z
  .string()
  .min(1, {
    error: "Phone number is required",
  })
  .regex(/^01[0125][0-9]{8}$/, {
    error: "Please enter a valid Egyptian phone number",
  });

export const signUpSchema = z
  .object({
    name: z.string().trim().min(3, {
      error: "Name must be at least 3 characters",
    }),

    email: z
      .string()
      .min(1, {
        error: "Email is required",
      })
      .pipe(
        z.email({
          error: "Please enter a valid email",
        }),
      ),

    password: passwordSchema,

    rePassword: z.string().min(1, {
      error: "Please confirm your password",
    }),

    phone: phoneSchema,

    terms: z.boolean().refine((accepted) => accepted, {
      error: "Please accept the terms to continue",
    }),
  })
  .refine((data) => data.rePassword === data.password, {
    error: "Passwords do not match",
    path: ["rePassword"],
    // Without this, Zod compares them only once the other fields are correct.
    when: () => true,
  });
