import { useState } from "react";
import { useComments, useDeleteComment } from "../../../hooks/useProjectQueries";
import CommentBody from "./CommentBody";
import CommentItem from "./CommentItem";
import { useAuth } from "../../../hooks/useAuth";
import type { IssueComment, IssueReply } from "../../../types/Index";

interface CommentSectionProps {
  projectId: number;
  boardId: number;
  issueId: number;
}

export default function CommentSection({ projectId, boardId, issueId }: CommentSectionProps) {
  const { data: comments, isLoading } = useComments(projectId, boardId, issueId);
  const { user } = useAuth();
  const deleteComment = useDeleteComment(projectId, boardId, issueId);
  const [reply, setReply] = useState<{ targetId: number; rootId: number; name: string } | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const common = { projectId, boardId, issueId, user };

  function handleDelete(id: number, replyCount: number) {
    const message =
      replyCount > 0
        ? `Delete this comment and its ${replyCount} ${replyCount === 1 ? "reply" : "replies"}? This can't be undone.`
        : "Delete this comment? This can't be undone.";
    if (!window.confirm(message)) return;
    deleteComment.mutate(id);
  }

  function replyBox(rootId: number) {
    if (!reply || reply.rootId !== rootId) return null;
    return (
      <CommentBody
        key={reply.targetId}
        {...common}
        parentId={rootId}
        initialText={`@${reply.name} `}
        placeholder="Write a reply…"
        autoFocus
        onDone={() => setReply(null)}
      />
    );
  }

  function renderItem(c: IssueComment | IssueReply, rootId: number) {
    if (c.id === editingId) {
      return (
        <CommentBody
          key={`edit-${c.id}`}
          {...common}
          commentId={c.id}
          initialText={c.body}
          autoFocus
          onDone={() => setEditingId(null)}
        />
      );
    }

    const replyCount = "subComment" in c ? (c.subComment?.length ?? 0) : 0;

    return (
      <CommentItem
        {...c}
        canEdit={c.authorId === user?.id}
        canDelete={c.authorId === user?.id}
        onReply={() => {
          setEditingId(null);
          setReply({ targetId: c.id, rootId, name: c.authorName });
        }}
        onEdit={() => {
          setReply(null);
          setEditingId(c.id);
        }}
        onDelete={() => handleDelete(c.id, replyCount)}
      />
    );
  }

  return (
    <section className="bg-surface-card border-hairline rounded-lg border p-5">
      <header className="mb-4 flex items-center justify-between">
        <p className="text-ink text-sm font-semibold">Comments</p>
      </header>

      <div className="mb-6">
        <CommentBody {...common} collapsible />
      </div>

      {isLoading && <p className="text-muted text-body-sm">Loading comments…</p>}
      {!isLoading && comments?.length === 0 && <p className="text-muted text-body-sm">No comments yet.</p>}

      <div className="flex flex-col gap-5">
        {comments?.map((comment) => {
          const replies = comment.subComment ?? [];

          return (
            <div key={comment.id} className="flex flex-col gap-6">
              {renderItem(comment, comment.id)}

              {(replies.length > 0 || reply?.rootId === comment.id) && (
                <div className="border-hairline ml-4 flex flex-col gap-5 border-l pl-6">
                  {replies.map((reply) => (
                    <div key={reply.id}>{renderItem(reply, comment.id)}</div>
                  ))}
                  {replyBox(comment.id)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
