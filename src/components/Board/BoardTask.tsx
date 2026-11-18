import { X } from "lucide-react";
import SubtasksSections from "./Subtask/SubtaskSection";
import { useDeleteIssue, useIssue, useProjectsMembers, useSprint, useTeams, useUpdateIssue } from "../../hooks/useProjectQueries";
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
  const { data: issue, isLoading: issueLoading, isFetching: issueFetching } = useIssue(projectId, boardId, issueId);
  const { data: users, isLoading: usersLoading } = useProjectsMembers(projectId);
  const { data: sprints, isLoading: sprintsLoading } = useSprint(projectId, boardId);
  const { data: teams, isLoading: teamsLoading } = useTeams();
  const updateIssue = useUpdateIssue(projectId, boardId, issueId);
  const deleteIssue = useDeleteIssue(projectId, boardId);

  const isStaleIssue = issue?.id !== issueId;
  const isReady =
    !issueLoading &&
    !issueFetching &&
    !usersLoading &&
    !sprintsLoading &&
    !teamsLoading &&
    !isStaleIssue &&
    !!issue &&
    !!users &&
    !!sprints &&
    !!teams;

  if (!isReady) {
    return (
      <div className="bg-canvas border-hairline max-h-[90vh] w-full max-w-7xl overflow-y-auto rounded-lg border p-4 sm:max-h-[85vh] sm:p-6 lg:p-10">
        Loading…
      </div>
    );
  }

  function handleUpdate(data: IssueFormVal) {
    updateIssue.mutate(data, { onSuccess: onClose });
  }

  function handleDelete(id: number, name: string) {
    if (id === undefined) return;
    if (!window.confirm(`Delete issue ${id}, "${name}"? This can't be undone.`)) return;
    deleteIssue.mutate(id, { onSuccess: onClose });
  }

  const defaultValues: IssueFormVal = {
    title: issue.title,
    description: issue.description ?? "",
    issueType: issue.issueType,
    status: issue.status,
    priority: issue.priority,
    parentId: issue.parentId,
    dueDate: issue.dueDate,
    startDate: issue.startDate,
    reporterId: issue.reporterId,
    assigneeId: issue.assigneeId,
    teamId: issue.teamId,
    sprintId: issue.sprintId,
    storyPoints: issue.storyPoints,
  };

  return (
    <div className="bg-canvas border-hairline max-h-[90vh] w-full max-w-7xl overflow-y-auto rounded-lg border p-4 sm:max-h-[85vh] sm:p-6 lg:p-10">
      <div className="ticket-Header flex flex-row items-center justify-between gap-3">
        <h1>
          {issue.id} / {issue.issueKey}
        </h1>
        <button
          onClick={onClose}
          className="border-hairline hover:bg-canvas-soft hover:text-ink shrink-0 rounded-md border p-2 transition-normal hover:-translate-y-px"
        >
          <X size={18} />
        </button>
      </div>

      <IssueForm
        key={issue.id}
        issueId={issue.id}
        defaultValues={defaultValues}
        onSubmit={handleUpdate}
        onDelete={handleDelete}
        submitLabel="Save Changes"
        projectId={projectId}
        boardId={boardId}
        preloadedUsers={users}
        preloadedSprints={sprints}
        preloadedTeams={teams}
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
