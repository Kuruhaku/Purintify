import { useParams, useSearchParams } from "react-router";
import BacklogCard from "../components/Backlog/BacklogCard";
import FilterPopOver from "../components/Board/FilterPopover";
import { useBacklog, useUserChoices } from "../hooks/useProjectQueries";
import type { BoardFilters } from "../types/Index";
import { useRef, useState } from "react";
import CreateSprintForm from "../components/Backlog/CreateSprint";

export default function Backlog() {
  const emptyFilters: BoardFilters = { issueType: [], status: [], assigneeId: [] };
  const searchRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilters] = useState<BoardFilters>(emptyFilters);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { projectId, boardId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const isCreateOpen = searchParams.get("create") === "true";
  const { data: backlog, isLoading, error } = useBacklog(Number(projectId), Number(boardId));
  const { data: user } = useUserChoices();

  function toggleFilter<K extends keyof BoardFilters>(key: K, value: BoardFilters[K][number]) {
    setFilters((prev) => {
      const current = prev[key] as BoardFilters[K][number][];
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      return { ...prev, [key]: next };
    });
  }

  const filteredBacklog = (backlog ?? []).map((sprint) => ({
    ...sprint,
    issues: sprint.issues.filter((i) => {
      const matchSearch = i.title.toLowerCase().includes(search.toLowerCase());
      const matchType = filter.issueType.length === 0 || filter.issueType.includes(i.issueType);
      const matchStatus = filter.status.length === 0 || filter.status.includes(i.status);
      const matchAssignee = filter.assigneeId.length === 0 || filter.assigneeId.includes(i.assigneeId ?? -1);
      return matchSearch && matchType && matchStatus && matchAssignee;
    }),
  }));

  const openCreate = () =>
    setSearchParams((prev) => {
      prev.set("create", "true");
      return prev;
    });

  const closeCreate = () =>
    setSearchParams((prev) => {
      prev.delete("create", "true");
      return prev;
    });

  const handleEntered = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setSearch(searchRef.current?.value ?? "");
    }
  };

  const SprintCard = (filteredBacklog ?? []).map((sprint) => {
    return (
      <BacklogCard
        key={sprint.id}
        name={sprint.name}
        startDate={sprint.startDate}
        endDate={sprint.endDate}
        issues={sprint.issues}
      />
    );
  });

  return (
    <section>
      <div className="backlog-query flex flex-row items-center justify-between py-6">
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
        </div>

        <div>
          <button
            onClick={openCreate}
            className="btn-secondary flex items-center transition-all duration-200 hover:-translate-y-px hover:opacity-90"
          >
            Create Sprint
          </button>
        </div>
      </div>

      {isLoading && <p className="py-10 text-center">Loading Project</p>}

      {error && <p className="py-10 text-center text-red-600">Couldn't load this board.</p>}

      {!isLoading && !error && backlog?.length === 0 && <p className="py-10 text-center">No issues yet.</p>}

      {!isLoading && !error && backlog && backlog.length > 0 && <div className="mb-10 flex flex-col gap-6">{SprintCard}</div>}

      {isCreateOpen && <CreateSprintForm projectId={Number(projectId)} boardId={Number(boardId)} onClose={closeCreate} />}
    </section>
  );
}
