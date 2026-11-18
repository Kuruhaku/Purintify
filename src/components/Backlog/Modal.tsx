import { X } from "lucide-react";
import { useEffect, useId, type ReactNode } from "react";

interface ModalOverlayProps {
  onClose: () => void;
  closeOnBackdrop?: boolean;
  children: ReactNode;
}

interface ModalProps {
  title: string;
  onClose: () => void;
  size?: keyof typeof sizes;
  children: ReactNode;
}

const sizes = {
  md: "sm:max-w-140",
  lg: "sm:max-w-200",
} as const;

export function ModalOverlay({ onClose, closeOnBackdrop = false, children }: ModalOverlayProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-20 overflow-y-auto bg-black/70">
      <div
        className="flex min-h-full items-end justify-center sm:items-center sm:p-4"
        onClick={closeOnBackdrop ? (e) => e.target === e.currentTarget && onClose() : undefined}
      >
        {children}
      </div>
    </div>
  );
}

export function Modal({ title, onClose, size = "md", children }: ModalProps) {
  const titleId = useId();

  return (
    <ModalOverlay onClose={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`bg-canvas border-hairline max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:rounded-lg sm:p-8 ${sizes[size]}`}
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id={titleId} className="font-display text-display-sm text-ink font-semibold">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="border-hairline text-muted hover:bg-canvas-soft hover:text-ink shrink-0 rounded-md border p-2.5 transition-normal sm:p-2"
          >
            <X size={16} />
          </button>
        </div>
        {children}
      </div>
    </ModalOverlay>
  );
}
export function ModalActions({ children }: { children: ReactNode }) {
  return <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">{children}</div>;
}
