import { useState } from "react";
import { useComments, useCreateComment } from "../../hooks/useProjectQueries";

interface CommentSectionProps {
  projectId: number;
  boardId: number;
  issueId: number;
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function formatTime(iso: string) {
  const date = new Date(iso);
  const now = new Date();
  const time = date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

  const today = date.toDateString() === now.toDateString();
  if (today) return `Today at ${time}`;

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return "yesterday";

  return `${date.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })} at ${time}`;
}

function currentUser() {
  try {
    return JSON.parse(localStorage.getItem("user") ?? "null") as { displayName: string; avatarColor: string } | null;
  } catch {
    return null;
  }
}

export default function CommentSection({ projectId, boardId, issueId }: CommentSectionProps) {
  const { data: comments, isLoading } = useComments(projectId, boardId, issueId);
  const createComment = useCreateComment(projectId, boardId, issueId);
  const user = currentUser();

  const [draft, setDraft] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const isExpanded = isFocused || draft.length > 0;

  function handleSubmit() {
    const body = draft.trim();
    if (!body) return;

    createComment.mutate(
      { body },
      {
        onSuccess: () => {
          setDraft("");
          setIsFocused(false);
        },
      },
    );
  }

  return (
    <section className="bg-surface-card border-hairline rounded-lg border p-5">
      <header className="mb-4 flex items-center justify-between">
        <p className="text-ink text-sm font-semibold">Comments</p>
      </header>

      <div className="mb-6 flex items-start gap-3">
        <div
          className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
          style={{ backgroundColor: user?.avatarColor ?? "#9D00FF" }}
        >
          {user ? getInitials(user.displayName) : "?"}
        </div>

        <div className="min-w-0 flex-1">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onFocus={() => setIsFocused(true)}
            rows={isExpanded ? 3 : 1}
            placeholder="Add a comment…"
            className="font-body text-body-sm text-ink placeholder-muted bg-canvas-soft border-hairline hover:border-hairline-strong focus:border-primary w-full resize-none rounded-md border px-3 py-2 transition-all duration-200 outline-none"
          />

          {isExpanded && (
            <div className="mt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setDraft("");
                  setIsFocused(false);
                }}
                className="text-muted hover:text-ink hover:bg-canvas-soft rounded-md px-3 py-1.5 text-sm transition-colors duration-200"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={!draft.trim() || createComment.isPending}
                className="btn-primary rounded-md px-3 py-1.5 text-sm font-medium transition-all duration-200 hover:-translate-y-px hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {createComment.isPending ? "Saving..." : "Save"}
              </button>
            </div>
          )}
        </div>
      </div>

      {isLoading && <p className="text-muted text-body-sm">Loading comments…</p>}

      {!isLoading && comments?.length === 0 && <p className="text-muted text-body-sm">No comments yet.</p>}

      <div className="flex flex-col gap-5">
        {comments?.map((comment) => (
          <div key={comment.id} className="flex items-start gap-3">
            <div
              className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
              style={{ backgroundColor: comment.authorColor }}
            >
              {comment.authorInitials}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-ink text-sm font-semibold">{comment.authorName}</span>
                <span className="text-muted text-xs">{formatTime(comment.createdAt)}</span>
              </div>
              <p className="text-body text-body-sm mt-1 whitespace-pre-wrap">{comment.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
