import { TriangleAlert, User } from "lucide-react";
import type { BacklogIssue } from "../../types/Index";
import { useDraggable } from "@dnd-kit/react";
import { TypeIcons } from "../Summary/IssueMeta";

type IssueRowViewProps = BacklogIssue & {
  dragRef?: (element: Element | null) => void;
  isDragging?: boolean;
};

const StatusType: Record<string, string> = {
  Todo: "bg-timeline-thinking/50",
  ToDo: "bg-timeline-thinking/50",
  InProgress: "bg-timeline-read/50",
  InReview: "bg-timeline-done/50",
  Done: "bg-semantic-success/50",
};

const PriorityStyle: Record<string, string> = {
  None: "bg-timeline-grep/10",
  Low: "bg-timeline-grep/50",
  Medium: "bg-timeline-done/50",
  High: "bg-semantic-error/50",
  Highest: "bg-semantic-error/30",
};

const formatStatus = (s: string) => s.replace(/([a-z])([A-Z])/g, "$1 $2");

function getDueBadge(dueDate: string) {
  const daysLeft = Math.round((new Date(dueDate).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 86400000);
  return {
    isWarning: daysLeft <= 3,
    label: daysLeft < 0 ? `Overdue by ${Math.abs(daysLeft)}d` : daysLeft === 0 ? "Due today" : `${daysLeft}d left`,
  };
}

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
  const typeMeta = TypeIcons[issueType];
  const Icon = typeMeta?.icon;
  const statusBg = StatusType[status] ?? StatusType.Todo;
  const priorityBg = PriorityStyle[priority] ?? PriorityStyle.Low;
  const due = dueDate ? getDueBadge(dueDate) : null;

  return (
    <div
      ref={dragRef}
      onClick={onClick}
      className={`card-feature hover:bg-canvas-soft grid cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 rounded-lg px-4 py-3 transition-colors duration-200 xl:flex xl:gap-6 xl:px-10 xl:py-3 ${
        isDragging ? "opacity-40" : ""
      }`}
    >
      <div className="min-w-0 xl:flex xl:flex-1 xl:items-center xl:gap-6">
        <div className="flex items-center gap-3">
          {Icon && <Icon size={18} className="shrink-0" style={{ color: typeMeta.color }} />}
          <span className="text-body-sm text-muted shrink-0">{issueKey}</span>
        </div>

        <h3 className="text-title-sm text-ink mt-1 line-clamp-2 font-medium uppercase xl:mt-0 xl:line-clamp-1">{title}</h3>
      </div>

      <div className="col-start-2 row-start-1 xl:order-last">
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

      <div className="col-span-2 flex flex-wrap items-center gap-2 xl:flex-nowrap xl:gap-10">
        {due && (
          <div
            className={`text-body-sm flex items-center gap-1 rounded-md border px-2 py-1 whitespace-nowrap ${
              due.isWarning ? "border-semantic-error text-semantic-error" : "border-hairline text-muted"
            }`}
          >
            {due.isWarning && <TriangleAlert size={14} />}
            {due.label}
          </div>
        )}

        <div
          className={`${statusBg} text-ink text-body-sm rounded-md px-2 py-1 text-center font-bold whitespace-nowrap xl:w-30 xl:py-2`}
        >
          {formatStatus(status)}
        </div>

        <div title="Story points" className="bg-hairline-soft text-body-sm min-w-8 rounded-md px-2 py-1 text-center">
          {storyPoint ?? "-"}
        </div>

        <div className={`${priorityBg} text-ink text-body-sm rounded-md px-2 py-1 text-center font-medium xl:w-20 xl:py-2`}>
          {priority}
        </div>
      </div>
    </div>
  );
}

export default function IssueRow(props: BacklogIssue) {
  const { ref, isDragging } = useDraggable({
    id: props.id,
    disabled: props.issueType === "Subtask",
  });

  return <IssueRowView {...props} dragRef={ref} isDragging={isDragging} />;
}
