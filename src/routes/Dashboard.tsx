import { useState, useRef } from "react";
import { useParams, useSearchParams } from "react-router";
import { useBoard, usePatchIssue, useProjectsMembers } from "../hooks/useProjectQueries";
import { issuesByStatus } from "../data/ApiFetch";
import FilterPopOver from "../components/Board/FilterPopover";
import CreateIssue from "../components/Board/IssueForm/CreateIssue";
import BoardColumn from "../components/Board/BoardColumn";
import BoardTask from "../components/Board/BoardTask";
import { DragDropProvider, type DragEndEvent } from "@dnd-kit/react";
import type { BoardFilters, IssueStatus } from "../types/Index";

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
  const { data: user } = useProjectsMembers(Number(projectId));
  const moveIssue = usePatchIssue(Number(projectId), Number(boardId));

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

  const generateBoardColumn = Object.entries(columns).map(([status, issues]) => (
    <BoardColumn key={status} id={status} title={status} data={issues} onCardClick={openIssue} />
  ));

  function handleDragEnd(event: DragEndEvent) {
    if (event.canceled) return;

    const { source, target } = event.operation;
    if (!source || !target) return;

    const issue = issues?.find((i) => i.id === source.id);
    if (!issue || issue.status === target.id) return;

    console.log(target.id);
    moveIssue.mutate({ issueId: issue.id, data: { status: target.id as IssueStatus } });
  }

  return (
    <section>
      <div className="dashboard-query flex flex-row items-center justify-between py-6">
        <div className="query-leftside flex flex-row items-center gap-10">
          <input
            className="text-input hover:border-hairline-strong transition-colors duration-200"
            ref={searchRef}
            type="text"
            defaultValue={""}
            onKeyDown={handleEntered}
          />

          <div className="relative">
            <button
              onClick={() => setIsFilterOpen((prev) => !prev)}
              className="btn-secondary flex items-center transition-all duration-200 hover:-translate-y-px hover:opacity-90"
            >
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
      </div>

      {isLoading && <p className="py-10 text-center">Loading Project</p>}

      {error && <p className="py-10 text-center text-red-600">Couldn't load this board.</p>}

      {!isLoading && !error && issues?.length === 0 && <p className="py-10 text-center">No issues yet.</p>}

      {!isLoading && !error && issues && issues.length > 0 && (
        <DragDropProvider onDragEnd={handleDragEnd}>
          <div className="dashboard-ticket flex flex-row gap-4">{generateBoardColumn}</div>
        </DragDropProvider>
      )}

      {isCreateOpen && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/70" onClick={closeCreate}>
          <div className="w-full max-w-7xl" onClick={(e) => e.stopPropagation()}>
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
