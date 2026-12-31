import type { ReactNode, Ref } from "react";
import { confirmMotion } from "@/shared/components/motion/timings";
import Button from "./Button";

type Props = {
  /** Open it with ref.current.showModal(). */
  ref: Ref<HTMLDialogElement>;
  icon: ReactNode;
  title: string;
  text: string;
  cancelLabel: string;
  confirmLabel: string;
  onConfirm: () => void;
};

/** Asks before something is deleted, in a native <dialog>. */
export default function ConfirmDialog({
  ref,
  icon,
  title,
  text,
  cancelLabel,
  confirmLabel,
  onConfirm,
}: Props) {
  return (
    <dialog
      ref={ref}
      aria-label={title}
      // The panel fills the dialog, so a click on the dialog itself can only
      // come from the overlay.
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className={`text-body m-auto w-md max-w-[calc(100vw-2rem)] rounded-2xl bg-white shadow-2xl backdrop:bg-black/50 ${confirmMotion}`}
    >
      {/* method="dialog": the browser closes the dialog after both buttons. */}
      <form method="dialog" className="p-6 text-center">
        <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-red-50 text-red-500">
          {icon}
        </span>
        <h2 className="text-navy mt-4 text-2xl font-bold">{title}</h2>
        <p className="text-muted mt-2 text-sm wrap-anywhere">{text}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Button type="submit" variant="outline">
            {cancelLabel}
          </Button>
          <Button
            type="submit"
            variant="red"
            onClick={(event) => {
              // While it fades out it is already closed, so the second click
              // of a double click must not confirm again.
              if (event.currentTarget.closest("dialog")?.open) onConfirm();
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
