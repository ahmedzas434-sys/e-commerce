import { IconFilterFilled, IconX } from "@tabler/icons-react";
import { useRef, type ReactNode } from "react";
import { filtersMotion } from "@/shared/components/motion/timings";
import Button from "@/shared/components/ui/Button";

type Props = {
  /** Text of the button at the bottom, for example "Show 5 products". */
  closeLabel: string;
  children: ReactNode;
};

/**
 * The Filters button of small screens, and the panel it opens. A native
 * <dialog>, like the mobile menu, so Escape and the focus work by themselves.
 */
export default function FiltersDialog({ closeLabel, children }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="border-line hover:bg-soft flex h-12 items-center gap-2 rounded-lg border bg-white px-4 text-sm font-medium transition-colors"
      >
        <IconFilterFilled size={16} />
        Filters
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Filters"
        // The panel fills the dialog, so a click on the dialog itself can only
        // come from the overlay.
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className={`text-body m-0 h-dvh max-h-none w-80 max-w-[88vw] bg-white shadow-xl backdrop:bg-black/50 ${filtersMotion}`}
      >
        <div className="min-h-full p-5">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-navy text-lg font-bold">Filters</h2>
            <button
              type="button"
              aria-label="Close filters"
              onClick={close}
              className="flex size-9 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200"
            >
              <IconX size={20} />
            </button>
          </div>
          {children}
          <Button onClick={close} className="mt-3 w-full text-sm">
            {closeLabel}
          </Button>
        </div>
      </dialog>
    </div>
  );
}
