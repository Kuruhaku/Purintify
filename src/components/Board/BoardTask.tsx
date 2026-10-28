import { X } from "lucide-react";
import SubtasksSections from "./Subtask/SubtaskSection";
import { useIssue, useUpdateIssue } from "../../hooks/useProjectQueries";
import type { IssueFormVal } from "../../types/Index";
import IssueForm from "./IssueForm/IssueForm";
import CommentSection from "./Comment/CommentSection";

interface BoardTaskProps {
  projectId: number;
  boardId: number;
  issueId: number;
  onClose: () => void;
}

export default function BoardTask({ projectId, boardId, issueId, onClose }: BoardTaskProps) {
  const { data: issue, isLoading, isFetching } = useIssue(projectId, boardId, issueId);
  const updateIssue = useUpdateIssue(projectId, boardId, issueId);
  const isStale = issue?.id !== issueId;

  if ((isLoading || isFetching) && !issue && isStale) {
    return <div className="ticket-modal bg-canvas border-hairline mx-20 rounded-lg border p-10">Loading…</div>;
  }

  if (!issue || isStale) {
    return <div className="ticket-modal bg-canvas border-hairline mx-20 rounded-lg border p-10">Issue not found.</div>;
  }

  function handleUpdate(data: IssueFormVal) {
    console.log("submitting:", data);
    updateIssue.mutate(data, { onSuccess: onClose });
  }

  const defaultValues: IssueFormVal = {
    title: issue.title,
    description: issue.description ?? "",
    issueType: issue.issueType,
    status: issue.status,
    priority: issue.priority,
    parentId: issue.parentId,
    parentIssueKey: issue.parentIssueKey,
    parentTitle: issue.parentTitle,
    dueDate: issue.dueDate,
    startDate: issue.startDate,
    reporterId: issue.reporterId,
    assigneeId: issue.assigneeId,
    teamId: issue.teamId,
    sprintId: issue.sprintId,
    storyPoints: issue.storyPoints,
  };

  return (
    <div className="bg-canvas border-hairline max-h-[85vh] w-full max-w-7xl overflow-y-auto rounded-lg border p-10">
      <div className="ticket-Header flex flex-row items-center justify-between">
        <h1>
          {issue.id} / {issue.issueKey}
        </h1>
        <button
          onClick={onClose}
          className="border-hairline hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal hover:-translate-y-px"
        >
          <X size={18} />
        </button>
      </div>

      <IssueForm
        key={issue.id}
        defaultValues={defaultValues}
        onSubmit={handleUpdate}
        submitLabel="Save Changes"
        projectId={projectId}
        boardId={boardId}
      >
        <div className="subtask mt-6">
          <SubtasksSections subtask={issue.subTasks} />
        </div>

        <div className="comments mt-6">
          <CommentSection projectId={projectId} boardId={boardId} issueId={issueId} />
        </div>
      </IssueForm>
    </div>
  );
}
