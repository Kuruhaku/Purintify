import { Link2, List, MoreHorizontal, Plus } from "lucide-react";
import type { SubtaskIssue } from "../../types/Index";
interface SubtaskSectionProps {
  subtask: SubtaskIssue[] | null | undefined;
}

function SubtaskRow({ issueKey, title, priority, assigneeInitials, status, avatarColor }: SubtaskIssue) {
  return (
    <tr className="border-hairline border-b last:border-b-0">
      <td className="px-2 py-2.5">
        <div className="flex items-center gap-1.5 overflow-hidden">
          <Link2 size={14} className="text-primary shrink-0" />
          <a href="#" className="text-primary shrink-0 text-sm hover:underline">
            {issueKey}
          </a>
          <span className="text-ink truncate text-sm">{title}</span>
        </div>
      </td>

      <td className="text-muted text-sm">{priority}</td>

      <td className="px-4 py-2.5">
        <div
          className="text-body flex h-5.5 w-5.5 items-center justify-center rounded-full text-[10px] font-semibold"
          style={{ backgroundColor: avatarColor }}
        >
          {assigneeInitials}
        </div>
      </td>

      <td className="py-2.5">
        <span className="">{status}</span>
      </td>
    </tr>
  );
}

export default function SubtasksSections({ subtask }: SubtaskSectionProps) {
  console.log(subtask);
  const items = subtask ?? [];
  const totalSubtask = items.length;
  const hasSubtasks = totalSubtask > 0;
  const remainingSubTask = items.filter((s) => s.status === "Done").length;
  const percentDone = hasSubtasks ? Math.round((remainingSubTask / totalSubtask) * 100) : 0;

  return (
    <section className="bg-surface-card border-hairline rounded-lg border p-5">
      <header className="mb-3 flex items-center justify-between">
        <p className="text-ink text-[15px] font-semibold">Sub Tasks</p>
        <div className="text-muted flex items-center gap-3">
          <button className="hover:text-ink">
            <MoreHorizontal size={18} />
          </button>
          <button className="hover:text-ink">
            <List size={18} />
          </button>
          <button className="hover:text-ink">
            <Plus size={18} />
          </button>
        </div>
      </header>

      <div className="mb-3.5 flex items-center gap-2.5">
        <div className="bg-hairline-soft h-1.5 flex-1 overflow-hidden rounded-full">
          <div className="bg-semantic-success h-full w-full transition-all" style={{ width: `${percentDone}%` }} />
        </div>
        <span className="text-muted text-xs whitespace-nowrap">% done</span>
      </div>

      <table className="w-full table-fixed border-collapse">
        <colgroup>
          <col className="w-[55%]" />
          <col className="w-[15%]" />
          <col className="w-[15%]" />
          <col className="w-[15%]" />
        </colgroup>
        <thead>
          <tr className="border-hairline text-muted border-b text-left text-sm font-medium">
            <th className="py-1.5">Work</th>
            <th className="py-1.5">Priority</th>
            <th className="py-1.5">Assignee</th>
            <th className="py-1.5">Status</th>
          </tr>
        </thead>

        <tbody>
          {items.map((s) => (
            <SubtaskRow key={s.issueKey} {...s} />
          ))}
        </tbody>
      </table>
    </section>
  );
}
