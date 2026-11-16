import { useParams, useSearchParams } from "react-router";
import BacklogCard from "../components/Backlog/BacklogCard";
import FilterPopOver from "../components/Board/FilterPopover";
import { useBacklog, useMoveIssueToSprint, useProjectsMembers } from "../hooks/useProjectQueries";
import type { BacklogIssue, BoardFilters } from "../types/Index";
import { useDeferredValue, useMemo, useState } from "react";
import CreateSprintForm from "../components/Backlog/CreateSprint";
import BoardTask from "../components/Board/BoardTask";
import { DragDropProvider, DragOverlay, type DragEndEvent } from "@dnd-kit/react";
import { IssueRowView } from "../components/Backlog/IssueRow";
import { ModalOverlay } from "../components/Backlog/Modal";

const emptyFilters: BoardFilters = { issueType: [], status: [], assigneeId: [] };

export default function Backlog() {
  const { projectId, boardId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const { data: backlog, isLoading, error } = useBacklog(Number(projectId), Number(boardId));
  const { data: user } = useProjectsMembers(Number(projectId));
  const moveIssue = useMoveIssueToSprint(Number(projectId), Number(boardId));

  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);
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

  function updateParams(change: (p: URLSearchParams) => void) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      change(next);
      return next;
    });
  }

  const { sprint, unassigned } = useMemo(() => {
    const needle = deferredSearch.trim().toLowerCase();

    const matches = (i: BacklogIssue) =>
      i.title.toLowerCase().includes(needle) &&
      (filter.issueType.length === 0 || filter.issueType.includes(i.issueType)) &&
      (filter.status.length === 0 || filter.status.includes(i.status)) &&
      (filter.assigneeId.length === 0 || filter.assigneeId.includes(i.assigneeId ?? -1));

    return {
      sprint: (backlog?.sprints ?? [])
        .filter((s) => s.state !== "close")
        .map((s) => ({ ...s, issues: s.issues.filter(matches) })),
      unassigned: (backlog?.unassigned ?? []).filter(matches),
    };
  }, [backlog, deferredSearch, filter]);

  const isEmpty = sprint.length === 0 && unassigned.length === 0;

  const openCreate = () => updateParams((p) => p.set("create", "true"));
  const closeCreate = () => updateParams((p) => p.delete("create"));
  const openIssue = (id: number) => updateParams((p) => p.set("task", String(id)));
  const closeIssue = () => updateParams((p) => p.delete("task"));

  function handleDragEnd(event: DragEndEvent) {
    if (event.canceled) return;

    const { source, target } = event.operation;
    if (!source || !target) return;

    const targetSprintId = (target.data?.sprintId ?? null) as number | null;
    const currentSprintId = backlog?.sprints.find((s) => s.issues.some((i) => i.id === source.id))?.id ?? null;
    if (currentSprintId === targetSprintId) return;

    moveIssue.mutate({ issueId: Number(source.id), data: { sprintId: targetSprintId } });
  }

  console.log("doc:", document.documentElement.scrollHeight, "window:", innerHeight);
  console.table(
    [...document.body.children].map((e) => ({
      tag: e.tagName,
      id: e.id,
      class: String(e.className).slice(0, 40),
      top: Math.round(e.getBoundingClientRect().top + scrollY),
      height: Math.round(e.getBoundingClientRect().height),
    })),
  );

  return (
    <section>
      <div className="backlog-query flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:py-6">
        <div className="relative flex items-center gap-3">
          <input
            className="text-input hover:border-hairline-strong min-w-0 flex-1 text-base transition-colors duration-200 sm:w-64 sm:flex-none sm:text-sm"
            type="search"
            inputMode="search"
            enterKeyHint="search"
            aria-label="Search issues"
            placeholder="Search issues"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="sm:relative">
            <button
              type="button"
              onClick={() => setIsFilterOpen((prev) => !prev)}
              aria-expanded={isFilterOpen}
              className="btn-secondary flex min-h-11 items-center transition-all duration-200 hover:-translate-y-px hover:opacity-90 sm:min-h-0"
            >
              Filter
            </button>
            {isFilterOpen && (
              <div className="absolute top-full right-0 left-0 z-10 mt-2 sm:right-auto">
                <FilterPopOver filter={filter} onToggle={toggleFilter} onClear={() => setFilters(emptyFilters)} users={user} />
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="btn-secondary flex min-h-11 w-full items-center justify-center transition-all duration-200 hover:-translate-y-px hover:opacity-90 sm:min-h-0 sm:w-auto"
        >
          Create Sprint
        </button>
      </div>

      {isLoading && <p className="py-10 text-center">Loading backlog…</p>}

      {error && <p className="py-10 text-center text-red-600">Couldn't load this board.</p>}

      {!isLoading && !error && isEmpty && <p className="py-10 text-center">No issues yet.</p>}

      {!isLoading && !error && backlog && !isEmpty && (
        <DragDropProvider onDragEnd={handleDragEnd}>
          <div className="mb-10 flex flex-col gap-4 sm:gap-6">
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
              const issue = [...backlog.sprints.flatMap((s) => s.issues), ...backlog.unassigned].find((i) => i.id === source.id);
              return issue ? <IssueRowView {...issue} onClick={() => {}} /> : null;
            }}
          </DragOverlay>
        </DragDropProvider>
      )}

      {isCreateOpen && <CreateSprintForm projectId={Number(projectId)} boardId={Number(boardId)} onClose={closeCreate} />}

      {selectedIssueId && (
        <ModalOverlay onClose={closeIssue} closeOnBackdrop>
          <BoardTask
            projectId={Number(projectId)}
            boardId={Number(boardId)}
            issueId={Number(selectedIssueId)}
            onClose={closeIssue}
          />
        </ModalOverlay>
      )}
    </section>
  );
}
