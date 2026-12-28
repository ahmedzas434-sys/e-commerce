"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconUserPlus } from "@tabler/icons-react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { schema } from "../schema/signUpSchema";
import SocialAuthButtons from "@/shared/components/ui/SocialAuthButtons";
import { ROUTES } from "@/shared/utils/routes";
import { useSignUp } from "../hooks/useSignUp";
import PasswordStrength from "./PasswordStrength";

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
    resolver: zodResolver(schema),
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
              {...register("name")}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email">Email*</label>
            <input
              type="email"
              className="form-control"
              placeholder="ali@example.com"
              id="email"
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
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
              autoComplete="off"
              id="password"
              // Changing the password checks the confirmation again too.
              {...register("password", { deps: ["rePassword"] })}
            />

            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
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
              autoComplete="off"
              id="rePassword"
              {...register("rePassword")}
            />
            {errors.rePassword && (
              <p className="mt-1 text-sm text-red-500">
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
              {...register("phone")}
            />

            {errors.phone && (
              <p className="mt-1 text-sm text-red-500">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2">
              <input
                type="checkbox"
                id="terms"
                className="accent-primary-600 size-4"
                {...register("terms")}
              />
              <label htmlFor="terms" className="ms-2">
                I agree to the{" "}
                <Link href={ROUTES.terms} className="text-primary-600">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href={ROUTES.privacyPolicy} className="text-primary-600">
                  Privacy Policy
                </Link>{" "}
                *
              </label>
            </div>

            {errors.terms && (
              <p className="mt-1 text-sm text-red-500">
                {errors.terms.message}
              </p>
            )}
          </div>

          {signUp.isError && (
            <p role="alert" className="text-sm text-red-500">
              {signUp.error.message}
            </p>
          )}

          <button
            type="submit"
            disabled={signUp.isPending}
            aria-busy={signUp.isPending}
            className="btn bg-primary-600 hover:bg-primary-700 flex w-full cursor-pointer justify-center text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {signUp.isPending ? (
              <div
                role="status"
                aria-label="Creating your account"
                className="size-8 animate-spin rounded-full border-4 border-white border-b-transparent"
              ></div>
            ) : (
              <div className="flex justify-center gap-2">
                <IconUserPlus stroke={2} />

                <span>Create My Account</span>
              </div>
            )}
          </button>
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
