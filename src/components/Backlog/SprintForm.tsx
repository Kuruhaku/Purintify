import { useForm } from "react-hook-form";
import type { SprintFormVal } from "../../types/Index";
import { Modal, ModalActions } from "./Modal";
import { inputClass, InputField } from "../Login/InputField";
import { primaryBtn, secondaryBtn } from "./CompleteSprintForm";

interface SprintFormProps {
  title: string;
  submitLabel: string;
  pendingLabel: string;
  defaultValues?: SprintFormVal;
  requireDirty?: boolean;
  isPending: boolean;
  errorMessage?: string;
  onSubmit: (data: SprintFormVal) => void;
  onClose: () => void;
}

export default function SprintForm({
  title,
  submitLabel,
  pendingLabel,
  defaultValues,
  requireDirty = false,
  isPending,
  errorMessage,
  onSubmit,
  onClose,
}: SprintFormProps) {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isDirty },
  } = useForm<SprintFormVal>({ defaultValues });

  return (
    <Modal title={title} onClose={onClose} size="lg">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InputField id="startDate" label="Start Date" error={errors.startDate?.message}>
            <input
              id="startDate"
              type="date"
              {...register("startDate", { required: "Pick a start date" })}
              className={`${inputClass} min-h-11`}
            />
          </InputField>

          <InputField id="endDate" label="End Date" error={errors.endDate?.message}>
            <input
              id="endDate"
              type="date"
              {...register("endDate", {
                required: "Pick an end date",
                validate: (end) => {
                  const start = getValues("startDate");
                  return !start || end >= start || "End date can't be before the start date";
                },
              })}
              className={`${inputClass} min-h-11`}
            />
          </InputField>
        </div>

        <InputField id="goal" label="Sprint goal">
          <textarea
            id="goal"
            rows={3}
            {...register("goal")}
            placeholder="What's the focus of this sprint?"
            className={`${inputClass} resize-none`}
          />
        </InputField>

        {errorMessage && (
          <p role="alert" className="text-semantic-error text-body-sm">
            {errorMessage}
          </p>
        )}

        <ModalActions>
          <button type="button" onClick={onClose} className={secondaryBtn}>
            Cancel
          </button>
          <button type="submit" disabled={isPending || (requireDirty && !isDirty)} className={primaryBtn}>
            {isPending ? pendingLabel : submitLabel}
          </button>
        </ModalActions>
      </form>
    </Modal>
  );
}
