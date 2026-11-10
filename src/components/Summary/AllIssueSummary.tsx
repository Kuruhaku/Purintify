import { Link, useParams, useSearchParams } from "react-router";
import { useIssueSummary } from "../../hooks/useProjectQueries";
import { User } from "lucide-react";
import { PriorityIcons, TypeIcons } from "./IssueMeta";

interface AvatarProp {
  name: string | null;
  initials?: string | null;
  color?: string | null;
}

const statusStyles: Record<string, string> = {
  Todo: "bg-slate-600/40 text-slate-200",
  InProgress: "bg-sky-600/40 text-sky-200",
  InReview: "bg-purple-600/40 text-purple-200",
  Done: "bg-emerald-600/40 text-emerald-200",
};

const formatStatus = (s: string) => s.replace(/([a-z])([A-Z])/g, "$1 $2");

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

  const hasIssues = !!issues && issues.length > 0;

  return (
    <section className="py-4 sm:py-5">
      {isLoading && <p className="py-10 text-center">Loading Project</p>}

      {error && <p className="py-10 text-center text-red-600">Couldn't load this board.</p>}

      {!issues || (issues?.length === 0 && <p className="py-10 text-center">No Issues</p>)}

      {hasIssues && (
        <>
          <ul className="flex flex-col gap-3 md:hidden">
            {issues.map((i) => {
              const typeMeta = TypeIcons[i.issueType ?? "Task"];
              const TypeIcon = typeMeta?.icon;

              const priorityKey = i.priority == null ? "None" : String(i.priority);
              const priorityMeta = PriorityIcons[priorityKey] ?? PriorityIcons.None;
              const PriorityIcon = priorityMeta.icon;

              const statusKey = i.status == null ? "Todo" : String(i.status);
              const statusStyle = statusStyles[statusKey] ?? "bg-canvas-soft text-ink";

              return (
                <li key={i.issueKey} className="bg-surface-card border-hairline rounded-lg border p-4">
                  <div className="flex items-center gap-2">
                    {TypeIcon && <TypeIcon size={14} className="shrink-0" style={{ color: typeMeta.color }} />}
                    <Link
                      to={`/project/${projectId}/board/${boardId}?task=${i.id}`}
                      className="text-primary shrink-0 text-sm hover:underline"
                    >
                      {i.issueKey}
                    </Link>
                    <span className={`text-caption ml-auto rounded px-2 py-1 font-medium ${statusStyle}`}>
                      {formatStatus(statusKey)}
                    </span>
                  </div>
                  <p className="text-body-sm text-ink mt-2 wrap-break-word">{i.title}</p>

                  <div className="text-body-sm text-ink mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <div className="flex items-center gap-1">
                      <PriorityIcon size={14} style={{ color: priorityMeta.color }} />
                      {priorityKey}
                    </div>
                    <div className="flex min-w-0 items-center gap-2">
                      <Avatar name={i.assigneeName} initials={i.assigneeInitials} color={i.assigneeColor} />
                      <span className="truncate">{i.assigneeName}</span>
                    </div>
                  </div>

                  <dl className="text-caption text-muted mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                    <div>
                      <dt>Reporter</dt>
                      <dd className="text-ink truncate">{i.reporterName ?? "—"}</dd>
                    </div>
                    <div>
                      <dt>Start</dt>
                      <dd className="text-ink">{i.startDate ?? "—"}</dd>
                    </div>
                    <div>
                      <dt>End</dt>
                      <dd className="text-ink">{i.dueDate ?? "—"}</dd>
                    </div>
                    <div>
                      <dt>Resolved</dt>
                      <dd className="text-ink">{i.resolvedAt ?? "—"}</dd>
                    </div>
                  </dl>
                </li>
              );
            })}
          </ul>

          <div className="bg-surface-card border-hairline hidden overflow-x-auto rounded-lg border md:block">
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
                {issues.map((i) => {
                  const typeMeta = TypeIcons[i.issueType ?? "Task"];
                  const TypeIcon = typeMeta?.icon;

                  const priorityKey = i.priority == null ? "None" : String(i.priority);
                  const priorityMeta = PriorityIcons[priorityKey] ?? PriorityIcons.None;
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
                          {TypeIcon && <TypeIcon size={14} className="shrink-0" style={{ color: typeMeta.color }} />}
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
                          {priorityKey}
                        </div>
                      </td>

                      <td className="p-3">
                        <span className={`text-caption rounded px-2 py-1 font-medium ${statusStyle}`}>
                          {formatStatus(statusKey)}
                        </span>
                      </td>

                      <td className="text-muted p-3">{i.startDate ?? "—"}</td>
                      <td className="text-muted p-3">{i.dueDate ?? "—"}</td>
                      <td className="text-muted p-3">{i.resolvedAt ?? "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
