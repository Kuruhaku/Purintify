// API Fetch Types
export type IssueType = "Epic" | "Story" | "Task" | "Bug" | "Subtask";
export type IssueStatus = "Todo" | "InProgress" | "InReview" | "Done";
export type IssuePriority = "Lowest" | "Low" | "Medium" | "High" | "Highest";

export interface BoardySummary {
  id: number;
  name: string;
}

export interface UserRef {
  id: number;
  displayName: stirng;
  initials: string;
  avatarColor: string;
}

export interface ProjectList {
  id: number;
  key: string;
  name: string;
  boards: BoardSumamry[];
}

export interface TaskIssue {
  assignee: string | null;
  dueDate: string | null;
  id: number;
  issueKey: string;
  issueType: IssueType;
  priority: IssuePriority;
  startDate: string | null;
  status: IssueStatus;
  storyPoint: number | null;
  title: string;
  description: string | null;
  reporter: string | null;
  team: string | null;
  sprint: string;
  subTasks: SubtaskIssue[];
}

export interface BoardIssue {
  assignee: string | null;
  avatarColor: string;
  dueDate: string | null;
  id: number;
  issueKey: string;
  issueType: IssueType;
  priority: IssuePriority;
  startDate: string | null;
  status: IssueStatus;
  storyPoint: number | null;
  title: string;
}
export interface SubtaskIssue {
  issueKey: string;
  title: string;
  status: string;
  priority: string;
  assignee: string;
  avatarColor: string;
}

export interface BacklogIssue {
  issueKey: string;
  issueType: IssueType;
  title: string;
  status: IssueStatus;
  priority: IssuePriority;
  reporter: string;
  assignee: string;
  avatarColor: string;
  team: string | null;
  sprintName: string;
  storyPoint: number | null;
  startDate: string | null;
  dueDate: string | null;
}

export interface BacklogSprint {
  id: number;
  name: string;
  state: string;
  issues: BacklogIssue[];
  startDate: string;
  endDate: string;
}

export interface PriorityBreakdown {
  priority: string;
  count: number;
}

export interface StatusOverview {
  status: string;
  percentage: number;
  fill: string;
}

export interface WorkTypeBreakdown {
  type: string;
  percentage: number;
}

export interface TeamWorkload {
  name: string;
  percentage: number;
  fill: string;
}

export interface BoardColumns {
  todo: BoardIssue[];
  inProgress: BoardIssue[];
  inReview: BoardIssue[];
  done: BoardIssue[];
}

export interface ProjectSummary {
  priority: PriorityBreakdown[];
  status: StatusOverview[];
  workType: WorkTypeBreakdown[];
  teamWorkload: TeamWorkload[];
}
