import { useEffect, useRef } from "react";
import { AlertTriangle, X } from "lucide-react";

export default function ConfirmDialog({
  open,
  title = "Are you sure?",
  message,
  confirmText = "Confirm",
  cancelText = "Go Back",
  onConfirm,
  onClose
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (open && !dialog.open) {
      dialog.showModal();
    }

    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto w-[calc(100%-32px)] max-w-md rounded-2xl border border-forest/10 bg-white p-7 text-forest shadow-2xl backdrop:bg-black/50"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close dialog"
        className="absolute right-4 top-4 text-forest/60 hover:text-forest"
      >
        <X size={22} />
      </button>

      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-600">
        <AlertTriangle size={30} />
      </div>

      <h2
        id="confirm-dialog-title"
        className="text-center font-heading text-3xl font-semibold"
      >
        {title}
      </h2>

      <p className="mt-4 text-center text-sm leading-7 text-forest/65">
        {message}
      </p>

      <div className="mt-7 grid grid-cols-2 gap-3">

        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="rounded-lg border border-forest/20 px-4 py-3 text-sm font-medium text-forest hover:bg-ivory"
        >
          {cancelText}
        </button>

        <button
          type="button"
          onClick={onConfirm}
          className="rounded-lg bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700"
        >
          {confirmText}
        </button>

      </div>
    </dialog>
  );
}