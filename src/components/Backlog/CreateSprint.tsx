import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import type { SprintFormVal } from "../../types/Index";
import { useCreateSprint } from "../../hooks/useProjectQueries";

interface createSprintProps {
  projectId: number;
  boardId: number;
  onClose: () => void;
}

export default function CreateSprintForm({ projectId, boardId, onClose }: createSprintProps) {
  const createSprint = useCreateSprint(projectId, boardId);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<SprintFormVal>();

  function handleCreate(data: SprintFormVal) {
    createSprint.mutate(data, { onSuccess: onClose });
  }

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/70">
      <form onSubmit={handleSubmit(handleCreate)} className="bg-canvas border-hairline w-200 rounded-lg p-8">
        <div className="flex items-start justify-between">
          <h1 className="font-display text-display-sm text-ink font-semibold">Start Sprint</h1>
          <button
            onClick={onClose}
            className="border-hairline text-muted hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-body-sm text-muted mt-2"></p>

        <div className="mt-6 flex flex-col gap-5">
          <div>
            <label htmlFor="startDate" className="text-body-sm text-ink mb-1.5 block font-medium">
              Start Date
            </label>
            <input
              id="startDate"
              type="date"
              {...register("startDate", { required: true })}
              className="font-body text-body-sm text-ink bg-canvas-soft border-hairline hover:border-hairline-strong focus:border-primary px- w-full rounded-md border p-2 transition-colors duration-200 outline-none"
            />
          </div>

          <div>
            <label htmlFor="endDate" className="text-body-sm text-ink mb-1.5 block font-medium">
              End Date
            </label>
            <input
              id="endDate"
              type="date"
              {...register("endDate", { required: true })}
              className="font-body text-body-sm text-ink bg-canvas-soft border-hairline hover:border-hairline-strong focus:border-primary px- w-full rounded-md border p-2 transition-colors duration-200 outline-none"
            />
          </div>

          <div>
            <label htmlFor="goal" className="text-body-sm text-ink mb-1.5 block font-medium">
              Sprint goal
            </label>
            <textarea
              id="goal"
              rows={3}
              {...register("goal")}
              placeholder="What's the focus of this sprint?"
              className="font-body text-body-sm text-ink placeholder-muted bg-canvas-soft border-hairline hover:border-hairline-strong focus:border-primary w-full resize-none overflow-auto rounded-md border px-3 py-2 transition-colors duration-200 outline-none"
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button
            onClick={onClose}
            type="button"
            className="border-hairline text-ink hover:bg-canvas-soft text-body-sm rounded-md border px-4 py-2 font-medium transition-normal hover:-translate-y-px"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-primary text-body-sm rounded-md px-4 py-2 font-medium text-white transition-normal hover:-translate-y-px hover:opacity-90 disabled:opacity-50 disabled:hover:translate-y-0"
          >
            Start Sprint
          </button>
        </div>
      </form>
    </div>
  );
}
