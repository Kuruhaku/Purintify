import { useCallback, useState, type ReactNode } from "react";
import { ToastContext, type Toast, type ToastVariant } from "./ToastContext";
import { CheckCircle2, XCircle } from "lucide-react";

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, variant: ToastVariant = "success") => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, variant }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div className="pointer-events-none fixed top-4 left-1/2 z-50 flex -translate-x-1/2 flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-2 rounded-md border px-4 py-3 shadow-lg transition-all duration-200 ${
              toast.variant === "success"
                ? "bg-surface-card border-hairline text-ink"
                : "border-red-500/30 bg-red-500/10 text-red-500"
            }`}
          >
            {toast.variant === "success" ? (
              <CheckCircle2 size={18} className="text-green-500" />
            ) : (
              <XCircle size={18} className="text-red-500" />
            )}
            <span className="text-body-sm font-medium">{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
