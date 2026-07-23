import BoardCard from "./BoardCard";
import type { IssuesSummary } from "../../types/Index";

interface BoardColumnProps {
  title: string;
  data: IssuesSummary[];
  onCardClick: (id: string) => void;
}

export default function BoardColumn({ title, data, onCardClick }: BoardColumnProps) {
  const dataCard = data
    .filter((i) => i.status === title)
    .map((issue) => <BoardCard key={issue.id} data={issue} onClick={() => onCardClick(issue.id)} />);

  return (
    <div className="dashboard-column bg-surface-card/40 flex w-1/4 flex-col gap-4 rounded-2xl p-3">
      <div className="column-header bg-">
        <h1>{title}</h1>
      </div>

      <div className="column-card flex flex-col gap-4">{dataCard}</div>
    </div>
  );
}
