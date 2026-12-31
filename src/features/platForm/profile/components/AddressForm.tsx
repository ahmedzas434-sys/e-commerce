import { zodResolver } from "@hookform/resolvers/zod";
import type { SubmitEvent } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";
import Button from "@/shared/components/ui/Button";
import Input from "@/shared/components/ui/Input";
import {
  savedAddressSchema,
  type SavedAddress,
} from "@/shared/schemas/addressSchema";
import type { Address } from "@/shared/types/address";
import { useSaveAddress } from "../hooks/useAddressMutation";

// The name is locked while editing, so its old value is always fine.
const editSchema = savedAddressSchema.extend({ name: z.string() });

type Props = {
  /** The address to change, or null for a new one. */
  address: Address | null;
  onClose: () => void;
};

export default function AddressForm({ address, onClose }: Props) {
  const saveAddress = useSaveAddress(address?._id);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SavedAddress>({
    defaultValues: {
      name: address?.name ?? "",
      details: address?.details ?? "",
      city: address?.city ?? "",
      phone: address?.phone ?? "",
    },
    resolver: zodResolver(address ? editSchema : savedAddressSchema),
  });

  function handleForm(event: SubmitEvent<HTMLFormElement>) {
    // Checks the fields first, and saves only when they are correct.
    handleSubmit((values) => saveAddress.save(values, onClose))(event);
  }

  return (
    <form
      // Before the scripts arrive the browser sends the form itself. With
      // "post" it does not write the fields in the address.
      method="post"
      className="space-y-5 [&_label]:font-medium"
      // Our Zod messages, not the pop-ups of the browser.
      noValidate
      onSubmit={handleForm}
    >
      {address ? (
        <Input
          label="Address Name"
          value={address.name}
          disabled
          hint="The name can't be changed."
          className="disabled:bg-soft disabled:text-muted disabled:cursor-not-allowed"
        />
      ) : (
        <Input
          label="Address Name"
          placeholder="Home, Work..."
          error={errors.name?.message}
          {...register("name")}
        />
      )}
      <Input
        label="Address"
        placeholder="Street, building and flat"
        autoComplete="address-line1"
        error={errors.details?.message}
        {...register("details")}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Phone Number"
          type="tel"
          placeholder="01xxxxxxxxx"
          autoComplete="tel-national"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <Input
          label="City"
          placeholder="Cairo"
          autoComplete="address-level2"
          error={errors.city?.message}
          {...register("city")}
        />
      </div>

      {saveAddress.isError && (
        <p role="alert" className="text-sm wrap-anywhere text-red-600">
          {saveAddress.error.message}
        </p>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <Button
          variant="outline"
          onClick={onClose}
          disabled={saveAddress.isPending}
        >
          Cancel
        </Button>
        <Button type="submit" isLoading={saveAddress.isPending}>
          {address ? "Save Changes" : "Save Address"}
        </Button>
      </div>
    </form>
  );
}
