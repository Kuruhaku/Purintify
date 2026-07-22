import { ChevronDown, Eye, Lock, Share, X, Zap } from "lucide-react";
import SubtasksSections from "./SubtaskSection";
import { getIssueDetail } from "../../data/selectors";

interface DetailRowParam {
  label: string;
  value: string;
  muted: boolean;
}

interface BoardTaskProps {
  issueId: string;
  onClose: () => void;
}

export default function BoardTask({ issueId, onClose }: BoardTaskProps) {
  const issue = getIssueDetail(issueId);
  if (!issue) return null;
  console.log(issue);

  const subtask = [
    {
      subtaskKey: "SCRUM-4",
      summary: "Subtask 2.1",
      priority: "None",
      assigneeIntials: "U",
      status: "To do",
    },
  ];

  const details = [
    { label: "Assignee", value: issue.assignee ? issue.assignee.name : "Unassigned", muted: !issue.assignee },
    { label: "Priority", value: issue.priority ?? "None", muted: !issue.priority || issue.priority === "None" },
    { label: "Parent", value: issue.parent ? issue.parent.title : "None", muted: !issue.parent },
    { label: "Due date", value: issue.dueDate ?? "None", muted: !issue.dueDate },
    {
      label: "Labels",
      value: issue.labels.length ? issue.labels.map((l) => l.name).join(", ") : "None",
      muted: !issue.labels.length,
    },
    { label: "Team", value: issue.team ?? "None", muted: !issue.team },
    { label: "Start date", value: issue.startDate ?? "None", muted: !issue.startDate },
    { label: "Sprint", value: issue.sprintName ?? "None", muted: !issue.sprintName },
    {
      label: "Story point estimate",
      value: issue.estimate != null ? String(issue.estimate) : "None",
      muted: issue.estimate == null,
    },
    { label: "Reporter", value: issue.reporter ? issue.reporter.name : "Unassigned", muted: !issue.reporter },
  ];

  function DetailRow({ label, value, muted = false }: DetailRowParam) {
    return (
      <div className="border-hairline flex items-start justify-between gap-4 border-b py-2.5 last:border-b-0">
        <span className="text-body-sm text-muted shrink-0">{label}</span>
        <span className={`text-body-sm text-right ${muted ? "text-muted" : "text-ink"}`}>{value}</span>
      </div>
    );
  }

  return (
    <div className="ticket-modal bg-canvas border-hairline mx-20 rounded-lg border p-10">
      <div className="ticket-modal-header flex flex-row items-center justify-between">
        <div className="ticket-modal-breadcrumb">
          <h1>
            {issue.id} / {issue.key}
          </h1>
        </div>
        <div className="ticket-modal-actions text-muted flex gap-4">
          <button className="border-hairline hover-bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal">
            <Lock size={18} />
          </button>
          <button className="border-hairline hover-bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal">
            <Eye size={18} />
          </button>
          <button className="border-hairline hover-bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal">
            <Share size={18} />
          </button>
          <button
            onClick={onClose}
            className="border-hairline hover-bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="ticket-modal-body mt-10 flex gap-10">
        <div className="ticket-panel-main flex-2">
          <div className="title">
            <input
              type="text"
              name="title"
              id="title"
              placeholder="Title"
              value={issue.title}
              readOnly
              className="font-display text-display-sm text-ink placeholder-muted w-full border-none bg-transparent p-0 outline-none focus:ring-0"
            ></input>
          </div>

          <div className="description mt-6">
            <h2 className="font-body text-title-sm text-ink mb-2 font-medium">Description</h2>
            <input
              type="text"
              name="description"
              id="description"
              value={issue.description ? issue.description : "Testing"}
              readOnly
              className="font-body text-body-md text-body placeholder-muted bg-canvas-soft border-hairline focus:border-hairline-strong w-full rounded-md border px-3 py-2 outline-none"
            ></input>
          </div>

          <div className="subtask mt-6">
            <SubtasksSections subtask={subtask} />
          </div>

          <div className="comment mt-6">
            <div className="quick-actions"></div>
            <h2 className="font-body text-title-sm text-ink mb-2 font-medium">Comment</h2>
            <textarea
              rows={4}
              placeholder="Testing"
              className="font-body text-body-md text-body placeholder-muted bg-canvas-soft border-hairline focus:border-hairline-strong w-full resize-none rounded-md border px-3 py-2 outline-none"
            ></textarea>
          </div>
        </div>

        <div className="ticket-panel-sidebar flex-1">
          <div className="status-bar flex items-center gap-2">
            <button className="border-hairline text-body-sm text-ink hover:bg-canvas-soft flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-medium transition-colors">
              To Do
              <ChevronDown size={14} className="text-muted" />
            </button>

            <button className="border-hairline text-muted hover-bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal">
              <Zap size={16} />
            </button>
          </div>

          <div className="details border-hairline bg-surface-card mt-4 rounded-lg border p-5">
            <h2 className="font-body text-title-sm text-ink mb-1 font-medium">Details</h2>

            <div className="flex flex-col">
              {details.map((row) => (
                <DetailRow key={row.label} {...row} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
