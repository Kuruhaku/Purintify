import { useState } from "react";
import { useForm } from "react-hook-form";
import { Pencil, Check, X } from "lucide-react";
import type { ProfileFormVals } from "../../types/Index";
import { inputClass, InputField, labelClass } from "../Login/InputField";

interface ProfileProps {
  currentUser: {
    id: number;
    displayName: string;
    username: string;
    email: string;
    avatarColor: string;
    initials: string;
  };
  onSave: (data: ProfileFormVals) => void;
}

const PALETTE = [
  "#EF4444",
  "#F97316",
  "#F59E0B",
  "#84CC16",
  "#22C55E",
  "#10B981",
  "#14B8A6",
  "#06B6D4",
  "#3B82F6",
  "#6366F1",
  "#8B5CF6",
  "#A855F7",
  "#D946EF",
  "#EC4899",
  "#64748B",
  "#78716C",
];

const actionBtn =
  "text-body-sm transition-normal flex min-h-11 items-center justify-center gap-1.5 rounded-md px-4 py-2 font-medium sm:min-h-0";

export default function ProfileSettings({ currentUser, onSave }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { isDirty, errors },
  } = useForm<ProfileFormVals>({
    defaultValues: {
      id: currentUser.id,
      username: currentUser.username,
      displayName: currentUser.displayName,
      avatarColor: currentUser.avatarColor,
    },
  });

  const selectedColor = watch("avatarColor");

  function handleCancel() {
    reset();
    setIsEditing(false);
  }

  function onSubmit(data: ProfileFormVals) {
    onSave(data);
    reset(data);
    setIsEditing(false);
  }

  return (
    <section className="mx-auto max-w-2xl py-10">
      <h1 className="font-display text-display-md text-ink mb-4 font-bold sm:mb-6">Account</h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="border-hairline bg-surface-card rounded-lg border p-4 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-4">
              <div
                className="text-title-sm flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-semibold text-white transition-colors sm:h-16 sm:w-16"
                style={{ backgroundColor: selectedColor }}
              >
                {currentUser.initials}
              </div>

              <div className="min-w-0">
                <p className="text-ink text-title-sm truncate font-medium">{currentUser.displayName}</p>
                <p className="text-muted text-body-sm truncate">{currentUser.email}</p>
              </div>
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className={`${actionBtn} border-hairline text-ink hover:bg-canvas-soft w-full border sm:w-auto`}
              >
                <Pencil size={14} />
                Edit
              </button>
            )}
          </div>

          {isEditing && (
            <div className="mt-6 flex flex-col gap-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
                <InputField id="username" label="Username" error={errors.username?.message}>
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    {...register("username", { required: "Enter a username" })}
                    className={inputClass}
                  />
                </InputField>

                <InputField id="displayName" label="Display name" error={errors.displayName?.message}>
                  <input
                    id="displayName"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="done"
                    {...register("displayName", { required: "Enter a display name" })}
                    className={inputClass}
                  />
                </InputField>
              </div>

              <div>
                <span className={`${labelClass} mb-2 block`}>Avatar color</span>
                <div className="flex flex-wrap gap-2.5 sm:gap-2">
                  {PALETTE.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setValue("avatarColor", color, { shouldDirty: true })}
                      style={{ backgroundColor: color }}
                      className={`h-9 w-9 rounded-full transition-normal sm:h-8 sm:w-8 ${
                        selectedColor === color ? "ring-primary ring-2 ring-offset-2" : "hover:opacity-80"
                      }`}
                      aria-pressed={selectedColor === color}
                      aria-label={color}
                    />
                  ))}
                </div>
              </div>

              <div className="border-hairline flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleCancel}
                  className={`${actionBtn} border-hairline text-ink hover:bg-canvas-soft border`}
                >
                  <X size={14} /> Cancel
                </button>

                <button
                  type="submit"
                  disabled={!isDirty}
                  className={`${actionBtn} bg-primary text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50`}
                >
                  <Check size={14} />
                  Save changes
                </button>
              </div>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}
