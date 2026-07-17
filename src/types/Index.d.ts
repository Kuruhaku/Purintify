interface Issues {
  id: string;
  key: string;
  title: string;
  type: string;
  status: string;
  priority: string;
  estimate: number | null;
  dueDate: string | null;
  dueDateFlag: string | null;
  assignee: {
    id: string;
    initials: string;
    avatarColor: string;
  } | null;
}

// Backlog Pages
export interface BacklogCardProps {
  name: string;
  endDate: string;
  startDate: string;
  issues: Issues[];
}

export interface IssueCountSummaryProps {
  todo: number;
  inProgress: number;
  done: number;
}

interface IssueRowProps {
  data: Issues[];
}

// Board Page

// Summary Page

export interface DetailRowParam {
  label: string;
  value: string;
  muted: boolean;
}
