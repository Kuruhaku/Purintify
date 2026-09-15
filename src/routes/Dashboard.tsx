import { useParams, useSearchParams } from "react-router";
import { useBoard, useUserChoices } from "../hooks/useProjectQueries";
import BoardColumn from "../components/Board/BoardColumn";
import BoardTask from "../components/Board/BoardTask";
import { issuesByStatus } from "../data/ApiFetch";
import CreateIssue from "../components/Board/CreateIssue";
import { useState, useRef } from "react";
import type { BoardFilters } from "../types/Index";
import FilterPopOver from "../components/Board/FilterPopover";
import Login from "./Login";

export default function Dashboard() {
  const emptyFilters: BoardFilters = { issueType: [], status: [], assigneeId: [] };
  const searchRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilters] = useState<BoardFilters>(emptyFilters);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { projectId, boardId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedIssueId = searchParams.get("task");
  const isCreateOpen = searchParams.get("create") === "true";
  const { data: issues, isLoading, error } = useBoard(Number(projectId), Number(boardId));
  const { data: user } = useUserChoices();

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

  const handleEntered = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setSearch(searchRef.current?.value ?? "");
    }
  };

  function toggleFilter<K extends keyof BoardFilters>(key: K, value: BoardFilters[K][number]) {
    setFilters((prev) => {
      const current = prev[key] as BoardFilters[K][number][];
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      return { ...prev, [key]: next };
    });
  }

  const filterIssue = (issues ?? []).filter((i) => {
    const matchSearch = i.title.toLowerCase().includes(search.toLowerCase());
    const matchType = filter.issueType.length === 0 || filter.issueType.includes(i.issueType);
    const matchStatus = filter.status.length === 0 || filter.status.includes(i.status);
    const matchAssignee = filter.assigneeId.length === 0 || filter.assigneeId.includes(i.assigneeId ?? -1);

    return matchSearch && matchType && matchStatus && matchAssignee;
  });

  const columns = issuesByStatus(filterIssue);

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
          <input
            className="text-input hover:border-hairline-strong transition-colors duration-200"
            ref={searchRef}
            type="text"
            defaultValue={""}
            onKeyDown={handleEntered}
          />
          <div className="relative">
            <button onClick={() => setIsFilterOpen((prev) => !prev)} className="btn-secondary flex items-center">
              Filter
            </button>

            {isFilterOpen && (
              <div className="absolute top-full z-10 mt-2">
                <FilterPopOver filter={filter} onToggle={toggleFilter} onClear={() => setFilters(emptyFilters)} users={user} />
              </div>
            )}
          </div>

          <button
            onClick={openCreate}
            className="btn-secondary flex items-center transition-all duration-200 hover:-translate-y-px hover:opacity-90"
          >
            Create Issue
          </button>
        </div>

        <div className="query-rightside flex flex-row gap-4">
          <button className="btn-primary flex items-center transition-all duration-200 hover:-translate-y-px hover:opacity-90">
            Complete Sprint
          </button>
        </div>
      </div>

      {isLoading && <p className="py-10 text-center">Loading Project</p>}

      {error && <p className="py-10 text-center text-red-600">Couldn't load this board.</p>}

      {!isLoading && !error && issues?.length === 0 && <p className="py-10 text-center">No issues yet.</p>}

      {!isLoading && !error && issues && issues.length > 0 && (
        <div className="dashboard-ticket flex flex-row gap-4">{generateBoardColumn}</div>
      )}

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

      <Login />
    </section>
  );
}
