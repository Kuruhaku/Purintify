import { Pencil, Plus, Trash } from "lucide-react";
import IssueCountSummary from "./IssueCountSummary";
import IssueRow from "./IssueRow";
import type { BacklogIssue, SprintState } from "../../types/Index";
import { useDeleteSprint, useProjectAdmin, useStartSprint } from "../../hooks/useProjectQueries";
import { useParams } from "react-router";
import { useState } from "react";
import CompleteSprintForm from "./CompleteSprintForm";
import CreateIssue from "../Board/IssueForm/CreateIssue";
import EditSprintForm from "./EditSprintForm";
import { useDroppable } from "@dnd-kit/react";
import { ModalOverlay } from "./Modal";

interface BacklogCardProps {
  id?: number;
  name: string;
  state?: SprintState;
  endDate?: string;
  startDate?: string;
  issues: BacklogIssue[];
  isBacklog: boolean;
  onIssueClick: (id: number) => void;
}

const textBtn =
  "border-hairline hover:bg-canvas-soft hover:text-ink text-body-sm min-h-11 cursor-pointer rounded-md border px-3 py-2 transition-colors duration-200 disabled:opacity-50 sm:min-h-0 sm:px-2";

const iconBtn =
  "border-hairline text-muted hover:bg-canvas-soft transition-normal flex items-center justify-center rounded-md border p-3 hover:-translate-y-px sm:p-2";

export default function BacklogCard({ id, name, state, startDate, endDate, issues, isBacklog, onIssueClick }: BacklogCardProps) {
  const { projectId, boardId } = useParams();
  const isAdmin = useProjectAdmin(Number(projectId));
  const startSprint = useStartSprint(Number(projectId), Number(boardId));
  const deleteSprint = useDeleteSprint(Number(projectId), Number(boardId));
  const [showComplete, setShowComplete] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  function handleDelete() {
    if (id === undefined) return;
    if (!window.confirm(`Delete sprint "${name}"? This can't be undone.`)) return;
    deleteSprint.mutate(id);
  }

  const counts = { todo: 0, inProgress: 0, done: 0 };

  for (const i of issues) {
    if (i.status === "Todo") counts.todo++;
    else if (i.status === "InProgress" || i.status === "InReview") counts.inProgress++;
    else if (i.status === "Done") counts.done++;
  }

  const incompleteCount = issues.length - counts.done;

  const { ref } = useDroppable({ id: isBacklog ? "backlog" : `sprint-${id}`, data: { sprintId: isBacklog ? null : id } });

  const canManage = !isBacklog && isAdmin && id !== undefined;

  return (
    <div
      ref={ref}
      className="backlog-project bg-surface-card/40 border-hairline hover:border-hairline-strong rounded-2xl border px-5 py-5 transition-colors duration-200 sm:px-6"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 className="text-title-sm text-ink font-medium uppercase">{name}</h2>
          {startDate && endDate && (
            <p className="text-body-sm text-muted">
              {startDate} - {endDate}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <IssueCountSummary {...counts} />

          <button
            type="button"
            onClick={() => setShowCreate(true)}
            aria-label="Create issue"
            className={`${iconBtn} hover:text-ink text-body-sm flex shrink-0 gap-2`}
          >
            <Plus size={14} /> Create new task
          </button>

          {canManage && state == "planned" && (
            <button type="button" onClick={() => startSprint.mutate(id)} disabled={startSprint.isPending} className={textBtn}>
              {startSprint.isPending ? "Starting…" : "Start Sprint"}
            </button>
          )}

          {canManage && state == "active" && (
            <button type="button" onClick={() => setShowComplete(true)} className={textBtn}>
              Complete Sprint
            </button>
          )}

          {canManage && (
            <>
              <button
                type="button"
                onClick={() => setShowEdit(true)}
                aria-label={`Edit ${name}`}
                className={`${iconBtn} hover:text-ink`}
              >
                <Pencil size={16} />
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={deleteSprint.isPending}
                aria-label={`Delete ${name}`}
                className={`${iconBtn} hover:text-semantic-error`}
              >
                <Trash size={16} />
              </button>
            </>
          )}
        </div>
      </div>

      {issues.length > 0 && (
        <div className="mt-4 flex flex-col gap-3">
          {issues.map((issue) => (
            <IssueRow key={issue.id} {...issue} onClick={() => onIssueClick(issue.id)} />
          ))}
        </div>
      )}

      {showComplete && id !== undefined && (
        <CompleteSprintForm
          projectId={Number(projectId)}
          boardId={Number(boardId)}
          sprintId={id}
          sprintName={name}
          incompleteCount={incompleteCount}
          onClose={() => setShowComplete(false)}
        />
      )}

      {showCreate && (
        <ModalOverlay onClose={() => setShowCreate(false)}>
          <CreateIssue
            projectId={Number(projectId)}
            boardId={Number(boardId)}
            defaultSprintId={isBacklog ? null : (id ?? null)}
            onClose={() => setShowCreate(false)}
          />
        </ModalOverlay>
      )}

      {showEdit && id !== undefined && (
        <EditSprintForm
          projectId={Number(projectId)}
          boardId={Number(boardId)}
          sprintId={id}
          onClose={() => setShowEdit(false)}
        />
      )}
    </div>
  );
}
