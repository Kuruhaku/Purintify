import { Link, useParams, useSearchParams } from "react-router";
import { useIssueSummary } from "../../hooks/useProjectQueries";
import {
  CheckSquare,
  Bookmark,
  GitFork,
  Zap,
  Bug,
  User,
  ChevronsUp,
  ChevronUp,
  Equal,
  ChevronDown,
  ChevronsDown,
  type LucideIcon,
} from "lucide-react";

interface AvatarProp {
  name: string | null;
  initials?: string | null;
  color?: string | null;
}

const typeIcons: Record<string, { icon: LucideIcon; color: string }> = {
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

const statusStyles: Record<string, string> = {
  Todo: "bg-slate-600/40 text-slate-200",
  InProgress: "bg-sky-600/40 text-sky-200",
  InReview: "bg-purple-600/40 text-purple-200",
  Done: "bg-emerald-600/40 text-emerald-200",
};

function Avatar({ name, initials, color }: AvatarProp) {
  if (name === "Unassigned" || !initials) {
    return (
      <div className="bg-canvas-soft text-muted flex h-6 w-6 items-center justify-center rounded-full">
        <User size={14} />
      </div>
    );
  }
  return (
    <div
      className="flex h-6 w-6 items-center justify-center rounded-full text-[8px] font-semibold text-white"
      style={{ backgroundColor: color ?? "#64748B" }}
    >
      {initials}
    </div>
  );
}

export default function AllIssueSummary() {
  const { projectId, boardId } = useParams();
  const [searchParams] = useSearchParams();
  const filterType = searchParams.get("filterType") as "priority" | "type" | "assignee" | null;
  const value = searchParams.get("value");

  const {
    data: issues,
    isLoading,
    error,
  } = useIssueSummary(Number(projectId), Number(boardId), filterType ?? null, value ?? null);

  return (
    <section className="py-5">
      {isLoading && <p className="py-10 text-center">Loading Project</p>}

      {error && <p className="py-10 text-center text-red-600">Couldn't load this board.</p>}

      {!issues || (issues?.length === 0 && <p className="py-10 text-center">No Issues</p>)}

      <div className="bg-surface-card border-hairline py overflow-x-auto rounded-lg border">
        <table className="w-full min-w-225 text-left">
          <thead>
            <tr className="text-caption-uppercase text-muted border-hairline border-b">
              <th className="p-3 font-medium">Work</th>
              <th className="p-3 font-medium">Assignee</th>
              <th className="p-3 font-medium">Reporter</th>
              <th className="p-3 font-medium">Priority</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium">Start Date</th>
              <th className="p-3 font-medium">End Date</th>
              <th className="p-3 font-medium">Resolve At</th>
            </tr>
          </thead>
          <tbody>
            {issues?.map((i) => {
              const typeKey = i.issueType ?? "Task";
              const typeMeta = typeIcons[typeKey];
              const TypeIcon = typeMeta?.icon;

              const priorityKey = i.priority == null ? "None" : String(i.priority);
              const priorityMeta = priorityIcons[priorityKey] ?? priorityIcons.None;
              const PriorityIcon = priorityMeta.icon;

              const statusKey = i.status == null ? "Todo" : String(i.status);
              const statusStyle = statusStyles[statusKey] ?? "bg-canvas-soft text-ink";
              return (
                <tr
                  key={i.issueKey}
                  className="hover:bg-canvas-soft/50 border-hairline text-body-sm text-ink border-b transition-colors duration-150"
                >
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      {TypeIcon && <TypeIcon size={14} style={{ color: typeMeta.color }} />}
                      <Link
                        to={`/project/${projectId}/board/${boardId}?task=${i.id}`}
                        className="text-primary shrink-0 text-sm transition-colors duration-200 hover:underline hover:opacity-80"
                      >
                        {i.issueKey}
                      </Link>
                      <span>{i.title}</span>
                    </div>
                  </td>

                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <Avatar name={i.assigneeName} initials={i.assigneeInitials} color={i.assigneeColor} />
                      {i.assigneeName}
                    </div>
                  </td>

                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <Avatar name={i.reporterName} initials={i.reporterInitials} color={i.reporterColor} />
                      {i.reporterName}
                    </div>
                  </td>

                  <td className="p-3">
                    <div className="flex items-center gap-1">
                      <PriorityIcon size={14} style={{ color: priorityMeta.color }} />
                      {i.priority}
                    </div>
                  </td>

                  <td className="p-3">
                    <span className={`text-caption rounded px-2 py-1 font-medium ${statusStyle}`}>{i.status}</span>
                  </td>

                  <td className="text-muted p-3">{i.startDate}</td>
                  <td className="text-muted p-3">{i.dueDate}</td>
                  <td className="text-muteds p-3">{i.resolvedAt}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
