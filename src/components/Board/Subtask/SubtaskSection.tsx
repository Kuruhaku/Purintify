import type { SubtaskIssue } from "../../../types/Index";
import SubtaskRow from "./SubtaskRow";

interface SubtaskSectionProps {
  subtask: SubtaskIssue[] | null | undefined;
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
