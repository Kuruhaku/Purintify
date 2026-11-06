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

export default function BacklogCard({ id, name, state, startDate, endDate, issues, isBacklog, onIssueClick }: BacklogCardProps) {
  const { projectId, boardId } = useParams();
  const isAdmin = useProjectAdmin(Number(projectId));
  const startSprint = useStartSprint(Number(projectId), Number(boardId));
  const deleteSprint = useDeleteSprint(Number(projectId), Number(boardId));
  const [showComplete, setShowComplete] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const counts = {
    todo: issues.filter((i) => i.status === "Todo").length,
    inProgress: issues.filter((i) => i.status === "InProgress" || i.status === "InReview").length,
    done: issues.filter((i) => i.status === "Done").length,
  };

  const incompleteCount = issues.filter((i) => i.status != "Done").length;

  function handleDelete() {
    if (id === undefined) return;
    if (!window.confirm(`Delete sprint "${name}"? This can't be undone.`)) return;
    deleteSprint.mutate(id);
  }

  const { ref } = useDroppable({ id: isBacklog ? "backlog" : `sprint-${id}`, data: { sprintId: isBacklog ? null : id } });

  return (
    <div
      ref={ref}
      className="backlog-project bg-surface-card/40 border-hairline hover:border-hairline-strong gap-4 rounded-2xl border px-6 py-3 transition-colors duration-200"
    >
      <div className="backlog-toolbar flex items-center justify-between">
        <div className="flex gap-4">
          <h1 className="text-title-sm text-ink font-medium uppercase">{name}</h1>
          <p className="text-body-sm text-muted">
            {startDate} - {endDate}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <IssueCountSummary {...counts} />

          <button
            onClick={() => setShowCreate(true)}
            className="border-hairline hover:bg-canvas-soft hover:text-ink text-body-sm flex cursor-pointer items-center gap-1 rounded-md border px-2 py-2 transition-colors duration-200"
          >
            <Plus size={14} />
          </button>

          {!isBacklog && isAdmin && state == "planned" && id !== undefined && (
            <button
              onClick={() => startSprint.mutate(id)}
              disabled={startSprint.isPending}
              className="border-hairline hover:bg-canvas-soft hover:text-ink text-body-sm cursor-pointer rounded-md border px-2 py-2 transition-colors duration-200 disabled:opacity-50"
            >
              {startSprint.isPending ? "Starting..." : "Start Sprint"}
            </button>
          )}

          {!isBacklog && isAdmin && state == "active" && (
            <button
              onClick={() => setShowComplete(true)}
              className="border-hairline hover:bg-canvas-soft hover:text-ink text-body-sm cursor-pointer rounded-md border px-2 py-2 transition-colors duration-200"
            >
              Complete Sprint
            </button>
          )}

          {!isBacklog && isAdmin && id !== undefined && (
            <button
              type="button"
              onClick={() => setShowEdit(true)}
              className="border-hairline text-muted hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal hover:-translate-y-px"
            >
              <Pencil size={16} />
            </button>
          )}

          {!isBacklog && isAdmin && id !== undefined && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleteSprint.isPending}
              className="border-hairline text-muted hover:bg-canvas-soft hover:text-semantic-error rounded-md border p-2 transition-normal hover:-translate-y-px"
            >
              <Trash size={16} />
            </button>
          )}
        </div>
      </div>

      {issues.map((issue) => {
        return <IssueRow key={issue.id} {...issue} onClick={() => onIssueClick(issue.id)} />;
      })}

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
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/70">
          <CreateIssue
            projectId={Number(projectId)}
            boardId={Number(boardId)}
            defaultSprintId={isBacklog ? null : (id ?? null)}
            onClose={() => setShowCreate(false)}
          />
        </div>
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
