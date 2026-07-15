import { Ellipsis } from "lucide-react";
import IssueCountSummary from "./IssueCountSummary";
import IssueRow from "./IssueRow";

interface Issues {
  id: string;
  key: string;
  title: string;
  type: string;
  status: string;
  priority: string;
  estimate: number | null;
  dueDate: string | null;
  dueDateFlag: string | null;
  assignee: {
    id: string;
    initials: string;
    avatarColor: string;
  } | null;
}

interface BacklogCardProps {
  name: string;
  endDate: string;
  startDate: string;
  issues: Issues[];
}

export default function BacklogCard({ name, startDate, endDate, issues }: BacklogCardProps) {
  const counts = {
    todo: issues.filter((i) => i.status === "TO DO").length,
    inProgress: issues.filter((i) => i.status === "IN PROGRESS" || i.status === "IN REVIEW").length,
    done: issues.filter((i) => i.status === "DONE").length,
  };

  return (
    <div className="backlog-project bg-surface-card/40 border-hairline gap-4 rounded-2xl border px-6 py-3">
      <div className="backlog-toolbar flex items-center justify-between">
        <div className="flex gap-4">
          <h1 className="text-title-sm text-ink font-medium uppercase">{name}</h1>
          <p className="text-body-sm text-muted">
            {startDate}
            {endDate}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <IssueCountSummary {...counts} />
          <button className="border-hairline hover:bg-canvas-soft hover:text-ink text-body-sm rounded-md border px-2 py-2 transition-normal">
            Complete Sprint
          </button>
          <Ellipsis size={25} />
        </div>
      </div>

      {issues.map((issue) => {
        return (
          <IssueRow
            key={issue.key}
            id={issue.key}
            title={issue.title}
            type={issue.type}
            status={issue.status}
            estimate={issue.estimate}
            priority={issue.priority}
            dueDateFlag={issue.dueDateFlag}
            dueDate={issue.dueDate}
            assignee={issue.assignee}
          />
        );
      })}
    </div>
  );
}
