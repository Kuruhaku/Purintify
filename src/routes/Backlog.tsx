import { useParams, useSearchParams } from "react-router";
import BacklogCard from "../components/Backlog/BacklogCard";
import FilterPopOver from "../components/Board/FilterPopover";
import { useBacklog, useMoveIssueToSprint, useProjectsMembers } from "../hooks/useProjectQueries";
import type { BacklogIssue, BoardFilters } from "../types/Index";
import { useRef, useState } from "react";
import CreateSprintForm from "../components/Backlog/CreateSprint";
import BoardTask from "../components/Board/BoardTask";
import { DragDropProvider, DragOverlay, type DragEndEvent } from "@dnd-kit/react";
import { IssueRowView } from "../components/Backlog/IssueRow";

export default function Backlog() {
  const { projectId, boardId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const emptyFilters: BoardFilters = { issueType: [], status: [], assigneeId: [] };
  const searchRef = useRef<HTMLInputElement>(null);

  const { data: backlog, isLoading, error } = useBacklog(Number(projectId), Number(boardId));
  const { data: user } = useProjectsMembers(Number(projectId));
  const moveIssue = useMoveIssueToSprint(Number(projectId), Number(boardId));

  const [search, setSearch] = useState("");
  const [filter, setFilters] = useState<BoardFilters>(emptyFilters);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const isCreateOpen = searchParams.get("create") === "true";
  const selectedIssueId = searchParams.get("task");

  function toggleFilter<K extends keyof BoardFilters>(key: K, value: BoardFilters[K][number]) {
    setFilters((prev) => {
      const current = prev[key] as BoardFilters[K][number][];
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      return { ...prev, [key]: next };
    });
  }

  // const keyOf = (items: Items, id: number) => Object.keys(items).find((k) => items[k].includes(id));

  const filteredBacklog = (i: BacklogIssue) => {
    const matchSearch = i.title.toLowerCase().includes(search.toLowerCase());
    const matchType = filter.issueType.length === 0 || filter.issueType.includes(i.issueType);
    const matchStatus = filter.status.length === 0 || filter.status.includes(i.status);
    const matchAssignee = filter.assigneeId.length === 0 || filter.assigneeId.includes(i.assigneeId ?? -1);
    return matchSearch && matchType && matchStatus && matchAssignee;
  };

  const sprint = (backlog?.sprints ?? [])
    .filter((s) => s.state !== "close")
    .map((s) => ({ ...s, issues: s.issues.filter(filteredBacklog) }));

  const unassigned = (backlog?.unassigned ?? []).filter(filteredBacklog);

  const isEmpty = sprint.length === 0 && unassigned.length === 0;

  const allIssues = [...(backlog?.sprints.flatMap((s) => s.issues) ?? []), ...(backlog?.unassigned ?? [])];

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

  const handleEntered = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setSearch(searchRef.current?.value ?? "");
    }
  };

  function handleDragEnd(event: DragEndEvent) {
    if (event.canceled) return;

    const { source, target } = event.operation;
    if (!source || !target) return;

    const targetSprintId = (target.data?.sprintId ?? null) as number | null;
    const currentSprintId = backlog?.sprints.find((s) => s.issues.some((i) => i.id === source.id))?.id ?? null;
    if (currentSprintId === targetSprintId) return;

    moveIssue.mutate({ issueId: Number(source.id), data: { sprintId: targetSprintId } });
  }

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

      {!isLoading && !error && isEmpty && <p className="py-10 text-center">No issues yet.</p>}

      {!isLoading && !error && backlog && !isEmpty && (
        <DragDropProvider onDragEnd={handleDragEnd}>
          <div className="mb-10 flex flex-col gap-6">
            {sprint.map((s) => (
              <BacklogCard
                id={s.id}
                key={s.id}
                state={s.state}
                name={s.name}
                startDate={s.startDate}
                endDate={s.endDate}
                issues={s.issues}
                isBacklog={false}
                onIssueClick={openIssue}
              />
            ))}

            <BacklogCard key="backlog" name="Backlog" issues={unassigned} isBacklog={true} onIssueClick={openIssue} />
          </div>

          <DragOverlay>
            {(source) => {
              const issue = allIssues.find((i) => i.id === source.id);
              return issue ? <IssueRowView {...issue} onClick={() => {}} /> : null;
            }}
          </DragOverlay>
        </DragDropProvider>
      )}

      {isCreateOpen && <CreateSprintForm projectId={Number(projectId)} boardId={Number(boardId)} onClose={closeCreate} />}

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
