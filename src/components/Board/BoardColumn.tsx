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
    <div
      ref={ref}
      className="dashboard-column bg-surface-card/40 flex min-h-100 w-[85vw] shrink-0 snap-start flex-col gap-4 rounded-2xl p-3 sm:w-72 md:w-full md:max-w-none md:shrink lg:w-1/4"
    >
      <div className="column-header bg-surface-card/60 sticky top-0 flex items-center justify-between rounded-md px-2 py-1.5">
        <h1 className="text-body-sm text-ink font-medium">{title}</h1>
        <span className="text-muted text-body-sm">{data.length}</span>
      </div>

      <div className="column-card flex flex-col gap-4">{dataCard}</div>
    </div>
  );
}
