import { IconShoppingCartX, IconTrashFilled } from "@tabler/icons-react";
import { useRef } from "react";
import Button from "@/shared/components/ui/Button";
import { useClearCart } from "@/shared/hooks/useClearCart";

type Props = { isSaving: boolean };

/** Asks first, in a native <dialog> like the mobile menu. */
export default function ClearCartButton({ isSaving }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const clearCart = useClearCart();
  const close = () => dialogRef.current?.close();

  function confirm() {
    close();
    clearCart.mutate(undefined);
  }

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

      <dialog
        ref={dialogRef}
        aria-labelledby="clear-cart-title"
        aria-describedby="clear-cart-text"
        // The panel fills the dialog, so a click on the dialog itself can only
        // come from the overlay.
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className="text-body m-auto w-md max-w-[calc(100vw-2rem)] rounded-2xl bg-white shadow-2xl backdrop:bg-black/50"
      >
        <div className="p-6 text-center">
          <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-red-50 text-red-500">
            <IconShoppingCartX size={40} />
          </span>
          <h2
            id="clear-cart-title"
            className="text-navy mt-4 text-2xl font-bold"
          >
            Clear Your Cart?
          </h2>
          <p id="clear-cart-text" className="text-muted mt-2 text-sm">
            All items will be removed from your cart. This action cannot be
            undone.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Button variant="outline" onClick={close}>
              Keep Shopping
            </Button>
            <Button variant="red" onClick={confirm}>
              Yes, Clear All
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
