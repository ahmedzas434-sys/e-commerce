"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { IconHeadsetFilled, IconLocationFilled } from "@tabler/icons-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import Button from "@/shared/components/ui/Button";
import Input from "@/shared/components/ui/Input";
import { useAppSelector } from "@/shared/store/hooks";
import { contactSchema, SUBJECTS } from "../schema/contactSchema";

const label = "text-body mb-2 block text-sm";
// The look of the shared Input, for the two fields that are not an <input>.
const field =
  "text-navy placeholder:text-muted focus:ring-primary-100 w-full rounded-xl border bg-white px-4 py-3 transition-colors focus:ring-2 focus:outline-none";
const getBorder = (hasError: boolean) =>
  hasError ? "border-red-500" : "border-line focus:border-primary-600";

/** The API has no contact request, so nothing is sent and we say so. */
export default function ContactForm() {
  const user = useAppSelector((state) => state.auth.user);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    // Filled in for a signed-in user, who can still change both.
    defaultValues: {
      name: user?.name ?? "",
      email: user?.email ?? "",
      subject: "",
      message: "",
    },
    resolver: zodResolver(contactSchema),
  });

  function handleValid() {
    toast.info("Contact form: coming soon", {
      description: "This is a demo store. Your message was not sent.",
    });
  }

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="bg-primary-50 text-primary-600 flex size-12 shrink-0 items-center justify-center rounded-xl">
          <IconHeadsetFilled size={20} />
        </span>
        <div>
          <h2 className="text-navy text-xl font-bold sm:text-2xl">
            Send us a Message
          </h2>
          <p className="text-muted text-sm">
            This is a demo form. Your message is not sent.
          </p>
        </div>
      </div>

      <form
        // Before the scripts arrive the browser sends the form itself. With
        // "post" it does not write the fields in the address.
        method="post"
        className="space-y-5 [&_label]:font-medium"
        // Our Zod messages, not the pop-ups of the browser.
        noValidate
        onSubmit={handleSubmit(handleValid)}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Full Name"
            autoComplete="name"
            placeholder="John Doe"
            error={errors.name?.message}
            {...register("name")}
          />
          <Input
            label="Email Address"
            type="email"
            autoComplete="email"
            placeholder="john@example.com"
            error={errors.email?.message}
            {...register("email")}
          />
        </div>

        <div>
          <label htmlFor="subject" className={label}>
            Subject
          </label>
          <select
            id="subject"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject && "subject-error"}
            className={`${field} ${getBorder(Boolean(errors.subject))}`}
            {...register("subject")}
          >
            <option value="">Select a subject</option>
            {SUBJECTS.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>
          {errors.subject && (
            <p id="subject-error" className="mt-1 text-sm text-red-600">
              {errors.subject.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="message" className={label}>
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            placeholder="How can we help you?"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message && "message-error"}
            className={`${field} block resize-none ${getBorder(Boolean(errors.message))}`}
            {...register("message")}
          />
          {errors.message && (
            <p id="message-error" className="mt-1 text-sm text-red-600">
              {errors.message.message}
            </p>
          )}
        </div>

        <Button type="submit" className="mt-1 h-13 w-full px-8! sm:w-auto">
          <IconLocationFilled size={20} />
          Send Message
        </Button>
      </form>
    </section>
  );
}
