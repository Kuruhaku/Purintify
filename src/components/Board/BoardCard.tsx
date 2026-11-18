import {
  TriangleAlert,
  CheckSquare,
  Bookmark,
  GitFork,
  Zap,
  User,
  Bug,
  ChevronsUp,
  ChevronUp,
  Equal,
  ChevronDown,
  ChevronsDown,
  type LucideIcon,
} from "lucide-react";
import type { BoardIssue } from "../../types/Index";
import { useDraggable } from "@dnd-kit/react";
interface BoardCardProps {
  data: BoardIssue;
  onClick: () => void;
}

export default function BoardCard({ data, onClick }: BoardCardProps) {
  const taskIcons: Record<string, { icon: LucideIcon; color: string }> = {
    Task: { icon: CheckSquare, color: "#378ADD" },
    Story: { icon: Bookmark, color: "#6FCF97" },
    Subtask: { icon: GitFork, color: "#B48CE0" },
    Bug: { icon: Bug, color: "#DE350B" },
    Epic: { icon: Zap, color: "#8B5CF6" },
  };

  const priorityIcons: Record<string, { icon: LucideIcon; color: string }> = {
    Highest: { icon: ChevronsUp, color: "#DE350B" },
    High: { icon: ChevronUp, color: "#DE350B" },
    Medium: { icon: Equal, color: "#E9A23B" },
    Low: { icon: ChevronDown, color: "#378ADD" },
    Lowest: { icon: ChevronsDown, color: "#378ADD" },
    None: { icon: Equal, color: "#6B7280" },
  };

  const { icon: TaskIcon, color: taskColor } = taskIcons[data.issueType] ?? {};
  const { icon: PriorityIcon, color: priorityColor } = priorityIcons[data.priority] ?? {};
  const { ref } = useDraggable({
    id: data.id,
  });

  return (
    <>
      <div
        ref={ref}
        onClick={onClick}
        className="card-container card-feature flex flex-col gap-3 rounded-lg p-3 transition-all duration-200 hover:-translate-0.5 hover:shadow-2xl active:translate-y-0 sm:p-4"
      >
        <h1 className="text-body-md text-ink font-medium wrap-break-word">{data.title}</h1>

        {data.dueDate &&
          (() => {
            const daysLeft = Math.round(
              (new Date(data.dueDate).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 86400000,
            );
            const isWarning = daysLeft <= 3;
            return (
              <div
                className={`text-body-sm flex w-fit items-center gap-1 rounded-md border px-2 py-1 ${
                  isWarning ? "border-semantic-error text-semantic-error" : "border-hairline text-muted"
                }`}
              >
                {isWarning && <TriangleAlert size={14} />}
                {daysLeft < 0 ? `Overdue by ${Math.abs(daysLeft)}d` : daysLeft === 0 ? "Due today" : `${daysLeft}d left`}
              </div>
            );
          })()}

        <div className="card-subtags-container flex flex-row flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {TaskIcon && <TaskIcon size={18} style={{ color: taskColor }} />}
            <p className="text-body-sm text-muted">{data.issueKey}</p>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            {PriorityIcon && <PriorityIcon size={18} style={{ color: priorityColor }} />}

            {data.storyPoint ? (
              <div className="bg-hairline-soft text-body-sm min-w-8 rounded-md px-2 py-1 text-center">{data.storyPoint}</div>
            ) : (
              <div className="bg-hairline-soft text-body-sm min-w-8 rounded-md px-2 py-1 text-center">-</div>
            )}

            {data.assigneeInitials ? (
              <div
                className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white"
                style={{ backgroundColor: data.avatarColor }}
              >
                {data.assigneeInitials}
              </div>
            ) : (
              <div className="bg-hairline-soft text-muted flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full">
                <User size={14} />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
