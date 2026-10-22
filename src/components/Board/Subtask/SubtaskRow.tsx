import { Link2 } from "lucide-react";
import type { SubtaskIssue } from "../../../types/Index";
import { NavLink } from "react-router";

export default function SubtaskRow({ issueId, issueKey, title, priority, assigneeInitials, status, avatarColor }: SubtaskIssue) {
  return (
    <tr className="border-hairline hover:bg-canvas-soft border-b transition-colors duration-200 last:border-b-0">
      <td className="px-2 py-2.5">
        <div className="flex items-center gap-1.5 overflow-hidden">
          <Link2 size={14} className="text-primary shrink-0" />
          <NavLink
            to={`?task=${issueId}`}
            className="text-primary shrink-0 text-sm transition-colors duration-200 hover:underline hover:opacity-80"
          >
            {issueKey}
          </NavLink>
          <span className="text-ink truncate text-sm">{title}</span>
        </div>
      </td>

      <td className="text-muted text-sm">{priority}</td>

      <td className="px-4 py-2.5">
        <div
          className="text-body flex h-5.5 w-5.5 items-center justify-center rounded-full text-[10px] font-semibold"
          style={{ backgroundColor: avatarColor }}
        >
          {assigneeInitials}
        </div>
      </td>

      <td className="py-2.5">
        <span className="">{status}</span>
      </td>
    </tr>
  );
}
