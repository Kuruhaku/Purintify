import { Eye, EyeOff } from "lucide-react";
import type { ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface InputFieldProps {
  id: string;
  label: string;
  error?: string;
  aside?: ReactNode;
  children: ReactNode;
}

interface PasswordInputProps {
  id: string;
  registration: UseFormRegisterReturn;
  autoComplete: "current-password" | "new-password";
  show: boolean;
  onToggle: () => void;
}

export const labelClass = "text-body-sm text-muted font-medium tracking-wide uppercase";

export const inputClass =
  "font-body text-ink placeholder-muted bg-canvas-soft border-hairline hover:border-hairline-strong " +
  "focus:border-primary w-full rounded-md border px-3 py-2.5 text-base outline-none transition-colors duration-200 sm:text-sm";

export const submitClass =
  "btn-primary mt-2 min-h-11 rounded-md py-2.5 font-medium transition-all duration-200 " +
  "hover:-translate-y-px hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50";

export function InputField({ id, label, error, aside, children }: InputFieldProps) {
  return (
    <div>
      <div className="item-cetner mb-1.5 flex justify-between gap-2">
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
        {aside}
      </div>
      {children}
      {error && (
        <p role="alert" className="text-body-sm text-semantic-error mt-1">
          {error}
        </p>
      )}
    </div>
  );
}

export function PasswordInput({ id, registration, autoComplete, show, onToggle }: PasswordInputProps) {
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? "text" : "password"}
        placeholder="••••••••"
        autoComplete={autoComplete}
        {...registration}
        className={`${inputClass} pr-12`}
      />
      <button
        type="button"
        onClick={onToggle}
        aria-label={show ? "Hide password" : "Show password"}
        className="text-muted hover:text-ink absolute inset-y-0 right-0 flex w-11 items-center justify-center transition-colors duration-200"
      >
        {show ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
