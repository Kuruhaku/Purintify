import { Astroid, ChevronDown, Eye, Lock, Share, Sparkle, X, Zap } from "lucide-react";
import SubtasksSections from "./SubtaskSection";

export default function BoardTask() {
  const subtask = [
    {
      subtaskKey: "SCRUM-4",
      summary: "Subtask 2.1",
      priority: "None",
      assigneeInitials: "U",
      status: "To do",
    },
    {
      subtaskKey: "SCRUM-5",
      summary: "Subtask 2.1",
      priority: "None",
      assigneeInitials: "U",
      status: "To do",
    },
    {
      subtaskKey: "SCRUM-6",
      summary: "Subtask 2.1",
      priority: "None",
      assigneeInitials: "U",
      status: "To do",
    },
    {
      subtaskKey: "SCRUM-7",
      summary: "Subtask 2.1",
      priority: "None",
      assigneeInitials: "U",
      status: "To do",
    },
  ];

  const details = [
    { label: "Assignee", value: "Unassigned", muted: true },
    { label: "Priority", value: "None", muted: true },
    { label: "Parent", value: "None", muted: true },
    { label: "Due date", value: "None", muted: true },
    { label: "Labels", value: "None", muted: true },
    { label: "Team", value: "None", muted: true },
    { label: "Start date", value: "None", muted: true },
    { label: "Sprint", value: "SCRUM Sprint 0", muted: false },
    { label: "Story point estimate", value: "None", muted: true },
    { label: "Reporter", value: "ChunChun Maru", muted: false },
  ];

  function DetailRow({ label, value, muted = false }) {
    return (
      <div className="border-hairline flex items-start justify-between gap-4 border-b py-2.5 last:border-b-0">
        <span className="text-body-sm text-muted shrink-0">{label}</span>
        <span className={`text-body-sm text-right ${muted ? "text-muted" : "text-ink"}`}>{value}</span>
      </div>
    );
  }

  return (
    <div className="ticket-modal border-hairline mx-20 rounded-lg border p-10">
      <div className="ticket-modal-header flex flex-row items-center justify-between">
        <div className="ticket-modal-breadcrumb">
          <h1>Add epic / SCRUM-1</h1>
        </div>
        <div className="ticket-modal-actions flex gap-4">
          <button className="rounded border p-1.5">
            <Lock size={18} />
          </button>
          <button className="rounded border p-1.5">
            <Eye size={18} />
          </button>
          <button className="rounded border p-1.5">
            <Share size={18} />
          </button>
          <button className="rounded border p-1.5">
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
              className="font-display text-display-sm text-ink placeholder-muted w-full border-none bg-transparent p-0 outline-none focus:ring-0"
            ></input>
          </div>

          <div className="description mt-6">
            <h2 className="font-body text-title-sm text-ink mb-2 font-medium">Description</h2>
            <input
              type="text"
              name="description"
              id="description"
              placeholder="Testing"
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
            <button className="border-hairline-stong text-body-ssm text-ink hover:bg-canvas-sfot flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-medium transition-colors">
              To Do
              <ChevronDown size={14} className="text-muted" />
            </button>

            <button className="border-hairline text-muted hover-bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal">
              <Zap size={16} />
            </button>

            <button className="border-hairline text-body-sm text-body hover:bg-canvas-soft hover:text-ink ml-auto flex items-center gap-1.5 rounded-md border px-3 py-1.5 transition-colors">
              <Sparkle size={14} /> Improve Story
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
