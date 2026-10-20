import { useCreateIssue } from "../../../hooks/useProjectQueries";
import type { IssueFormVal } from "../../../types/Index";
import IssueForm from "./IssueForm";
import { X } from "lucide-react";
import SubtasksSections from "../Subtask/SubtaskSection";

interface createIssueProps {
  projectId: number;
  boardId: number;
  onClose: () => void;
}

const emptyDefaults: IssueFormVal = {
  title: "",
  description: "",
  issueType: "Task",
  status: "Todo",
  priority: null,
  parentId: null,
  parentIssueKey: null,
  parentTitle: null,
  dueDate: null,
  startDate: null,
  reporterId: null,
  assigneeId: null,
  teamId: null,
  sprintId: null,
  storyPoints: null,
};

export default function CreateIssue({ projectId, boardId, onClose }: createIssueProps) {
  const createIssue = useCreateIssue(projectId, boardId);

  function handleCreate(data: IssueFormVal) {
    createIssue.mutate(data, { onSuccess: onClose });
  }

  return (
    <div className="bg-canvas border-hairline max-h-[85vh] w-full max-w-7xl overflow-y-auto rounded-lg border p-10">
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
      >
        <div className="subtask mt-6">
          <SubtasksSections subtask={null} />
        </div>
      </IssueForm>
    </div>
  );
}
