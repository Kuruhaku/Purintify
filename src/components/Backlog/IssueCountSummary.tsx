export interface IssueCountSummaryProps {
  todo: number;
  inProgress: number;
  done: number;
}

const items = [
  { key: "todo", label: "To do" },
  { key: "inProgress", label: "In progress" },
  { key: "done", label: "Done" },
] as const;

export default function IssueCountSummary(props: IssueCountSummaryProps) {
  return (
    <div className="relative flex items-center gap-2 sm:gap-4">
      {items.map(({ key, label }) => (
        <div key={key} title={label} className="border-hairline text-body-sm rounded-md border px-3 py-1 sm:px-4">
          <span className="sr-only">{label}: </span>
          <span>{props[key]}</span>
        </div>
      ))}
    </div>
  );
}
