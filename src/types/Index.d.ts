export interface User {
  id: string;
  name: string;
  initials: string;
  avatar_color: string;
  email: string;
}

export interface Project {
  id: string;
  key: string;
  name: string;
  description: string;
}

export interface Sprint {
  id: string;
  project_id: string;
  name: string;
  start_date: string;
  end_date: string;
  status: "COMPLETE" | "ACTIVE" | "PLANNED";
}

export interface Issue {
  id: string;
  key: string;
  project_id: string;
  sprint_id: string | null;
  parent_id: string | null;
  title: string;
  description: string | null;
  type: "Task" | "Story" | "Subtask" | "Epic";
  status: IssueStatus;
  priority: "None" | "Lowest" | "Low" | "Medium" | "High" | "Highest";
  assignee_id: string | null;
  reporter_id: string;
  team: string | null;
  story_point_estimate: number | null;
  start_date: string | null;
  due_date: string | null;
  due_date_flag: string | null;
  created_at: string;
  updated_at: string;
}

export interface IssuesSummary {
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
  key: string;
  issueType: IssueType;
  title: string;
  status: IssueStatus;
  priority: IssuePriority;
  reporter: UserRef | null;
  assignee: UserRef | null;
  team: string | null;
  sprintName: string;
  storyPoints: number | null;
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
}

export interface WorkTypeBreakdown {
  type: string;
  percentage: number;
}

export interface TeamWorkload {
  user: UserRef;
  percentage: number;
}

export interface BoardColumns {
  todo: BoardIssue[];
  inProgress: BoardIssue[];
  inReview: BoardIssue[];
  done: BoardIssue[];
}

export interface ProjectSummary {
  priorityBreakdown: PriorityBreakdown[];
  statusOverview: StatusOverview[];
  workType: WorkTypeBreakdown[];
  teamWorkLoad: TeamWorkload[];
}
