import { CheckSquare, Bookmark, GitFork, Zap, type LucideIcon } from "lucide-react";

interface IssueRowProps {
  id: string;
  title: string;
  type: string;
  status: string;
  priority: string;
}

export default function IssueRow({ id, title, type, status, priority }: IssueRowProps) {
  const IconType: Record<string, { icon: LucideIcon; color: string }> = {
    Task: { icon: CheckSquare, color: "#378ADD" },
    Story: { icon: Bookmark, color: "#6FCF97" },
    Subtask: { icon: GitFork, color: "#B48CE0" },
    Epic: { icon: Zap, color: "#8B5CF6" },
  };

  const StatusType: Record<string, { bg: string }> = {
    "TO DO": { bg: "bg-timeline-thinking/50" },
    "IN PROGRESS": { bg: "bg-timeline-read/50" },
    "IN REVIEW": { bg: "bg-timeline-done/50" },
    DONE: { bg: "bg-semantic-success/50" },
  };

  const PriorityStyle: Record<string, { bg: string }> = {
    Low: { bg: "bg-timeline-grep/50" },
    Medium: { bg: "bg-timeline-done/50" },
    High: { bg: "bg-semantic-error/50" },
  };

  const { icon: Icon, color } = IconType[type] ?? {};
  const statusStyle = StatusType[status] ?? StatusType["TO DO"];
  const priorityStyle = PriorityStyle[priority] ?? PriorityStyle["Low"];

  return (
    <div className="backlog-issuerow card-feature mt-4 flex items-center justify-between">
      <div className="flex gap-6">
        <div className="flex items-center justify-center gap-4">
          {Icon && <Icon size={18} style={{ color }} />}
          <span className="text-body-sm text-muted">{id}</span>
        </div>

        <h1 className="text-title-sm bg-time text-ink font-medium uppercase">{title}</h1>
      </div>

      <div className="flex items-center justify-center gap-10">
        <div className={`${statusStyle.bg} text-ink text-body-sm w-30 rounded-md px-2 py-2 text-center font-bold`}>
          {status}
        </div>
        <div className={`${priorityStyle.bg} text-ink text-body-sm w-20 rounded-md px-2 py-2 text-center font-medium`}>
          {priority}
        </div>
        <div className="bg-hairline-soft items-cent text-body flex h-8.5 w-8.5 justify-center rounded-full text-[10px] font-semibold"></div>
      </div>
    </div>
  );
}
