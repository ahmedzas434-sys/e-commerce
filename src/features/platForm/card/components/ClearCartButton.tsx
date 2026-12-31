import { IconShoppingCartX, IconTrashFilled } from "@tabler/icons-react";
import { useRef } from "react";
import ConfirmDialog from "@/shared/components/ui/ConfirmDialog";
import { useClearCart } from "@/shared/hooks/useClearCart";

type Props = { isSaving: boolean };

/** Asks before it empties the cart. */
export default function ClearCartButton({ isSaving }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const clearCart = useClearCart();

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        disabled={isSaving}
        onClick={() => dialogRef.current?.showModal()}
        className="text-muted flex items-center gap-2 text-sm font-medium transition-colors hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <IconTrashFilled size={16} />
        {clearCart.isPending ? "Clearing..." : "Clear Cart"}
      </button>

      <ConfirmDialog
        ref={dialogRef}
        icon={<IconShoppingCartX size={40} />}
        title="Clear Your Cart?"
        text="All items will be removed from your cart. This action cannot be undone."
        cancelLabel="Keep Shopping"
        confirmLabel="Yes, Clear All"
        onConfirm={() => clearCart.mutate(undefined)}
      />
    </>
  );
}
