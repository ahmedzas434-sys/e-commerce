"use client";

import { IconMapPin, IconPlus } from "@tabler/icons-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Button from "@/shared/components/ui/Button";
import EmptyState from "@/shared/components/ui/EmptyState";
import ErrorState from "@/shared/components/ui/ErrorState";
import { useAddresses } from "@/shared/hooks/useAddresses";
import type { Address } from "@/shared/types/address";
import AddressCard from "../components/AddressCard";
import AddressCardSkeleton from "../components/AddressCardSkeleton";
import AddressDialog from "../components/AddressDialog";
import ProfileHeading from "../components/ProfileHeading";

const grid = "grid gap-4 xl:grid-cols-2";
const SKELETON_COUNT = 4;

export default function AddressesScreen() {
  const addresses = useAddresses();
  const saved = addresses.data?.data;
  const dialogRef = useRef<HTMLDialogElement>(null);
  // The address in the form, or null when the form is for a new one.
  const [editing, setEditing] = useState<Address | null>(null);

  function openForm(address: Address | null) {
    // flushSync: the right form must be ready before the dialog opens, because
    // the browser then puts the cursor in its first field.
    flushSync(() => setEditing(address));
    dialogRef.current?.showModal();
  }

  const addButton = (
    <Button
      aria-haspopup="dialog"
      onClick={() => openForm(null)}
      className="shadow-primary-600/25 h-11 px-5! shadow-lg"
    >
      <IconPlus size={18} />
      Add Address
    </Button>
  );

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <ProfileHeading
          title="My Addresses"
          subtitle="Manage your saved delivery addresses"
        />
        {/* An empty list has the same button in the middle of the page. */}
        {saved?.length !== 0 && addButton}
      </div>

      {addresses.isPending && (
        <>
          <p role="status" className="sr-only">
            Loading your addresses
          </p>
          <div className={grid}>
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <AddressCardSkeleton key={index} />
            ))}
          </div>
        </>
      )}

      {addresses.isError && !saved && (
        <ErrorState
          message={addresses.error.message}
          onRetry={() => addresses.refetch()}
          isRetrying={addresses.isFetching}
        />
      )}

      {saved?.length === 0 && (
        <EmptyState
          icon={<IconMapPin size={36} />}
          title="No addresses yet"
          text="Save an address here, and choose it at checkout."
        >
          {addButton}
        </EmptyState>
      )}

      {saved && saved.length > 0 && (
        <ul className={grid}>
          {saved.map((address) => (
            <AddressCard
              key={address._id}
              address={address}
              onEdit={() => openForm(address)}
            />
          ))}
        </ul>
      )}

      {/* Here and not in the card: a card can disappear while its form is open. */}
      <AddressDialog ref={dialogRef} address={editing} />
    </section>
  );
}
