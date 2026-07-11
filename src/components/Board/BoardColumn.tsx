import BoardCard from "./BoardCard";
import type { BoardColumnProps } from "../../types";

export default function BoardColumn({ title }: BoardColumnProps) {
  return (
    <div className="dashboard-column bg-surface-card/40 flex flex-col gap-4 rounded-2xl p-3">
      <div className="column-header bg-">
        <h1>{title}</h1>
      </div>

      <div className="column-card flex flex-col gap-4">
        <BoardCard />
        <BoardCard />
        <BoardCard />
        <BoardCard />
        <BoardCard />
      </div>
    </div>
  );
}
