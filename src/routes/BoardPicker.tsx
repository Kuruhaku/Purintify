import { Link, useParams } from "react-router";
import { useGetBoards } from "../hooks/useProjectQueries";

export default function BoardPicker() {
  const { projectId } = useParams();
  const { data: boards, isLoading, error } = useGetBoards(Number(projectId));

  if (isLoading) {
    return (
      <div className="py-10 text-center">
        <p>Loading Project</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-10 text-center text-red-600">
        <p>Couldn't load boards.</p>
      </div>
    );
  }

  if (!boards || boards.length === 0) {
    return (
      <div className="py-10 text-center">
        <p>No boards yet.</p>
      </div>
    );
  }

  console.log(boards);

  return (
    <section className="mx-auto max-w-2xl py-10">
      <h1 className="text-display-md mb-6 font-bold">All Boards</h1>

      <div className="flex flex-col gap-3">
        {boards.map((board) => {
          return (
            <div key={board.id} className="border-hairline rounded-md border p-4">
              <p className="font-medium">{board.name}</p>
              <Link to={`/project/${projectId}/summary/${board.id}`} className="text-primary text-body-sm">
                Open board →
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
