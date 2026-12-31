"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconUserPlus } from "@tabler/icons-react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { PressButton } from "@/shared/components/motion/Press";
import ButtonText from "@/shared/components/ui/ButtonText";
import PasswordStrength from "@/shared/components/ui/PasswordStrength";
import SocialAuthButtons from "@/shared/components/ui/SocialAuthButtons";
import { signUpSchema } from "@/shared/schemas/auth";
import { ROUTES } from "@/shared/utils/routes";
import { useSignUp } from "../hooks/useSignUp";

export default function SignupForm() {
  const signUp = useSignUp();
  const {
    handleSubmit,
    register,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },
    resolver: zodResolver(signUpSchema),
  });

  const password = useWatch({ control, name: "password" });

  return (
    <>
      <div className="rounded-2xl bg-white px-6 py-10 shadow-lg">
        <div className="mb-10">
          <h2 className="mb-2 text-center text-3xl font-semibold">
            Create Your Account
          </h2>
          <p className="text-center">Start your fresh journey with us today</p>
        </div>

        <SocialAuthButtons variant="signUp" />

        <form
          // Before the scripts arrive the browser sends the form itself. With
          // "post" it does not write the fields in the address.
          method="post"
          className="space-y-7"
          // Our Zod messages, not the pop-ups of the browser.
          noValidate
          onSubmit={handleSubmit((values) => signUp.mutate(values))}
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="name">Name*</label>
            <input
              type="text"
              className="form-control"
              placeholder="Ali"
              id="name"
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name && "name-error"}
              {...register("name")}
            />
            {errors.name && (
              <p id="name-error" className="mt-1 text-sm text-red-500">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email">Email*</label>
            <input
              type="email"
              className="form-control"
              placeholder="ali@example.com"
              id="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email && "email-error"}
              {...register("email")}
            />
            {errors.email && (
              <p id="email-error" className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="bg-light flex flex-col gap-2">
            <label htmlFor="password">Password*</label>
            <input
              type="password"
              className="form-control"
              placeholder="create a strong password"
              id="password"
              autoComplete="new-password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password && "password-error"}
              // Changing the password checks the confirmation again too.
              {...register("password", { deps: ["rePassword"] })}
            />

            {errors.password && (
              <p id="password-error" className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
            <PasswordStrength password={password} />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="rePassword">Confirm Password*</label>
            <input
              type="password"
              className="form-control"
              placeholder="confirm your password"
              id="rePassword"
              autoComplete="new-password"
              aria-invalid={Boolean(errors.rePassword)}
              aria-describedby={errors.rePassword && "rePassword-error"}
              {...register("rePassword")}
            />
            {errors.rePassword && (
              <p id="rePassword-error" className="mt-1 text-sm text-red-500">
                {errors.rePassword.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="phone">Phone Number*</label>
            <input
              type="tel"
              className="form-control"
              placeholder="01012345678"
              id="phone"
              autoComplete="tel-national"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone && "phone-error"}
              {...register("phone")}
            />

            {errors.phone && (
              <p id="phone-error" className="mt-1 text-sm text-red-500">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            {/* The two links open a new tab, so the filled form stays here. */}
            <div className="mb-2 flex items-center gap-2">
              <input
                type="checkbox"
                id="terms"
                aria-invalid={Boolean(errors.terms)}
                aria-describedby={errors.terms && "terms-error"}
                className="accent-primary-600 size-4"
                {...register("terms")}
              />
              <label htmlFor="terms" className="ms-2">
                I agree to the{" "}
                <Link
                  href={ROUTES.terms}
                  target="_blank"
                  className="text-primary-600"
                >
                  Terms of Service
                  <span className="sr-only"> (opens in a new tab)</span>
                </Link>{" "}
                and{" "}
                <Link
                  href={ROUTES.privacyPolicy}
                  target="_blank"
                  className="text-primary-600"
                >
                  Privacy Policy
                  <span className="sr-only"> (opens in a new tab)</span>
                </Link>{" "}
                *
              </label>
            </div>

            {errors.terms && (
              <p id="terms-error" className="mt-1 text-sm text-red-500">
                {errors.terms.message}
              </p>
            )}
          </div>

          {signUp.isError && (
            <p role="alert" className="text-sm text-red-500">
              {signUp.error.message}
            </p>
          )}

          <PressButton
            type="submit"
            disabled={signUp.isPending}
            aria-busy={signUp.isPending}
            className="btn bg-primary-600 hover:bg-primary-700 flex w-full cursor-pointer justify-center text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ButtonText
              isPending={signUp.isPending}
              pendingText="Creating your account..."
            >
              <IconUserPlus stroke={2} />
              Create My Account
            </ButtonText>
          </PressButton>
        </form>

        <p className="my-4 border-t border-gray-300/30 pt-10 text-center">
          Already have an account?{" "}
          <Link href={ROUTES.login} className="text-primary-600">
            Sign In
          </Link>
        </p>
      </div>
    </>
  );
}
