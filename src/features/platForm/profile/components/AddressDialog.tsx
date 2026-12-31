import { useState, type RefObject } from "react";
import type { Address } from "@/shared/types/address";
import AddressForm from "./AddressForm";

type Props = {
  /** Open it with ref.current.showModal(). */
  ref: RefObject<HTMLDialogElement | null>;
  /** The address to change, or null for a new one. */
  address: Address | null;
};

/** The form for a new or a saved address, in a native <dialog>. */
export default function AddressDialog({ ref, address }: Props) {
  // A new key makes React build a new form, so old text never stays in it.
  const [formKey, setFormKey] = useState(0);

  return (
    <dialog
      ref={ref}
      aria-labelledby="address-dialog-title"
      // Runs after every way to close it: Cancel, Escape and saving.
      onClose={() => setFormKey(formKey + 1)}
      className="text-body m-auto w-lg max-w-[calc(100vw-2rem)] rounded-3xl bg-white shadow-2xl backdrop:bg-black/50"
    >
      <div className="p-5 sm:p-8">
        <h2
          id="address-dialog-title"
          className="text-navy mb-6 text-xl font-bold"
        >
          {address ? "Edit Address" : "Add New Address"}
        </h2>
        <AddressForm
          key={`${address?._id}-${formKey}`}
          address={address}
          onClose={() => ref.current?.close()}
        />
      </div>
    </dialog>
  );
}
