import { Link, useParams } from "react-router";
import { useDeleteBoard, useGetBoards, useProjectAdmin } from "../hooks/useProjectQueries";
import { useState } from "react";
import type { GetAllBoard } from "../types/Index";
import { Pencil, Plus, Trash } from "lucide-react";
import BoardForm from "../components/Projects/BoardForm";

const iconBtn =
  "border-hairline text-muted hover:bg-canvas-soft transition-normal shrink-0 rounded-md border p-2.5 hover:-translate-y-px sm:p-2";

export default function BoardPicker() {
  const { projectId } = useParams();
  const { data: boards, isLoading, error } = useGetBoards(Number(projectId));
  const deleteBoard = useDeleteBoard(Number(projectId));
  const isAdmin = useProjectAdmin(Number(projectId));
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingBoard, setEditingBoard] = useState<GetAllBoard | null>(null);

  function handleDelete(id: number, name: string) {
    if (id === undefined) return;
    if (!window.confirm(`Delete board "${name}"? This can't be undone`)) return;
    deleteBoard.mutate(id);
  }

  return (
    <section className="mx-auto w-full max-w-2xl px-6 py-10 md:px-4 md:py-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-display-md font-bold">All Boards</h1>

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
            <div
              key={board.id}
              className="border-hairline flex items-center justify-between gap-4 rounded-md border p-4 md:gap-3 md:p-3"
            >
              <div className="min-w-0">
                <p className="truncate font-medium">{board.name}</p>
                <Link to={`/project/${projectId}/summary/${board.id}`} className="text-primary text-body-sm">
                  Open board →
                </Link>
              </div>

              {isAdmin && (
                <div className="flex shrink-0 gap-4 md:gap-2">
                  <button type="button" onClick={() => setEditingBoard(board)} className={`${iconBtn} hover:text-ink`}>
                    <Pencil size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(board.id, board.name)}
                    disabled={deleteBoard.isPending}
                    className={`${iconBtn} hover:text-semantic-error`}
                  >
                    <Trash size={16} />
                  </button>
                </div>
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
