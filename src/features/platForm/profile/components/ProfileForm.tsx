import { zodResolver } from "@hookform/resolvers/zod";
import { IconDeviceFloppyFilled } from "@tabler/icons-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import Button from "@/shared/components/ui/Button";
import Input, { InputSkeleton } from "@/shared/components/ui/Input";
import { useUpdateProfile } from "../hooks/useUpdateProfile";
import {
  profileSchema,
  type Profile,
  type ProfileChanges,
} from "../schema/profileSchema";

const labels = {
  name: "Full Name",
  email: "Email Address",
  phone: "Phone Number",
};
const saveButton = "shadow-primary-600/25 mt-4 shadow-lg";
const saveText = (
  <>
    <IconDeviceFloppyFilled size={20} />
    Save Changes
  </>
);

/** The same form with gray fields, while the profile is loading. */
export function ProfileFormSkeleton() {
  return (
    <div className="space-y-5 [&_p]:font-medium">
      <span role="status" className="sr-only">
        Loading your details
      </span>
      <InputSkeleton label={labels.name} />
      <InputSkeleton label={labels.email} />
      <InputSkeleton label={labels.phone} />
      <Button disabled className={saveButton}>
        {saveText}
      </Button>
    </div>
  );
}

type Props = { profile: Profile };

export default function ProfileForm({ profile }: Props) {
  const update = useUpdateProfile();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Profile>({
    // After saving, the new profile comes in here and fills the form again.
    values: profile,
    resolver: zodResolver(profileSchema),
  });

  function save({ name, email, phone }: Profile) {
    // The API refuses an email that is already registered, even the user's
    // own. So we send only what is different.
    const changes: ProfileChanges = {};
    if (name !== profile.name) changes.name = name;
    if (email !== profile.email) changes.email = email;
    if (phone !== profile.phone) changes.phone = phone;

    if (Object.keys(changes).length === 0) {
      toast.info("There is nothing new to save.");
      return;
    }
    update.mutate(changes);
  }

  return (
    <form
      className="space-y-5 [&_label]:font-medium"
      // Our Zod messages, not the pop-ups of the browser.
      noValidate
      onSubmit={handleSubmit(save)}
    >
      <Input
        label={labels.name}
        autoComplete="name"
        placeholder="Enter your name"
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        label={labels.email}
        type="email"
        autoComplete="email"
        placeholder="Enter your email"
        error={errors.email?.message}
        {...register("email")}
      />
      <Input
        label={labels.phone}
        type="tel"
        autoComplete="tel-national"
        placeholder="01xxxxxxxxx"
        error={errors.phone?.message}
        {...register("phone")}
      />

      {update.isError && (
        <p role="alert" className="text-sm wrap-anywhere text-red-600">
          {update.error.message}
        </p>
      )}

      <Button type="submit" isLoading={update.isPending} className={saveButton}>
        {saveText}
      </Button>
    </form>
  );
}
