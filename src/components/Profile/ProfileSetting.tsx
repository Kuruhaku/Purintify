import { useState } from "react";
import { useForm } from "react-hook-form";
import { Pencil, Check, X } from "lucide-react";
import type { ProfileFormVals } from "../../types/Index";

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

export default function ProfileSettings({ currentUser, onSave }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { isDirty },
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
    setIsEditing(false);
  }

  return (
    <section className="mx-auto max-w-2xl py-10">
      <h1 className="font-display text-display-md text-ink mb-6 font-bold">Account</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="border-hairline bg-surface-card rounded-lg border p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div
                className="text-title-sm flex h-16 w-16 shrink-0 items-center justify-center rounded-full font-semibold text-white transition-colors"
                style={{ backgroundColor: selectedColor }}
              >
                {currentUser.initials}
              </div>

              <div>
                <p className="text-ink text-title-sm font-medium">{currentUser.displayName}</p>
                <p className="text-muted text-body-sm">{currentUser.email}</p>
              </div>
            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="border-hairline text-ink hover:bg-canvas-soft text-body-sm flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-medium transition-normal"
              >
                <Pencil size={14} />
                Edit
              </button>
            )}
          </div>

          {isEditing && (
            <div className="mt-6 flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="username" className="text-body-sm text-ink mb-1.5 block font-medium">
                    Username
                  </label>
                  <input
                    id="username"
                    {...register("username")}
                    className="font-body text-body-sm text-ink bg-canvas-soft border-hairline focus:border-hairline-strong w-full rounded-md border px-3 py-2 outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="displayName" className="text-body-sm text-ink mb-1.5 block font-medium">
                    Display name
                  </label>
                  <input
                    id="displayName"
                    {...register("displayName")}
                    className="font-body text-body-sm text-ink bg-canvas-soft border-hairline focus:border-hairline-strong w-full rounded-md border px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="text-body-sm text-ink mb-2 block font-medium">Avatar color</span>
                <div className="flex flex-wrap gap-2">
                  {PALETTE.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setValue("avatarColor", color, { shouldDirty: true })}
                      style={{ backgroundColor: color }}
                      className={`h-8 w-8 rounded-full transition-normal ${
                        selectedColor === color ? "ring-primary ring-2 ring-offset-2" : "hover:opacity-80"
                      }`}
                      aria-label={color}
                    />
                  ))}
                </div>
              </div>

              <div className="border-hairline flex justify-end gap-3 border-t pt-5">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="border-hairline text-ink hover:bg-canvas-soft text-body-sm flex items-center gap-1.5 rounded-md border px-4 py-2 font-medium transition-normal"
                >
                  <X size={14} /> Cancel
                </button>

                <button
                  type="submit"
                  disabled={!isDirty}
                  className="bg-primary text-body-sm flex items-center gap-1.5 rounded-md px-4 py-2 font-medium text-white transition-normal hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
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
