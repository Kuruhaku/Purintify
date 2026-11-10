import {
  Bookmark,
  Bug,
  CheckSquare,
  ChevronDown,
  ChevronsDown,
  ChevronsUp,
  ChevronUp,
  Equal,
  GitFork,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface IconMeta {
  icon: LucideIcon;
  color: string;
}

export const TypeIcons: Record<string, IconMeta> = {
  Task: { icon: CheckSquare, color: "#378ADD" },
  Story: { icon: Bookmark, color: "#6FCF97" },
  Subtask: { icon: GitFork, color: "#B48CE0" },
  Bug: { icon: Bug, color: "#DE350B" },
  Epic: { icon: Zap, color: "#8B5CF6" },
};

export const PriorityIcons: Record<string, IconMeta> = {
  Highest: { icon: ChevronsUp, color: "#DE350B" },
  High: { icon: ChevronUp, color: "#DE350B" },
  Medium: { icon: Equal, color: "#E9A23B" },
  Low: { icon: ChevronDown, color: "#378ADD" },
  Lowest: { icon: ChevronsDown, color: "#378ADD" },
  None: { icon: Equal, color: "#6B7280" },
};
