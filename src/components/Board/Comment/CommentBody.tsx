import { useEffect, useRef, useState } from "react";
import { useCreateComment, useUpdateComment } from "../../../hooks/useProjectQueries";
import { getInitials } from "./CommentUtils";
import type { Author } from "./CommentUtils";

interface CommentBodyProps {
  projectId: number;
  boardId: number;
  issueId: number;
  user: Author | null;
  commentId?: number;
  parentId?: number | null;
  initialText?: string;
  autoFocus?: boolean;
  collapsible?: boolean;
  placeholder?: string;
  onDone?: () => void;
}

export default function CommentBody({
  projectId,
  boardId,
  issueId,
  user,
  commentId,
  parentId = null,
  initialText = "",
  autoFocus = false,
  collapsible = false,
  placeholder = "Add a comment…",
  onDone,
}: CommentBodyProps) {
  const createComment = useCreateComment(projectId, boardId, issueId);
  const updateComment = useUpdateComment(projectId, boardId, issueId, commentId ?? 0);

  const [draft, setDraft] = useState(initialText);
  const [isFocused, setIsFocused] = useState(false);
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!autoFocus || !ref.current) return;
    const el = ref.current;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [autoFocus]);

  const isExpanded = !collapsible || isFocused || draft.length > 0;
  const hasContent = draft.trim().length > 0 && draft.trim() !== initialText.trim();

  function reset() {
    setDraft(collapsible ? "" : initialText);
    setIsFocused(false);
    onDone?.();
  }

  function handleSubmit() {
    if (!hasContent) return;

    if (commentId) {
      updateComment.mutate({ body: draft.trim() }, { onSuccess: reset });
    } else {
      createComment.mutate({ body: draft.trim(), parentId }, { onSuccess: reset });
    }
  }

  return (
    <div className="flex items-start gap-3">
      <div
        className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
        style={{ backgroundColor: user?.avatarColor }}
      >
        {user ? getInitials(user.displayName) : "?"}
      </div>

      <div className="min-w-0 flex-1">
        <textarea
          ref={ref}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onFocus={() => setIsFocused(true)}
          rows={isExpanded ? 3 : 1}
          placeholder={placeholder}
          className="font-body text-body-sm text-ink placeholder-muted bg-canvas-soft border-hairline hover:border-hairline-strong focus:border-primary w-full resize-none rounded-md border px-3 py-2 transition-all duration-200 outline-none"
        />

        {isExpanded && (
          <div className="mt-2 flex items-center justify-end gap-2">
            {createComment.isError && <span className="text-xs text-red-500">Couldn't save your comment. Try again.</span>}
            <button
              type="button"
              onClick={reset}
              className="text-muted hover:text-ink hover:bg-canvas-soft rounded-md px-3 py-1.5 text-sm transition-colors duration-200"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!hasContent || createComment.isPending}
              className="btn-primary rounded-md px-3 py-1.5 text-sm font-medium transition-all duration-200 hover:-translate-y-px hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {createComment.isPending ? "Saving..." : parentId ? "Reply" : "Save"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
