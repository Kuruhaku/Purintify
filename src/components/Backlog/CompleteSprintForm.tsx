import { useState } from "react";
import { useCompleteSprint, useSprint } from "../../hooks/useProjectQueries";
import { X } from "lucide-react";

interface CompleteSprintFormProps {
  projectId: number;
  boardId: number;
  sprintId: number;
  sprintName: string;
  incompleteCount: number;
  onClose: () => void;
}

export default function CompleteSprintForm({
  projectId,
  boardId,
  sprintId,
  sprintName,
  incompleteCount,
  onClose,
}: CompleteSprintFormProps) {
  const { data: sprints } = useSprint(projectId, boardId);
  const completeSprint = useCompleteSprint(projectId, boardId);
  const plannedSprints = (sprints ?? []).filter((s) => s.state === "planned" && s.id !== sprintId);
  const hasPlannedSprint = plannedSprints.length > 0;
  const [target, setTarget] = useState<"backlog" | number>(hasPlannedSprint ? plannedSprints[0].id : "backlog");

  function handleComplete() {
    completeSprint.mutate(
      {
        sprintId,
        data: target === "backlog" ? { action: "backlog" } : { action: "moveToSprint", targetSprintId: target },
      },
      { onSuccess: onClose },
    );
  }

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/70">
      <div className="bg-canvas border-hairline w-140 rounded-lg p-8">
        <div className="flex items-start justify-between">
          <h1 className="font-display text-display-sm text-ink font-semibold">Complete {sprintName}</h1>
          <button
            onClick={onClose}
            className="border-hairline text-muted hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal"
          >
            <X size={16} />
          </button>
        </div>

        <p className="text-body-sm text-muted mt-3">
          {incompleteCount === 0
            ? "All issues in this sprint are done."
            : `${incompleteCount} incomplete issue${incompleteCount === 1 ? "" : "s"} will move to.`}
        </p>

        {incompleteCount > 0 && (
          <div className="mt-4 flex flex-col gap-2">
            <label className="border-hairline hover:bg-canvas-soft text-body-sm flex cursor-pointer items-center gap-3 rounded-md border p-3">
              <input type="radio" name="target" checked={target === "backlog"} onChange={() => setTarget("backlog")} />
              Backlog
            </label>

            {hasPlannedSprint && (
              <label className="border-hairline hover:bg-canvas-soft text-body-sm flex cursor-pointer items-center gap-3 rounded-md border p-3">
                <input
                  type="radio"
                  name="target"
                  checked={target !== "backlog"}
                  onChange={() => setTarget(plannedSprints[0].id)}
                />
                <span>New Sprint:</span>
                <select
                  value={target != "backlog" ? target : plannedSprints[0].id}
                  onChange={(e) => setTarget(Number(e.target.value))}
                  className="border-hairline bg-canvas-soft rounded-md border px-2 py-1"
                >
                  {plannedSprints.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        )}

        {completeSprint.isError && (
          <p className="text-semantic-error text-body-sm mt-3">
            {completeSprint.error instanceof Error ? completeSprint.error.message : "Couldn't complete the sprint."}
          </p>
        )}

        <div className="mt-8 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="border-hairline text-ink hover:bg-canvas-soft text-body-sm rounded-md border px-4 py-2 font-medium transition-normal hover:-translate-y-px"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleComplete}
            disabled={completeSprint.isPending}
            className="bg-primary text-body-sm rounded-md px-4 py-2 font-medium text-white transition-normal hover:-translate-y-px hover:opacity-90 disabled:opacity-50"
          >
            {completeSprint.isPending ? "Completing..." : "Complete Sprint"}
          </button>
        </div>
      </div>
    </div>
  );
}
