import { useState } from "react";
import { Search } from "lucide-react";
import type { IssueStatus, IssueType, ProjectMember } from "../../types/Index";

interface BoardFilters {
  issueType: IssueType[];
  status: IssueStatus[];
  assigneeId: number[];
}

interface FilterPopOverProps {
  filter: BoardFilters;
  onToggle: <K extends keyof BoardFilters>(key: K, value: BoardFilters[K][number]) => void;
  onClear: () => void;
  users: ProjectMember[] | null | undefined;
}

type FilterField = "parent" | "assignee" | "status" | "workType";

const Filter_Fields: { key: FilterField; label: string }[] = [
  { key: "assignee", label: "Assignee" },
  { key: "status", label: "Status" },
  { key: "workType", label: "Work type" },
];

const Status_Options: { value: IssueStatus; label: string; color: string }[] = [
  { value: "Todo", label: "To Do", color: "bg-hairline-soft text-ink" },
  { value: "InProgress", label: "In Progress", color: "bg-primary/20 text-primary" },
  { value: "InReview", label: "In Review", color: "bg-blue-500/20 text-blue-400" },
  { value: "Done", label: "Done", color: "bg-semantic-success/20 text-semantic-success" },
];

const Type_Options: IssueType[] = ["Epic", "Story", "Task", "Bug", "Subtask"];

const clearBtn =
  "text-muted hover:text-ink hover:bg-canvas-soft shrink-0 px-3 py-2 text-left text-sm whitespace-nowrap transition-colors duration-200";

export default function FilterPopOver({ filter, onToggle, onClear, users }: FilterPopOverProps) {
  const [activeField, setActiveField] = useState<FilterField>("status");
  const [valueSearch, setValueSearch] = useState("");

  const statusOptions = Status_Options.filter((o) => o.label.toLowerCase().includes(valueSearch.toLowerCase()));
  const typeOptions = Type_Options.filter((t) => t.toLowerCase().includes(valueSearch.toLowerCase()));
  const assigneeOptions = (users ?? []).filter((u) => u.displayName.toLowerCase().includes(valueSearch.toLowerCase()));

  const currentSelectedCount =
    activeField === "status"
      ? filter.status.length
      : activeField === "workType"
        ? filter.issueType.length
        : activeField === "assignee"
          ? filter.assigneeId.length
          : 0;

  return (
    <div className="bg-canvas border-hairline flex w-[min(90vw,26rem)] flex-col overflow-hidden rounded-lg border shadow-lg sm:w-105 sm:flex-row">
      <div className="border-hairline flex shrink-0 flex-col border-b py-1 sm:w-32 sm:justify-between sm:border-r sm:border-b-0 sm:py-2">
        <div className="flex flex-row overflow-x-auto sm:flex-col sm:overflow-visible">
          {Filter_Fields.map((f) => (
            <button
              key={f.key}
              onClick={() => {
                setActiveField(f.key);
                setValueSearch("");
              }}
              className={`shrink-0 border-l-2 px-3 py-2 text-left text-sm whitespace-nowrap transition-colors duration-200 sm:w-full ${
                activeField === f.key
                  ? "border-primary bg-canvas-soft text-ink font-medium"
                  : "text-muted hover:text-ink hover:bg-canvas-soft border-transparent"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <button onClick={onClear} className={`${clearBtn} border-l-2 border-transparent sm:hidden`}>
          Clear all
        </button>
      </div>

      <div className="flex flex-1 flex-col">
        <div className="border-hairline border-b p-2">
          <div className="bg-canvas-soft flex items-center gap-2 rounded-md px-2 py-1.5">
            <Search size={14} className="text-muted shrink-0" />
            <input
              value={valueSearch}
              onChange={(e) => setValueSearch(e.target.value)}
              className="text-ink placeholder-muted w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        <div className="max-h-60 overflow-y-auto py-1">
          {activeField === "status" &&
            statusOptions.map((o) => (
              <label
                key={o.value}
                className="hover:bg-canvas-soft flex cursor-pointer items-center gap-2 px-3 py-2 text-sm transition-colors duration-200"
              >
                <input type="checkbox" checked={filter.status.includes(o.value)} onChange={() => onToggle("status", o.value)} />
                <span className={`rounded px-2 py-0.5 text-xs font-medium ${o.color}`}>{o.label}</span>
              </label>
            ))}

          {activeField === "workType" &&
            typeOptions.map((t) => (
              <label
                key={t}
                className="hover:bg-canvas-soft flex cursor-pointer items-center gap-2 px-3 py-2 text-sm transition-colors duration-200"
              >
                <input type="checkbox" checked={filter.issueType.includes(t)} onChange={() => onToggle("issueType", t)} />
                <span className="text-ink">{t}</span>
              </label>
            ))}

          {activeField === "assignee" &&
            assigneeOptions.map((u) => (
              <label
                key={u.id}
                className="hover:bg-canvas-soft flex cursor-pointer items-center gap-2 px-3 py-2 text-sm transition-colors duration-200"
              >
                <input type="checkbox" checked={filter.assigneeId.includes(u.id)} onChange={() => onToggle("assigneeId", u.id)} />
                <span className="text-ink">{u.displayName}</span>
              </label>
            ))}
        </div>

        <div className="border-hairline text-muted flex items-center justify-between border-t px-3 py-2 text-xs">
          <button
            onClick={() => {
              if (activeField === "status") filter.status.forEach((v) => onToggle("status", v));
              if (activeField === "workType") filter.issueType.forEach((v) => onToggle("issueType", v));
              if (activeField === "assignee") filter.assigneeId.forEach((v) => onToggle("assigneeId", v));
            }}
            className={
              currentSelectedCount > 0
                ? "hover:text-ink transition-colors duration-200"
                : "cursor-default opacity-40 transition-colors duration-200"
            }
            disabled={currentSelectedCount === 0}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
