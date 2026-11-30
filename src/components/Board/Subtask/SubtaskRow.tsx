import { Link2 } from "lucide-react";
import type { SubtaskIssue } from "../../../types/Index";
import { NavLink } from "react-router";

export default function SubtaskRow({ issueId, issueKey, title, priority, assigneeInitials, status, avatarColor }: SubtaskIssue) {
  return (
    <li className="border-hairline hover:bg-canvas-soft grid grid-cols-1 gap-y-2 border-b px-2 py-3 transition-colors duration-200 last:border-b-0 @xl:grid-cols-[11fr_3fr_3fr_3fr] @xl:items-center @xl:gap-x-4 @xl:py-2.5">
      <div className="flex min-w-0 items-start gap-1.5 @xl:items-center">
        <Link2 aria-hidden="true" className="text-primary mt-0.5 size-[0.857rem] shrink-0 @xl:mt-0" />
        <NavLink
          to={`?task=${issueId}`}
          className="text-primary shrink-0 text-sm transition-colors duration-200 hover:underline hover:opacity-80"
        >
          {issueKey}
        </NavLink>
        <span className="text-ink min-w-0 text-sm wrap-break-word @xl:truncate">{title}</span>
      </div>

      <div className="flex flex-wrap items-center gap-x-10 gap-y-1.5 @xl:contents">
        <div className="flex items-center gap-1.5 text-sm">
          <span className="text-muted @xl:sr-only">Priority:</span>
          <span className="text-muted @xl:text-muted">{priority}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-muted text-sm @xl:sr-only">Assignee:</span>
          <div
            className="text-body flex size-5.5 items-center justify-center rounded-full text-[0.625rem] font-semibold"
            style={{ backgroundColor: avatarColor }}
          >
            {assigneeInitials}
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-sm">
          <span className="text-muted @xl:sr-only">Status:</span>
          <span className="text-ink">{status}</span>
        </div>
      </div>
    </li>
  );
}
