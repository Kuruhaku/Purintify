import { Ellipsis } from "lucide-react";
import IssueCountSummary from "./IssueCountSummary";
import IssueRow from "./IssueRow";
import type { BacklogIssue } from "../../types/Index";

interface BacklogCardProps {
  name: string;
  endDate?: string;
  startDate?: string;
  issues: BacklogIssue[];
  isBacklog: boolean;
}

export default function BacklogCard({ name, startDate, endDate, issues, isBacklog }: BacklogCardProps) {
  const counts = {
    todo: issues.filter((i) => i.status === "Todo").length,
    inProgress: issues.filter((i) => i.status === "InProgress" || i.status === "InReview").length,
    done: issues.filter((i) => i.status === "Done").length,
  };

  console.log(issues);
  return (
    <div className="backlog-project bg-surface-card/40 border-hairline hover:border-hairline-strong gap-4 rounded-2xl border px-6 py-3 transition-colors duration-200">
      <div className="backlog-toolbar flex items-center justify-between">
        <div className="flex gap-4">
          <h1 className="text-title-sm text-ink font-medium uppercase">{name}</h1>
          <p className="text-body-sm text-muted">
            {startDate} - {endDate}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <IssueCountSummary {...counts} />
          {!isBacklog && (
            <button className="border-hairline hover:bg-canvas-soft hover:text-ink text-body-sm cursor-pointer rounded-md border px-2 py-2 transition-colors duration-200">
              Complete Sprint
            </button>
          )}
          <Ellipsis size={25} />
        </div>
      </div>

      {issues.map((issue) => {
        return <IssueRow {...issue} />;
      })}
    </div>
  );
}
