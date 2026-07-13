import { Ellipsis } from "lucide-react";
import IssueCountSummary from "./IssueCountSummary";
import IssueRow from "./IssueRow";

interface Issues {
  id: string;
  key: string;
  title: string;
  type: string;
  status: string;
  dueDate: string | null;
  estimate: number | null;
  priority: string;
  assignee: { id: string; initials: string; avatarColor: string } | null;
  dueDateFlag?: string;
}

interface BacklogCardProps {
  name: string;
  startDate: string | null;
  endDate: string | null;
  issues: Issues[];
}

export default function BacklogCard({ name, startDate, endDate, issues }: BacklogCardProps) {
  return (
    <div className="backlog-project bg-surface-card/40 border-hairline gap-4 rounded-2xl border px-6 py-3">
      <div className="backlog-toolbar flex items-center justify-between">
        <div className="flex gap-4">
          <h1 className="text-title-sm text-ink font-medium uppercase">{name}</h1>
          <p className="text-body-sm text-muted">
            {startDate} - {endDate}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <IssueCountSummary />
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
            id={issue.id}
            title={issue.title}
            type={issue.type}
            status={issue.status}
            priority={issue.priority}
          />
        );
      })}
    </div>
  );
}
