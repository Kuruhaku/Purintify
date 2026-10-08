import { Link, useParams } from "react-router";
import { useGetBoards, useProjectAdmin } from "../hooks/useProjectQueries";
import { useState } from "react";
import type { GetAllBoard } from "../types/Index";
import { Pencil, Plus } from "lucide-react";
import BoardForm from "../components/Projects/BoardForm";

export default function BoardPicker() {
  const { projectId } = useParams();
  const { data: boards, isLoading, error } = useGetBoards(Number(projectId));
  const isAdmin = useProjectAdmin(Number(projectId));
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingBoard, setEditingBoard] = useState<GetAllBoard | null>(null);

  return (
    <section className="mx-auto max-w-2xl py-10">
      <div className="mb-6 flex justify-between">
        <h1 className="text-display-md mb-6 font-bold">All Boards</h1>

        {isAdmin && (
          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="btn-secondary flex items-center gap-1.5 transition-all duration-200 hover:-translate-y-px hover:opacity-90"
          >
            <Plus size={16} /> Create Board
          </button>
        )}
      </div>

      {isLoading && <p className="py-10 text-center">Loading Project</p>}

      {error && <p className="py-10 text-center text-red-600">Couldn't load boards.</p>}

      {!isLoading && !error && boards?.length === 0 && <p className="py-10 text-center">No boards yet.</p>}

      <div className="flex flex-col gap-3">
        {boards?.map((board) => {
          return (
            <div key={board.id} className="border-hairline flex items-center justify-between gap-4 rounded-md border p-4">
              <div>
                <p className="font-medium">{board.name}</p>
                <Link to={`/project/${projectId}/summary/${board.id}`} className="text-primary text-body-sm">
                  Open board →
                </Link>
              </div>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setEditingBoard(board)}
                  className="border-hairline text-muted hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal hover:-translate-y-px"
                >
                  <Pencil size={16} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {isCreateOpen && <BoardForm projectId={Number(projectId)} onClose={() => setIsCreateOpen(false)} />}
      {editingBoard && <BoardForm projectId={Number(projectId)} board={editingBoard} onClose={() => setEditingBoard(null)} />}
    </section>
  );
}
