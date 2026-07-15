import { CheckSquare, Bookmark, GitFork, Zap, type LucideIcon, TriangleAlert, User } from "lucide-react";

interface IssueRowProps {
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

export default function IssueRow({
  id,
  title,
  type,
  status,
  estimate,
  priority,
  dueDateFlag,
  dueDate,
  assignee,
}: IssueRowProps) {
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
        {dueDateFlag && dueDate && (
          <div className="border-semantic-error text-semantic-error text-body-sm flex items-center gap-1 rounded-md border px-2 py-1">
            <TriangleAlert size={14} /> {dueDate}
          </div>
        )}

        <div className={`${statusStyle.bg} text-ink text-body-sm w-30 rounded-md px-2 py-2 text-center font-bold`}>
          {status}
        </div>

        {estimate != null ? (
          <div className="bg-hairline-soft text-body-sm min-w-8 rounded-md px-2 py-1 text-center">{estimate}</div>
        ) : (
          <div className="bg-hairline-soft text-body-sm min-w-8 rounded-md px-2 py-1 text-center">-</div>
        )}

        <div className={`${priorityStyle.bg} text-ink text-body-sm w-20 rounded-md px-2 py-2 text-center font-medium`}>
          {priority}
        </div>

        {assignee ? (
          <div
            className="flex h-8.5 w-8.5 items-center justify-center rounded-full text-[10px] font-semibold text-white"
            style={{ backgroundColor: assignee.avatarColor }}
          >
            {assignee.initials}
          </div>
        ) : (
          <div className="bg-hairline-soft text-muted flex h-8.5 w-8.5 items-center justify-center rounded-full">
            <User size={14} />
          </div>
        )}
      </div>
    </div>
  );
}
