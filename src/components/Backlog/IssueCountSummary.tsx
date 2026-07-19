export interface IssueCountSummaryProps {
  todo: number;
  inProgress: number;
  done: number;
}

export default function IssueCountSummary({ todo, inProgress, done }: IssueCountSummaryProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="border-hairline text-body-sm rounded-md border px-4 py-1">
        <p>{todo}</p>
      </div>
      <div className="border-hairline text-body-sm rounded-md border px-4 py-1">
        <p>{inProgress}</p>
      </div>
      <div className="border-hairline text-body-sm rounded-md border px-4 py-1">
        <p>{done}</p>
      </div>
    </div>
  );
}
