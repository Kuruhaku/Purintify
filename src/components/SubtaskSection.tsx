import { Link2, List, MoreHorizontal, Plus } from "lucide-react";

function SubtaskRow({ subtaskKey, summary, priority, assigneeIntials, status }) {
  const statusStyles = {
    "To do": "bg-hairline-soft text-ink",
    "In progress": "bg-primary/10 text-primary",
    Done: "bg-semantic-success/10 text-semantic-success",
  };

  return (
    <tr className="border-hairline border-b last:border-b-0">
      <td className="px-2 py-2.5">
        <div className="flex items-center gap-1.5 overflow-hidden">
          <Link2 size={14} className="text-primary shrink-0" />
          <a href="#" className="text-primary shrink-0 text-sm hover:underline">
            {subtaskKey}
          </a>
          <span className="text-ink truncate text-sm">{summary}</span>
        </div>
      </td>

      <td className="text-muted px-2 py-2.5 text-sm">{priority}</td>

      <td className="px-2 py-2.5">
        <div className="bg-hairline-soft items-cent text-body flex h-5.5 w-5.5 justify-center rounded-full text-[10px] font-semibold">
          {assigneeIntials}
        </div>
      </td>

      <td className="px-2 py-2.5">
        <span className="">{status}</span>
      </td>
    </tr>
  );
}

export default function SubtasksSections({ subtask }) {
  const total = subtask.length;
  console.log(total);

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
          <div className="bg-semantic-success h-full transition-all" />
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
          <tr className="border-hairline border-b">
            <th className="text-muted px-2 py-1.5 text-left text-sm font-medium">Work</th>
            <th className="text-muted px-2 py-1.5 text-left text-sm font-medium">Priority</th>
            <th className="text-muted px-2 py-1.5 text-left text-sm font-medium">Asssignee</th>
            <th className="text-muted px-2 py-1.5 text-left text-sm font-medium">Status</th>
          </tr>
        </thead>

        <tbody>
          {subtask.map((s) => (
            <SubtaskRow key={s.subtaskKey} {...s} />
          ))}
        </tbody>
      </table>
    </section>
  );
}
