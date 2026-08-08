import { useState } from "react";
import { useParams } from "react-router";
import { useBoard } from "../hooks/useProjectQueries";
import BoardColumn from "../components/Board/BoardColumn";
import BoardTask from "../components/Board/BoardTask";
import { groupBoardIssuesByStatus } from "../data/ApiFetch";

export default function Dashboard() {
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const { projectId, boardId } = useParams();
  const { data: issues, isLoading, error } = useBoard(Number(projectId), Number(boardId));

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
        <p>Couldn't load this board.</p>
      </div>
    );
  }

  if (!issues) {
    return (
      <div className="py-10 text-center">
        <p>No issues yet.</p>
      </div>
    );
  }

  const columns = groupBoardIssuesByStatus(issues);
  console.log(columns);

  const generateBoardColumn = Object.entries(columns).map(([status, issues]) => (
    <BoardColumn key={status} title={status} data={issues} onCardClick={setSelectedIssueId} />
  ));

  return (
    <section
      className={`dashboard-container flex flex-col gap-5 py-5 ${selectedIssueId ? "overflow-hidden" : "overflow-y-auto"}`}
    >
      <div className="dashboard-query flex flex-row items-center justify-between">
        <div className="query-leftside flex flex-row items-center gap-10">
          <input className="text-input" type="text" />
          <button className="text-input flex items-center">Filter</button>
        </div>

        <div className="query-rightside flex flex-row gap-4">
          <button className="text-input flex items-center">Complete Sprint</button>
        </div>
      </div>

      <div className="dashboard-ticket flex flex-row gap-4">{generateBoardColumn}</div>

      {selectedIssueId && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/70" onClick={() => setSelectedIssueId(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <BoardTask issueId={selectedIssueId} onClose={() => setSelectedIssueId(null)} />
          </div>
        </div>
      )}
    </section>
  );
}
