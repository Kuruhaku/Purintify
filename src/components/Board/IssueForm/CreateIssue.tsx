import { useCreateIssue, useProjectsMembers, useSprint, useTeams } from "../../../hooks/useProjectQueries";
import type { IssueFormVal } from "../../../types/Index";
import IssueForm from "./IssueForm";
import { X } from "lucide-react";

interface createIssueProps {
  projectId: number;
  boardId: number;
  defaultSprintId?: number | null;
  onClose: () => void;
}

export default function CreateIssue({ projectId, boardId, defaultSprintId = null, onClose }: createIssueProps) {
  const createIssue = useCreateIssue(projectId, boardId);
  const { data: users, isLoading: usersLoading } = useProjectsMembers(projectId);
  const { data: sprints, isLoading: sprintsLoading } = useSprint(projectId, boardId);
  const { data: teams, isLoading: teamsLoading } = useTeams();

  const isReady = !usersLoading && !sprintsLoading && !teamsLoading && !!users && !!sprints && !!teams;

  if (!isReady) {
    return (
      <div className="bg-canvas border-hairline max-2 max-h-[80vh] w-full max-w-7xl overflow-y-auto rounded-lg border p-10">
        Loading…
      </div>
    );
  }

  function handleCreate(data: IssueFormVal) {
    createIssue.mutate(data, { onSuccess: onClose });
  }

  const emptyDefaults: IssueFormVal = {
    title: "",
    description: "",
    issueType: "Task",
    status: "Todo",
    priority: null,
    parentId: null,
    // parentIssueKey: null,
    parentTitle: null,
    dueDate: null,
    startDate: null,
    reporterId: null,
    assigneeId: null,
    teamId: null,
    sprintId: defaultSprintId,
    storyPoints: null,
  };

  return (
    <div className="bg-canvas border-hairline max-2 max-h-[80vh] w-full max-w-7xl overflow-y-auto rounded-lg border p-10">
      <div className="ticket-Header flex flex-row items-center justify-between">
        <h1>Create New Issue</h1>
        <button
          onClick={onClose}
          className="border-hairline hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal hover:-translate-y-px"
        >
          <X size={18} />
        </button>
      </div>

      <IssueForm
        defaultValues={emptyDefaults}
        onSubmit={handleCreate}
        submitLabel="Create issue"
        projectId={projectId}
        boardId={boardId}
        preloadedUsers={users}
        preloadedSprints={sprints}
        preloadedTeams={teams}
      />
    </div>
  );
}
