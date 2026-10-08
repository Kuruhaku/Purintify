import { useForm } from "react-hook-form";
import { useCreateBoard, useUpdateBoard } from "../../hooks/useProjectQueries";
import type { BoardFormVal, GetAllBoard } from "../../types/Index";
import { X } from "lucide-react";

interface BoardFormModalProps {
  projectId: number;
  board?: GetAllBoard;
  onClose: () => void;
}

const ProjectTypeOptions = ["Scrum", "Sprint"];

const labelClass = "text-body-sm text-ink mb-1.5 block font-medium";
const inputClass =
  "font-body text-body-sm text-ink placeholder-muted bg-canvas-soft border-hairline hover:border-hairline-strong " +
  "focus:border-primary w-full rounded-md border p-2 outline-none transition-colors duration-200 " +
  "read-only:cursor-not-allowed read-only:opacity-60";

export default function BoardForm({ projectId, board, onClose }: BoardFormModalProps) {
  const isEdit = board !== undefined;
  const createBoard = useCreateBoard(projectId);
  const updateBoard = useUpdateBoard(projectId);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<BoardFormVal>({
    defaultValues: board ? { name: board.name, boardType: board.boardType } : { name: "", boardType: ProjectTypeOptions[0] },
  });

  const isPending = createBoard.isPending || updateBoard.isPending;
  const error = createBoard.error || updateBoard.error;

  function onSubmit(data: BoardFormVal) {
    const payload = { ...data, name: data.name.trim() };

    if (board) {
      updateBoard.mutate({ boardId: board.id, data: payload }, { onSuccess: onClose });
      return;
    }

    createBoard.mutate(payload, { onSuccess: onClose });
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/70" onClick={onClose}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        onClick={(e) => e.stopPropagation()}
        className="bg-canvas border-hairline w-full max-w-200 rounded-lg border p-8"
      >
        <div className="flex items-start justify-between">
          <h2 className="font-display text-display-sm text-ink font-semibold">{isEdit ? "Edit Board" : "Create Board"}</h2>
          <button
            type="button"
            onClick={onClose}
            className="border-hairline text-muted hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal hover:-translate-y-px"
          >
            <X size={16} />
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-5">
          <div>
            <label htmlFor="boardName" className={labelClass}>
              Name
            </label>
            <input
              id="boardName"
              type="text"
              placeholder="Sprint Board"
              {...register("name", {
                required: "Name is required",
                validate: (v) => v.trim().length > 0 || "Name is required",
              })}
              className={inputClass}
            />

            {errors.name && <p className="text-semantic-error text-body-sm mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="boardType" className={labelClass}>
              Type
            </label>
            <select id="boardTpye" {...register("boardType")} className={inputClass}>
              {ProjectTypeOptions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && <p className="text-semantic-error text-body-sm mt-4">{error.message}</p>}

        <div className="mt-8 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="border-hairline text-ink hover:bg-canvas-soft text-body-sm rounded-md border px-4 py-2 font-medium transition-normal hover:-translate-y-px"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isPending || (isEdit && !isDirty)}
            className="bg-primary text-body-sm rounded-md px-4 py-2 font-medium text-white transition-normal hover:-translate-y-px hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {isPending ? "Saving…" : isEdit ? "Save changes" : "Create board"}
          </button>
        </div>
      </form>
    </div>
  );
}
