import { CheckSquare, Bookmark, GitFork, Zap, Bug, type LucideIcon, TriangleAlert, User } from "lucide-react";
import type { BacklogIssue } from "../../types/Index";
import { useDraggable } from "@dnd-kit/react";

type IssueRowViewProps = BacklogIssue & {
  dragRef?: (element: Element | null) => void;
  isDragging?: boolean;
};

export function IssueRowView({
  issueKey,
  title,
  issueType,
  status,
  storyPoint,
  priority,
  dueDate,
  assigneeInitials,
  avatarColor,
  onClick,
  dragRef,
  isDragging,
}: IssueRowViewProps) {
  const IconType: Record<string, { icon: LucideIcon; color: string }> = {
    Task: { icon: CheckSquare, color: "#378ADD" },
    Story: { icon: Bookmark, color: "#6FCF97" },
    Subtask: { icon: GitFork, color: "#B48CE0" },
    Bug: { icon: Bug, color: "#DE350B" },
    Epic: { icon: Zap, color: "#8B5CF6" },
  };

  const StatusType: Record<string, { bg: string }> = {
    ToDo: { bg: "bg-timeline-thinking/50" },
    InProgress: { bg: "bg-timeline-read/50" },
    InReview: { bg: "bg-timeline-done/50" },
    Done: { bg: "bg-semantic-success/50" },
  };

  const PriorityStyle: Record<string, { bg: string }> = {
    None: { bg: "bg-timeline-grep/10" },
    Low: { bg: "bg-timeline-grep/50" },
    Medium: { bg: "bg-timeline-done/50" },
    High: { bg: "bg-semantic-error/50" },
    Highest: { bg: "bg-semantic-error/30" },
  };

  const { icon: Icon, color } = IconType[issueType] ?? {};
  const statusStyle = StatusType[status] ?? StatusType["ToDo"];
  const priorityStyle = PriorityStyle[priority] ?? PriorityStyle["Low"];

  return (
    <div
      ref={dragRef}
      onClick={onClick}
      className={`backlog-issuerow card-feature hover:bg-canvas-soft mt-4 flex items-center justify-between rounded-lg px-10 transition-colors duration-200 ${
        isDragging ? "opacity-40" : ""
      }`}
    >
      <div className="flex gap-6">
        <div className="flex items-center justify-center gap-4">
          {Icon && <Icon size={18} style={{ color }} />}
          <span className="text-body-sm text-muted">{issueKey}</span>
        </div>

        <h1 className="text-title-sm bg-time text-ink font-medium uppercase">{title}</h1>
      </div>

      <div className="flex items-center justify-center gap-10">
        {dueDate &&
          (() => {
            const daysLeft = Math.round((new Date(dueDate).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 86400000);
            const isWarning = daysLeft <= 3;
            return (
              <div
                className={`text-body-sm flex items-center gap-1 rounded-md border px-2 py-1 ${
                  isWarning ? "border-semantic-error text-semantic-error" : "border-hairline text-muted"
                }`}
              >
                {isWarning && <TriangleAlert size={14} />}
                {daysLeft < 0 ? `Overdue by ${Math.abs(daysLeft)}d` : daysLeft === 0 ? "Due today" : `${daysLeft}d left`}
              </div>
            );
          })()}

        <div className={`${statusStyle.bg} text-ink text-body-sm w-30 rounded-md px-2 py-2 text-center font-bold`}>{status}</div>

        {storyPoint != null ? (
          <div className="bg-hairline-soft text-body-sm min-w-8 rounded-md px-2 py-1 text-center">{storyPoint}</div>
        ) : (
          <div className="bg-hairline-soft text-body-sm min-w-8 rounded-md px-2 py-1 text-center">-</div>
        )}

        <div className={`${priorityStyle.bg} text-ink text-body-sm w-20 rounded-md px-2 py-2 text-center font-medium`}>
          {priority}
        </div>

        {assigneeInitials ? (
          <div
            className="flex h-8.5 w-8.5 items-center justify-center rounded-full text-[10px] font-semibold text-white"
            style={{ backgroundColor: avatarColor }}
          >
            {assigneeInitials}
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

export default function IssueRow(props: BacklogIssue) {
  const { ref, isDragging } = useDraggable({
    id: props.id,
    disabled: props.issueType === "Subtask", // server rejects moving a subtask on its own
  });

  return <IssueRowView {...props} dragRef={ref} isDragging={isDragging} />;
}
