import {
  IconBuildingFactory2,
  IconMapPinFilled,
  IconPencilFilled,
  IconPhoneFilled,
  IconTrashFilled,
} from "@tabler/icons-react";
import { useRef } from "react";
import { PressButton } from "@/shared/components/motion/Press";
import ConfirmDialog from "@/shared/components/ui/ConfirmDialog";
import type { Address } from "@/shared/types/address";
import { useDeleteAddress } from "../hooks/useAddressMutation";

/** The boxes of the card. AddressCardSkeleton uses them too. */
export const addressCard = {
  card: "flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm",
  details: "min-w-0 grow text-sm",
  name: "text-base font-bold",
  street: "mt-1",
  contact: "mt-3 flex flex-wrap gap-x-4 gap-y-1",
  buttons: "flex shrink-0 gap-2",
  button: "size-9 rounded-lg",
};

export const addressIcon = (
  <span className="bg-primary-50 text-primary-600 flex size-11 shrink-0 items-center justify-center rounded-xl">
    <IconMapPinFilled size={22} />
  </span>
);

const grayButton = `flex items-center justify-center bg-gray-100 text-gray-600 transition-colors motion-safe:disabled:animate-pulse disabled:cursor-not-allowed ${addressCard.button}`;

type Props = { address: Address; onEdit: () => void };

export default function AddressCard({ address, onEdit }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const deleteAddress = useDeleteAddress();
  const { _id, name, details, city, phone } = address;
  const label = name || city;

  return (
    <li className={addressCard.card}>
      {addressIcon}

      <div className={`wrap-anywhere ${addressCard.details}`}>
        <h3 className={`text-navy ${addressCard.name}`}>{label}</h3>
        <p className={`text-gray-600 ${addressCard.street}`}>{details}</p>
        <div className={`text-muted ${addressCard.contact}`}>
          <p className="flex items-center gap-1.5">
            <IconPhoneFilled size={14} className="shrink-0" />
            {phone}
          </p>
          <p className="flex items-center gap-1.5">
            <IconBuildingFactory2 size={16} className="shrink-0" />
            {city}
          </p>
        </div>
        {deleteAddress.isError && (
          <p role="alert" className="mt-3 text-red-600">
            {deleteAddress.error.message}
          </p>
        )}
      </div>

      <div className={addressCard.buttons}>
        <PressButton
          type="button"
          aria-haspopup="dialog"
          aria-label={`Edit the address ${label}`}
          disabled={deleteAddress.isPending}
          onClick={onEdit}
          className={`${grayButton} hover:bg-primary-50 hover:text-primary-600`}
        >
          <IconPencilFilled size={18} />
        </PressButton>
        <PressButton
          type="button"
          aria-haspopup="dialog"
          aria-label={`Delete the address ${label}`}
          aria-busy={deleteAddress.isPending}
          disabled={deleteAddress.isPending}
          onClick={() => dialogRef.current?.showModal()}
          className={`${grayButton} hover:bg-red-50 hover:text-red-600`}
        >
          <IconTrashFilled size={18} />
        </PressButton>
      </div>

      <ConfirmDialog
        ref={dialogRef}
        icon={<IconTrashFilled size={40} />}
        title="Delete This Address?"
        text={`"${label}: ${details}" will be removed from your account.`}
        cancelLabel="Keep It"
        confirmLabel="Yes, Delete"
        onConfirm={() => deleteAddress.mutate(_id)}
      />
    </li>
  );
}
