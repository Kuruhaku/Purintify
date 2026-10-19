import { Reply } from "lucide-react";
import { formatTime } from "./CommentUtils";

interface CommentItemProps {
  authorName: string;
  authorInitials: string;
  authorColor: string;
  body: string;
  createdAt: string;
  isEdited: boolean;
  onReply: () => void;
}

export default function CommentItem({
  authorName,
  authorInitials,
  authorColor,
  body,
  createdAt,
  isEdited,
  onReply,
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
        <button
          type="button"
          onClick={onReply}
          className="text-muted hover:text-primary mt-1 text-xs font-medium transition-colors duration-200"
        >
          <Reply size={16} /> Reply
        </button>
      </div>
    </div>
  );
}
