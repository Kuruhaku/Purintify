import { useId } from "react";
import type { SubtaskIssue } from "../../../types/Index";
import SubtaskRow from "./SubtaskRow";

interface SubtaskSectionProps {
  subtask: SubtaskIssue[] | null | undefined;
}

export default function SubtasksSections({ subtask }: SubtaskSectionProps) {
  const headingId = useId();
  const items = subtask ?? [];
  const totalSubtask = items.length;
  const hasSubtasks = totalSubtask > 0;
  const remainingSubTask = items.filter((s) => s.status === "Done").length;
  const percentDone = hasSubtasks ? Math.round((remainingSubTask / totalSubtask) * 100) : 0;

  return (
    <section aria-labelledby={headingId} className="bg-surface-card border-hairline @container rounded-lg border p-4 sm:p-5">
      <header className="mb-3 flex items-center justify-between">
        <h2 id={headingId} className="text-ink text-[0.9375rem] font-semibold">
          Sub Tasks
        </h2>
      </header>

      <div className="mb-3.5 flex items-center gap-2.5">
        <div
          role="progressbar"
          aria-label="Sub tasks completed"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentDone}
          className="bg-hairline-soft h-1.5 flex-1 overflow-hidden rounded-full"
        >
          <div className="bg-semantic-success h-full transition-all" style={{ width: `${percentDone}%` }} />
        </div>
        <span className="text-muted text-xs whitespace-nowrap">{percentDone}% done</span>
      </div>

      {hasSubtasks ? (
        <>
          <div
            aria-hidden="true"
            className="border-hairline text-muted hidden border-b px-2 py-1.5 text-left text-sm font-medium @xl:grid @xl:grid-cols-[11fr_3fr_3fr_3fr] @xl:gap-x-4"
          >
            <span>Work</span>
            <span>Priority</span>
            <span>Assignee</span>
            <span>Status</span>
          </div>

          <ul>
            {items.map((s) => (
              <SubtaskRow key={s.issueId} {...s} />
            ))}
          </ul>
        </>
      ) : (
        <p className="text-muted text-sm">No sub tasks yet</p>
      )}
    </section>
  );
}
