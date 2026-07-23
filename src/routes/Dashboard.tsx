import { useState } from "react";
import BoardColumn from "../components/Board/BoardColumn";
import { getIssuesByStatus } from "../data/selectors";

import BoardTask from "../components/Board/BoardTask";

const getIssues = getIssuesByStatus("s1");
console.log(getIssues);

export default function Dashboard() {
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);

  const generateBoardColumn = Object.entries(getIssues).map(([status, issues]) => (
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
