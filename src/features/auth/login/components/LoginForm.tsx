"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  IconEyeFilled,
  IconEyeOff,
  IconLockFilled,
  IconMailFilled,
  IconStarFilled,
  IconUsers,
} from "@tabler/icons-react";
import { useForm } from "react-hook-form";
import { schema } from "../schema/loginSchema";
import Link from "next/link";
import { useState } from "react";
import { PressButton } from "@/shared/components/motion/Press";
import ButtonText from "@/shared/components/ui/ButtonText";
import SocialAuthButtons from "@/shared/components/ui/SocialAuthButtons";
import { ROUTES } from "@/shared/utils/routes";
import { useLogin } from "../hooks/useLogin";

type Props = { returnTo: string };

export default function LoginForm({ returnTo }: Props) {
  const [isShow, setIsShow] = useState(false);

  const login = useLogin(returnTo);

  const {
    formState: { errors },
    register,
    handleSubmit,
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      keepSignedIn: false,
    },
    resolver: zodResolver(schema),
  });

  return (
    <div className="w-full">
      <div className="rounded-2xl bg-white p-8 shadow-xl lg:p-12">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 flex items-center justify-center">
            <span className="text-primary-600 text-3xl font-bold">
              Fresh<span className="text-gray-800">Cart</span>
            </span>
          </div>
          <h1 className="mb-2 text-2xl font-bold text-gray-800">
            Welcome Back!
          </h1>
          <p className="text-gray-600">
            Sign in to continue your fresh shopping experience
          </p>
        </div>

        <SocialAuthButtons variant="login" />

        {/* Login Form */}
        <form
          // Before the scripts arrive the browser sends the form itself. With
          // "post" it does not write the fields in the address.
          method="post"
          className="space-y-6"
          // Our Zod messages, not the pop-ups of the browser.
          noValidate
          onSubmit={handleSubmit((values) => login.mutate(values))}
        >
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                className="focus:border-primary-500 focus:ring-primary-100 w-full rounded-xl border-2 border-gray-200 px-4 py-3 pl-12 transition-all focus:ring-2 focus:outline-none"
                placeholder="Enter your email"
                id="email"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email && "email-error"}
                {...register("email")}
              />
              <IconMailFilled
                size={20}
                className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
              />
            </div>

            {errors.email && (
              <p id="email-error" className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700"
              >
                Password
              </label>
              <Link
                href={ROUTES.forgotPassword}
                className="text-primary-600 hover:text-primary-700 cursor-pointer text-sm font-medium"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <input
                type={isShow ? "text" : "password"}
                id="password"
                className="focus:border-primary-500 focus:ring-primary-100 w-full rounded-xl border-2 border-gray-200 px-4 py-3 pr-12 pl-12 transition-all focus:ring-2 focus:outline-none"
                placeholder="Enter your password"
                autoComplete="current-password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password && "password-error"}
                {...register("password")}
              />
              <IconLockFilled
                size={20}
                className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
              />

              <button
                onClick={() => {
                  setIsShow((prev) => !prev);
                }}
                type="button"
                aria-label={isShow ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-1.5 -translate-y-1/2 p-2.5 text-gray-400 hover:text-gray-600"
              >
                {isShow ? (
                  <IconEyeOff size={20} />
                ) : (
                  <IconEyeFilled size={20} />
                )}
              </button>
            </div>

            {errors.password && (
              <p id="password-error" className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="text-primary-600 accent-primary-600 focus:ring-primary-500 h-4 w-4 rounded border-2 border-gray-300"
                {...register("keepSignedIn")}
              />
              <span className="ml-3 text-sm text-gray-700">
                Keep me signed in
              </span>
            </label>
          </div>

          {login.isError && (
            <p role="alert" className="mt-1 text-sm text-red-500">
              {login.error.message}
            </p>
          )}

          <PressButton
            type="submit"
            disabled={login.isPending}
            aria-busy={login.isPending}
            className="bg-primary-600 hover:bg-primary-700 flex w-full justify-center rounded-xl px-4 py-3 text-lg font-semibold text-white shadow-lg transition-[background-color,box-shadow] duration-200 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ButtonText isPending={login.isPending} pendingText="Signing in...">
              Sign In
            </ButtonText>
          </PressButton>
        </form>

        {/* Footer */}
        <div className="mt-8 border-t border-gray-100 pt-6 text-center">
          <p className="text-gray-600">
            New to FreshCart?
            <Link
              href={ROUTES.signUp}
              className="text-primary-600 hover:text-primary-700 ms-2 cursor-pointer font-semibold"
            >
              Create an account
            </Link>
          </p>
        </div>

        {/* Trust Badges */}
        <div className="mt-6 flex items-center justify-center space-x-6 text-xs text-gray-500">
          <div className="flex items-center">
            <IconLockFilled size={14} className="mr-1" />
            SSL Secured
          </div>
          <div className="flex items-center">
            <IconUsers size={14} className="mr-1" />
            50K+ Users
          </div>
          <div className="flex items-center">
            <IconStarFilled size={14} className="mr-1" />
            4.9 Rating
          </div>
        </div>
      </div>
    </div>
  );
}
