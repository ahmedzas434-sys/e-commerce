import {
  IconBuilding,
  IconHome,
  IconMapPin,
  IconMapPinFilled,
  IconPhone,
  IconPlus,
} from "@tabler/icons-react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import Input from "@/shared/components/ui/Input";
import Skeleton from "@/shared/components/ui/Skeleton";
import type { Address } from "@/shared/types/address";
import type { NewAddress } from "../schema/checkoutSchema";
import ChoiceCard from "./ChoiceCard";
import FormCard from "./FormCard";

/** The id that means "a new address". */
export const NEW_ADDRESS = "new";

type Props = {
  addresses: Address[];
  isLoading: boolean;
  error?: string;
  onRetry: () => void;
  selectedId: string;
  onSelect: (id: string) => void;
  register: UseFormRegister<NewAddress>;
  fieldErrors: FieldErrors<NewAddress>;
};

export default function ShippingCard({
  addresses,
  isLoading,
  error,
  onRetry,
  selectedId,
  onSelect,
  register,
  fieldErrors,
}: Props) {
  return (
    <FormCard icon={<IconMapPinFilled size={20} />} title="Shipping Address">
      {isLoading && (
        <div className="space-y-3">
          <Skeleton className="h-19" />
          <Skeleton className="h-19" />
        </div>
      )}

      {error && (
        <p role="alert" className="mb-4 text-sm">
          We couldn&apos;t load your saved addresses.{" "}
          <button
            type="button"
            onClick={onRetry}
            className="text-primary-600 font-medium underline"
          >
            Try again
          </button>
        </p>
      )}

      {addresses.length > 0 && (
        <div className="space-y-3">
          {addresses.map(({ _id, name, details, city, phone }) => (
            <ChoiceCard
              key={_id}
              name="address"
              isChecked={selectedId === _id}
              onSelect={() => onSelect(_id)}
              icon={<IconMapPin size={20} />}
              title={name || city}
              text={`${details}, ${city} · ${phone}`}
            />
          ))}
          <ChoiceCard
            name="address"
            isChecked={selectedId === NEW_ADDRESS}
            onSelect={() => onSelect(NEW_ADDRESS)}
            icon={<IconPlus size={20} />}
            title="Use a new address"
            text="Deliver to another place"
          />
        </div>
      )}

      {!isLoading && selectedId === NEW_ADDRESS && (
        <div className={`space-y-5 ${addresses.length > 0 ? "mt-6" : ""}`}>
          <Input
            label="Address"
            placeholder="Street, building and flat"
            autoComplete="address-line1"
            icon={<IconHome size={20} />}
            error={fieldErrors.details?.message}
            {...register("details")}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Input
              label="City"
              placeholder="Cairo"
              autoComplete="address-level2"
              icon={<IconBuilding size={20} />}
              error={fieldErrors.city?.message}
              {...register("city")}
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="01012345678"
              autoComplete="tel-national"
              icon={<IconPhone size={20} />}
              error={fieldErrors.phone?.message}
              {...register("phone")}
            />
          </div>
          <label className="flex w-fit cursor-pointer items-center gap-3 text-sm">
            <input
              type="checkbox"
              className="accent-primary-600 size-4"
              {...register("saveAddress")}
            />
            Save this address
          </label>
        </div>
      )}
    </FormCard>
  );
}
