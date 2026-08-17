import { useParams, useSearchParams } from "react-router";
import { useBoard } from "../hooks/useProjectQueries";
import BoardColumn from "../components/Board/BoardColumn";
import BoardTask from "../components/Board/BoardTask";
import { issuesByStatus } from "../data/ApiFetch";
import CreateIssue from "../components/Board/CreateIssue";

export default function Dashboard() {
  const { projectId, boardId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedIssueId = searchParams.get("task");
  const isCreateOpen = searchParams.get("create") === "true";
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

  const openIssue = (id: number) =>
    setSearchParams((prev) => {
      prev.set("task", String(id));
      return prev;
    });

  const closeIssue = () =>
    setSearchParams((prev) => {
      prev.delete("task");
      return prev;
    });

  const openCreate = () =>
    setSearchParams((prev) => {
      prev.set("create", "true");
      return prev;
    });

  const closeCreate = () =>
    setSearchParams((prev) => {
      prev.delete("create");
      return prev;
    });

  const columns = issuesByStatus(issues);
  console.log(columns);

  const generateBoardColumn = Object.entries(columns).map(([status, issues]) => (
    <BoardColumn key={status} title={status} data={issues} onCardClick={openIssue} />
  ));

  return (
    <section
      className={`dashboard-container flex flex-col gap-5 py-5 ${selectedIssueId ? "overflow-hidden" : "overflow-y-auto"}`}
    >
      <div className="dashboard-query flex flex-row items-center justify-between">
        <div className="query-leftside flex flex-row items-center gap-10">
          <input className="text-input" type="text" />
          <button className="text-input flex items-center">Filter</button>
          <button onClick={openCreate} className="text-input flex items-center">
            Create Issue
          </button>
        </div>

        <div className="query-rightside flex flex-row gap-4">
          <button className="text-input flex items-center">Complete Sprint</button>
        </div>
      </div>

      <div className="dashboard-ticket flex flex-row gap-4">{generateBoardColumn}</div>

      {isCreateOpen && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/70" onClick={closeCreate}>
          <div onClick={(e) => e.stopPropagation()}>
            <CreateIssue projectId={Number(projectId)} boardId={Number(boardId)} onClose={closeCreate} />
          </div>
        </div>
      )}

      {selectedIssueId && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/70" onClick={closeIssue}>
          <div onClick={(e) => e.stopPropagation()}>
            <BoardTask
              projectId={Number(projectId)}
              boardId={Number(boardId)}
              issueId={Number(selectedIssueId)}
              onClose={closeIssue}
            />
          </div>
        </div>
      )}
    </section>
  );
}
