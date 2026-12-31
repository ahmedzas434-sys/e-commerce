import {
  IconBuildingFactory2,
  IconMapPinFilled,
  IconPencilFilled,
  IconPhoneFilled,
  IconTrashFilled,
} from "@tabler/icons-react";
import { useRef } from "react";
import ConfirmDialog from "@/shared/components/ui/ConfirmDialog";
import type { Address } from "@/shared/types/address";
import { useDeleteAddress } from "../hooks/useAddressMutation";

const grayButton =
  "flex size-9 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors disabled:animate-pulse disabled:cursor-not-allowed";

type Props = { address: Address; onEdit: () => void };

export default function AddressCard({ address, onEdit }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const deleteAddress = useDeleteAddress();
  const { _id, name, details, city, phone } = address;
  const label = name || city;

  return (
    <li className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <span className="bg-primary-50 text-primary-600 flex size-11 shrink-0 items-center justify-center rounded-xl">
        <IconMapPinFilled size={22} />
      </span>

      <div className="min-w-0 grow text-sm wrap-anywhere">
        <h3 className="text-navy text-base font-bold">{label}</h3>
        <p className="mt-1 text-gray-600">{details}</p>
        <div className="text-muted mt-3 flex flex-wrap gap-x-4 gap-y-1">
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

      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`Edit the address ${label}`}
          disabled={deleteAddress.isPending}
          onClick={onEdit}
          className={`${grayButton} hover:bg-primary-50 hover:text-primary-600`}
        >
          <IconPencilFilled size={18} />
        </button>
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`Delete the address ${label}`}
          aria-busy={deleteAddress.isPending}
          disabled={deleteAddress.isPending}
          onClick={() => dialogRef.current?.showModal()}
          className={`${grayButton} hover:bg-red-50 hover:text-red-600`}
        >
          <IconTrashFilled size={18} />
        </button>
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
