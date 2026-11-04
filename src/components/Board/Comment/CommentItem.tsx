import { Pencil, Reply, Trash2 } from "lucide-react";
import { formatTime } from "./CommentUtils";

interface CommentItemProps {
  id: number;
  authorName: string;
  authorInitials: string;
  authorColor: string;
  body: string;
  createdAt: string;
  isEdited: boolean;
  canEdit: boolean;
  canDelete: boolean;
  onReply: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export default function CommentItem({
  authorName,
  authorInitials,
  authorColor,
  body,
  createdAt,
  isEdited,
  canEdit,
  canDelete,
  onReply,
  onEdit,
  onDelete,
}: CommentItemProps) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
        style={{ backgroundColor: authorColor }}
      >
        {authorInitials}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-ink text-sm font-semibold">{authorName}</span>
          <span className="text-muted text-xs">
            {formatTime(createdAt)} {isEdited && " - edited"}
          </span>
        </div>

        <p className="text-body text-body-sm mt-1 whitespace-pre-wrap">{body}</p>
        <div className="mt-2 flex items-center gap-5">
          <button
            type="button"
            onClick={onReply}
            className="text-muted hover:text-primary flex gap-2 text-xs font-medium transition-colors duration-200"
          >
            <Reply size={16} /> Reply
          </button>

          {canEdit && (
            <button
              type="button"
              onClick={onEdit}
              className="text-muted hover:text-primary flex gap-2 text-xs font-medium transition-colors duration-200"
            >
              <Pencil size={16} /> Edit
            </button>
          )}

          {canDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="text-muted flex gap-2 text-xs font-medium transition-colors duration-200 hover:text-red-500"
            >
              <Trash2 size={16} /> Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
