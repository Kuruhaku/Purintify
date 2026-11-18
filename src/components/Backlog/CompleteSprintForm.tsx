import { useState } from "react";
import { useCompleteSprint, useSprint } from "../../hooks/useProjectQueries";
import { Modal, ModalActions } from "./Modal";

const base =
  "text-body-sm transition-normal flex min-h-11 items-center justify-center rounded-md px-4 py-2 font-medium hover:-translate-y-px sm:min-h-0";

export const secondaryBtn = `${base} border-hairline text-ink hover:bg-canvas-soft border`;

export const primaryBtn = `${base} bg-primary text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0`;

interface CompleteSprintFormProps {
  projectId: number;
  boardId: number;
  sprintId: number;
  sprintName: string;
  incompleteCount: number;
  onClose: () => void;
}

const optionClass =
  "border-hairline hover:bg-canvas-soft text-body-sm flex min-h-11 cursor-pointer flex-wrap items-center gap-3 rounded-md border p-3";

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
    <Modal title={`Complete ${sprintName}`} onClose={onClose}>
      <p className="text-body-sm text-muted mt-3">
        {incompleteCount === 0
          ? "All issues in this sprint are done."
          : `${incompleteCount} incomplete issue${incompleteCount === 1 ? "" : "s"} will be moved to:`}
      </p>

      {incompleteCount > 0 && (
        <div className="mt-4 flex flex-col gap-2">
          <label className={optionClass}>
            <input
              type="radio"
              name="target"
              className="h-5 w-5 shrink-0"
              checked={target === "backlog"}
              onChange={() => setTarget("backlog")}
            />
            Backlog
          </label>

          {hasPlannedSprint && (
            <label className={optionClass}>
              <input
                type="radio"
                name="target"
                className="h-5 w-5 shrink-0"
                checked={target !== "backlog"}
                onChange={() => setTarget(plannedSprints[0].id)}
              />
              <span>New Sprint:</span>
              <select
                value={target !== "backlog" ? target : plannedSprints[0].id}
                onChange={(e) => setTarget(Number(e.target.value))}
                className="border-hairline bg-canvas-soft min-w-0 flex-1 rounded-md border px-2 py-2 text-base sm:py-1 sm:text-sm"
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
        <p role="alert" className="text-semantic-error text-body-sm mt-3">
          {completeSprint.error instanceof Error ? completeSprint.error.message : "Couldn't complete the sprint."}
        </p>
      )}

      <ModalActions>
        <button type="button" onClick={onClose} className={secondaryBtn}>
          Cancel
        </button>
        <button type="button" onClick={handleComplete} disabled={completeSprint.isPending} className={primaryBtn}>
          {completeSprint.isPending ? "Completing…" : "Complete Sprint"}
        </button>
      </ModalActions>
    </Modal>
  );
}
