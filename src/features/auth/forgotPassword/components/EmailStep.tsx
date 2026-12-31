import { zodResolver } from "@hookform/resolvers/zod";
import { IconArrowLeft, IconMailFilled } from "@tabler/icons-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import Button from "@/shared/components/ui/Button";
import Input from "@/shared/components/ui/Input";
import { ROUTES } from "@/shared/utils/routes";
import { emailFormSchema } from "../schema/forgotPasswordSchema";

type Props = {
  /** Filled when the user comes back from step 2. */
  initialEmail: string;
  isSending: boolean;
  errorMessage?: string;
  onSubmit: (email: string) => void;
};

export default function EmailStep({
  initialEmail,
  isSending,
  errorMessage,
  onSubmit,
}: Props) {
  const {
    formState: { errors },
    register,
    handleSubmit,
  } = useForm({
    defaultValues: { email: initialEmail },
    resolver: zodResolver(emailFormSchema),
  });

  return (
    <>
      <form
        // Before the scripts arrive the browser sends the form itself. With
        // "post" it does not write the fields in the address.
        method="post"
        className="space-y-6"
        // Our Zod messages, not the pop-ups of the browser.
        noValidate
        onSubmit={handleSubmit(({ email }) => onSubmit(email))}
      >
        <Input
          label="Email Address"
          type="email"
          autoComplete="email"
          placeholder="Enter your email address"
          icon={<IconMailFilled size={20} />}
          className="border-2"
          // Coming back from step 2, the keyboard continues here.
          autoFocus={initialEmail !== ""}
          error={errors.email?.message}
          {...register("email")}
        />

        {errorMessage && (
          <p role="alert" className="text-sm wrap-anywhere text-red-600">
            {errorMessage}
          </p>
        )}

        <Button
          type="submit"
          isLoading={isSending}
          loadingText="Sending..."
          className="w-full text-lg shadow-lg"
        >
          Send Reset Code
        </Button>
      </form>

      <p className="mt-6 text-center">
        <Link
          href={ROUTES.login}
          className="text-primary-600 hover:text-primary-700 inline-flex items-center gap-2 text-sm font-medium"
        >
          <IconArrowLeft size={18} />
          Back to Sign In
        </Link>
      </p>
    </>
  );
}
