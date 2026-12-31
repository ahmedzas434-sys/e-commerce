import { zodResolver } from "@hookform/resolvers/zod";
import { IconLockFilled } from "@tabler/icons-react";
import { useForm } from "react-hook-form";
import Button from "@/shared/components/ui/Button";
import { useChangePassword } from "../hooks/useChangePassword";
import { changePasswordSchema } from "../schema/profileSchema";
import PasswordInput from "./PasswordInput";

export default function ChangePasswordForm() {
  const changePassword = useChangePassword();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { currentPassword: "", password: "", rePassword: "" },
    resolver: zodResolver(changePasswordSchema),
  });

  return (
    <form
      // Before the scripts arrive the browser sends the form itself. With
      // "post" it does not write the fields in the address.
      method="post"
      className="space-y-5 [&_label]:font-medium"
      noValidate
      onSubmit={handleSubmit((values) => changePassword.mutate(values))}
    >
      <PasswordInput
        label="Current Password"
        autoComplete="current-password"
        placeholder="Enter your current password"
        error={errors.currentPassword?.message}
        {...register("currentPassword")}
      />
      <PasswordInput
        label="New Password"
        autoComplete="new-password"
        placeholder="Enter your new password"
        // The rules of passwordSchema.
        hint="Must be at least 8 characters, with an uppercase letter, a lowercase letter, a number and a symbol"
        error={errors.password?.message}
        // Changing the password checks the confirmation again too.
        {...register("password", { deps: ["rePassword"] })}
      />
      <PasswordInput
        label="Confirm New Password"
        autoComplete="new-password"
        placeholder="Confirm your new password"
        error={errors.rePassword?.message}
        {...register("rePassword")}
      />

      {changePassword.isError && (
        <p role="alert" className="text-sm wrap-anywhere text-red-600">
          {changePassword.error.message}
        </p>
      )}

      <Button
        type="submit"
        variant="orange"
        isLoading={changePassword.isPending}
        className="mt-4 shadow-lg shadow-amber-600/25"
      >
        <IconLockFilled size={20} />
        Change Password
      </Button>
    </form>
  );
}
