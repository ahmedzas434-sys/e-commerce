import { zodResolver } from "@hookform/resolvers/zod";
import { IconArrowLeft, IconLockFilled } from "@tabler/icons-react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import Button from "@/shared/components/ui/Button";
import Input from "@/shared/components/ui/Input";
import PasswordStrength from "@/shared/components/ui/PasswordStrength";
import { ROUTES } from "@/shared/utils/routes";
import { resetPasswordSchema } from "../schema/resetPasswordSchema";

type Props = {
  isSaving: boolean;
  errorMessage?: string;
  onSubmit: (newPassword: string) => void;
};

export default function ResetPasswordForm({
  isSaving,
  errorMessage,
  onSubmit,
}: Props) {
  const {
    formState: { errors },
    control,
    register,
    handleSubmit,
  } = useForm({
    defaultValues: { newPassword: "", rePassword: "" },
    resolver: zodResolver(resetPasswordSchema),
  });

  const newPassword = useWatch({ control, name: "newPassword" });

  return (
    <>
      <form
        // Before the scripts arrive the browser sends the form itself. With
        // "post" it does not write the fields in the address.
        method="post"
        className="space-y-6"
        // Our Zod messages, not the pop-ups of the browser.
        noValidate
        onSubmit={handleSubmit((values) => onSubmit(values.newPassword))}
      >
        <div className="space-y-2">
          <Input
            label="New Password"
            type="password"
            autoComplete="new-password"
            placeholder="Create a strong password"
            icon={<IconLockFilled size={20} />}
            className="border-2"
            error={errors.newPassword?.message}
            // Changing the password checks the confirmation again too.
            {...register("newPassword", { deps: ["rePassword"] })}
          />
          <PasswordStrength password={newPassword} />
        </div>

        <Input
          label="Confirm Password"
          type="password"
          autoComplete="new-password"
          placeholder="Confirm your password"
          icon={<IconLockFilled size={20} />}
          className="border-2"
          error={errors.rePassword?.message}
          {...register("rePassword")}
        />

        {errorMessage && (
          <p role="alert" className="text-sm wrap-anywhere text-red-600">
            {errorMessage}
          </p>
        )}

        <Button
          type="submit"
          isLoading={isSaving}
          className="w-full text-lg shadow-lg"
        >
          Reset Password
        </Button>
      </form>

      {/* The way out when the API says the code is no longer good. */}
      <p className="mt-6 text-center">
        <Link
          href={ROUTES.forgotPassword}
          className="text-primary-600 hover:text-primary-700 inline-flex items-center gap-2 text-sm font-medium"
        >
          <IconArrowLeft size={18} />
          Get a new code
        </Link>
      </p>
    </>
  );
}
