import BoardCard from "./BoardCard";
import type { BoardIssue } from "../../types/Index";
import { useDroppable } from "@dnd-kit/react";

interface BoardColumnProps {
  id: string;
  title: string;
  data: BoardIssue[];
  onCardClick: (id: number) => void;
}

export default function BoardColumn({ id, title, data, onCardClick }: BoardColumnProps) {
  const { ref } = useDroppable({
    id,
  });

  const dataCard = data.map((issue) => <BoardCard key={issue.id} data={issue} onClick={() => onCardClick(issue.id)} />);

  return (
    <div ref={ref} className="dashboard-column bg-surface-card/40 flex min-h-100 w-1/4 flex-col gap-4 rounded-2xl p-3">
      <div className="column-header bg-">
        <h1>{title}</h1>
      </div>

      <div className="column-card flex flex-col gap-4">{dataCard}</div>
    </div>
  );
}
