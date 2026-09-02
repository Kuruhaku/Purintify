import { useParams } from "react-router";
import BacklogCard from "../components/Backlog/BacklogCard";
import FilterPopOver from "../components/Board/FilterPopover";
import { useBacklog, useUserChoices } from "../hooks/useProjectQueries";
import type { BoardFilters } from "../types/Index";
import { useState } from "react";

export default function Backlog() {
  const emptyFilters: BoardFilters = { issueType: [], status: [], assigneeId: [] };
  const [filter, setFilters] = useState<BoardFilters>(emptyFilters);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { projectId, boardId } = useParams();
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
      const matchType = filter.issueType.length === 0 || filter.issueType.includes(i.issueType);
      const matchStatus = filter.status.length === 0 || filter.status.includes(i.status);
      const matchAssignee = filter.assigneeId.length === 0 || filter.assigneeId.includes(i.assigneeId ?? -1);
      return matchType && matchStatus && matchAssignee;
    }),
  }));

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
          <input className="text-input" type="text" defaultValue={""} />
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
        </div>

        <div>
          <button className="btn-secondary flex items-center">Create Sprint</button>
        </div>
      </div>

      {isLoading && <p className="py-10 text-center">Loading Project</p>}

      {error && <p className="py-10 text-center text-red-600">Couldn't load this board.</p>}

      {!isLoading && !error && backlog?.length === 0 && <p className="py-10 text-center">No issues yet.</p>}

      {!isLoading && !error && backlog && backlog.length > 0 && <div className="mb-10 flex flex-col gap-6">{SprintCard}</div>}
    </section>
  );
}
