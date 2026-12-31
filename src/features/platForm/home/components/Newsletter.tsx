"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  IconArrowRight,
  IconLeafFilled,
  IconMailFilled,
  IconTagFilled,
  IconTruckFilled,
} from "@tabler/icons-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { PressButton } from "@/shared/components/motion/Press";
import Input from "@/shared/components/ui/Input";
import { newsletterSchema } from "../schema/newsletterSchema";
import AppCard from "./AppCard";

const perks = [
  { label: "Fresh Picks Weekly", Icon: IconLeafFilled },
  { label: "Free Delivery Codes", Icon: IconTruckFilled },
  { label: "Members-Only Deals", Icon: IconTagFilled },
];

export default function Newsletter() {
  const {
    formState: { errors },
    register,
    handleSubmit,
  } = useForm({
    defaultValues: { email: "" },
    resolver: zodResolver(newsletterSchema),
  });

  return (
    <section className="relative overflow-x-clip py-14">
      {/* The soft green glow behind the card. */}
      <div className="pointer-events-none absolute -top-10 right-0 size-80 rounded-full bg-emerald-100/60 blur-3xl" />

      <div className="relative container">
        <div className="grid gap-10 rounded-4xl border border-emerald-100 bg-linear-to-br from-emerald-50 via-white to-emerald-50 p-5 shadow-sm sm:p-10 lg:grid-cols-[1fr_24rem] lg:gap-8 lg:p-14">
          <div className="min-w-0 lg:border-r lg:border-emerald-100 lg:pr-8">
            <div className="flex items-center gap-4">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25">
                <IconMailFilled size={24} />
              </span>
              <div>
                <p className="text-sm font-bold text-emerald-600">NEWSLETTER</p>
                <p className="text-muted text-xs">50,000+ subscribers</p>
              </div>
            </div>

            <h2 className="text-navy mt-6 text-3xl leading-tight font-bold sm:text-4xl sm:leading-tight">
              Get the Freshest Updates{" "}
              <span className="block text-emerald-600">Delivered Free</span>
            </h2>
            <p className="text-muted mt-3 text-lg">
              Weekly recipes, seasonal offers & exclusive member perks.
            </p>

            <ul className="mt-6 flex flex-wrap gap-3">
              {perks.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2.5 text-sm font-medium shadow-sm"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Icon size={14} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>

            <form
              // Before the scripts arrive the browser sends the form itself. With
              // "post" it does not write the fields in the address.
              method="post"
              // Our Zod messages, not the pop-ups of the browser.
              noValidate
              onSubmit={handleSubmit(() =>
                toast.info("Newsletter: coming soon"),
              )}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start"
            >
              <div className="grow">
                <Input
                  label="Email address"
                  hideLabel
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  error={errors.email?.message}
                  className="h-14"
                  {...register("email")}
                />
              </div>
              <PressButton
                type="submit"
                className="flex h-14 items-center justify-center gap-3 rounded-xl bg-linear-to-r from-emerald-600 to-emerald-500 px-8 font-semibold text-white shadow-lg shadow-emerald-500/25 transition-[filter] hover:brightness-95"
              >
                Subscribe
                <IconArrowRight size={18} />
              </PressButton>
            </form>
            <p className="text-muted mt-3 text-xs">
              <span aria-hidden>✨</span> Unsubscribe anytime. No spam, ever.
            </p>
          </div>

          <AppCard />
        </div>
      </div>
    </section>
  );
}
