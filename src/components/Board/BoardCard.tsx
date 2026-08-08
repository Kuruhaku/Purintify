import { TriangleAlert, CheckSquare, Bookmark, GitFork, Zap, User, type LucideIcon } from "lucide-react";
import type { BacklogIssue } from "../../types/Index";
interface BoardCardProps {
  data: BacklogIssue;
  onClick: () => void;
}

export default function BoardCard({ data, onClick }: BoardCardProps) {
  console.log(data);
  const IconType: Record<string, { icon: LucideIcon; color: string }> = {
    Task: { icon: CheckSquare, color: "#378ADD" },
    Story: { icon: Bookmark, color: "#6FCF97" },
    Subtask: { icon: GitFork, color: "#B48CE0" },
    Epic: { icon: Zap, color: "#8B5CF6" },
  };

  const { icon: Icon, color } = IconType[data.issueType] ?? {};

  return (
    <>
      <div onClick={onClick} className="card-container card-feature flex flex-col gap-3 rounded-lg p-4">
        <h1 className="text-body-md text-ink font-medium">{data.title}</h1>

        {data.dueDate ? (
          <div className="error-container text-semantic-error text-caption flex w-fit items-center gap-1.5 rounded-md border px-2 py-1">
            <TriangleAlert size={13} />
            {data.dueDate}
          </div>
        ) : (
          <span className="invisible py-2"></span>
        )}

        <div className="card-subtags-container flex flex-row justify-between">
          <div className="flex items-center gap-2">
            {Icon && <Icon size={18} style={{ color }} />}
            <p className="text-body-sm text-muted">{data.key}</p>
          </div>

          <div className="flex items-center gap-5">
            {data.storyPoints ? (
              <div className="bg-hairline-soft text-body-sm min-w-8 rounded-md px-2 py-1 text-center">{data.storyPoints}</div>
            ) : (
              <div className="bg-hairline-soft text-body-sm min-w-8 rounded-md px-2 py-1 text-center">-</div>
            )}

            {data.assignee ? (
              <div
                className="flex h-8.5 w-8.5 items-center justify-center rounded-full text-[10px] font-semibold text-white"
                style={{ backgroundColor: data.assignee.avatarColor }}
              >
                {data.assignee.initials}
              </div>
            ) : (
              <div className="bg-hairline-soft text-muted flex h-8.5 w-8.5 items-center justify-center rounded-full">
                <User size={14} />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
