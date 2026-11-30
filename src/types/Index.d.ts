// API Fetch Types
export type IssueType = "Epic" | "Story" | "Task" | "Bug" | "Subtask";
export type IssueStatus = "Todo" | "InProgress" | "InReview" | "Done";
export type IssuePriority = "Lowest" | "Low" | "Medium" | "High" | "Highest";
export type ProjectRole = "Viewer" | "Member" | "Admin";
export type SprintState = "planned" | "active" | "close";
export type SprintAction = "backlog" | "moveToSprint";

// PROJECTS
export interface AllProject {
  id: number;
  key: string;
  name: string;
  boards: BoardSummary[];
  role: ProjectRole;
}

export interface ProjectDetail {
  id: number;
  projectKey: string;
  name: string;
  description: string | null;
  projectType: string;
  leadId: number;
}

export interface SpecificProject {
  id: number;
  projectKey: string;
  name: string;
  description: string | null;
  projectType: string;
  leadId: number;
  ownerId: number;
  createdAt: string;
}

// BOARDS & ISSUES
export interface TaskIssue {
  assignee: string | null;
  dueDate: string | null;
  id: number;
  issueKey: string;
  issueType: IssueType;
  priority: IssuePriority;
  startDate: string | null;
  status: IssueStatus;
  storyPoints: number | null;
  title: string;
  description: string | null;
  reporter: string | null;
  team: string | null;
  sprint: string;
  parentId: number | null;
  parentIssueKey: string | null;
  parentTitle: string | null;
  subTasks: SubtaskIssue[];
  reporterId: number | null;
  assigneeId: number | null;
  teamId: number | null;
  sprintId: number | null;
}

export interface BoardSummary {
  id: number;
  name: string;
}

export interface GetAllBoard {
  id: number;
  projectId: number;
  name: string;
  boardType: string;
  createdAt: string;
}

export interface BoardColumns {
  Todo: BoardIssue[];
  InProgress: BoardIssue[];
  InReview: BoardIssue[];
  Done: BoardIssue[];
}

export interface BoardIssue {
  assigneeId: number;
  assigneeName: string | null;
  assigneeInitials: string | null;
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
  issueId: number;
  issueKey: string;
  title: string;
  status: string;
  priority: string;
  assigneeName: string;
  assigneeInitials: string;
  avatarColor: string;
}

export interface BoardFilters {
  issueType: IssueType[];
  status: IssueStatus[];
  assigneeId: number[];
}

export interface ParentIssueOption {
  id: number;
  issueKey: string;
  title: string;
  issueType: IssueType;
  sprintId: number | null;
}

export interface PatchIssueVal {
  status: IssueStatus;
}

// BACKLOG & SPRINTS
export interface AllSprints {
  id: number;
  name: string;
  state: SprintState;
}

export interface SprintDetail {
  id: number;
  boardId: number;
  name: string;
  goal: string;
  state: SprintState;
  startDate: string | null;
  endDate: string | null;
  completeDate: string | null;
}

export interface BacklogIssue {
  id: number;
  issueKey: string;
  issueType: IssueType;
  title: string;
  status: IssueStatus;
  priority: IssuePriority;
  assigneeId: number;
  assigneeName: string;
  assigneeInitials: string;
  avatarColor: string;
  team: string | null;
  sprintName: string;
  storyPoint: number | null;
  startDate: string | null;
  dueDate: string | null;
  onClick: () => void;
}

export interface BacklogSprint {
  id: number;
  name: string;
  state: SprintState;
  issues: BacklogIssue[];
  startDate: string;
  endDate: string;
}

export interface BacklogReponse {
  sprints: BacklogSprint[];
  unassigned: BacklogIssue[];
}

export interface CompleteSprintVal {
  action: SprintAction;
  targetSprintId?: number | null;
}

export interface SprintCompleteRes {
  sprintId: number;
  sprintName: string;
  movedCount: number;
  targetSprintId: number | null;
  targetSprintName: string | null;
}

export interface MoveIssueSprintVal {
  sprintId: number | null;
}

// COMMENTS
export interface IssueComment {
  id: number;
  authorId: number;
  authorName: string;
  authorInitials: string;
  authorColor: string;
  body: string;
  parentId: number | null;
  isEdited: boolean;
  createdAt: string;
  updatedAt: string;
  subComment: IssueReply[] | null;
}

export interface IssueReply {
  id: number;
  body: string;
  parentId: number | null;
  authorId: number;
  authorName: string;
  authorInitials: string;
  authorColor: string;
  isEdited: boolean;
  createdAt: string;
}

// SUMMARY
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
  initials: string;
  percentage: number;
  fill: string;
}
export interface ProjectSummary {
  priority: PriorityBreakdown[];
  status: StatusOverview[];
  workType: WorkTypeBreakdown[];
  teamWorkload: TeamWorkload[];
}

export interface IssueSummary {
  id: number;
  issueKey: string;
  title: string;
  priority: IssuePriority | null;
  status: IssueStatus | null;
  issueType: IssueType | null;
  reporterId: number | null;
  reporterName: string | null;
  reporterInitials: string | null;
  reporterColor: string | null;
  assigneeId: number | null;
  assigneeName: string | null;
  assigneeInitials: string | null;
  assigneeColor: string | null;
  startDate: string | null;
  dueDate: string | null;
  resolvedAt: string | null;
}

// USERS
export interface UserRef {
  id: number;
  userId: number;
  displayName: string;
  avatarColor: string;
  role: string;
  teamId: string;
  teamName: string;
}

export interface AllTeams {
  id: number;
  name: string;
}

export interface ProjectMember {
  id: number;
  userId: number;
  displayName: string;
  avatarColor: string;
  teamId: number;
  teamName: string;
  role: ProjectRole;
}

export interface LoginResponseDto {
  id: number;
  email: string;
  displayName: string;
  avatarColor: string;
  initials: string;
  username: string;
  token: string;
}

// FORMS VALUE
export interface IssueFormVal {
  title: string;
  description: string;
  issueType: IssueType;
  status: IssueStatus;
  priority: IssuePriority | null;
  parentId: number | null;
  dueDate: string | date | null;
  startDate: string | date | null;
  reporterId: number | null;
  assigneeId: number | null;
  teamId: number | null;
  sprintId: number | null;
  storyPoints: number | null;
}

export interface CommentFormVal {
  body: string;
  parentId?: number | null;
}

export interface ProjectFormVal {
  projectKey: string;
  name: string;
  description: string;
  projectType: string;
  leadId: number;
}

export interface UpdateProjectVal {
  name: string;
  description: string;
  projectType: string;
}

export interface BoardFormVal {
  boardType: string;
  name: string;
}

export interface SprintFormVal {
  goal: string;
  startDate: string;
  endDate: string;
}

export interface LoginFormVal {
  email: string;
  password: string;
}

export interface SignupFormVal {
  email: string;
  username: string;
  password: string;
  displayName: string;
  avatarColor: string;
}

export interface ProfileFormVals {
  id: number;
  username: string;
  displayName: string;
  avatarColor: string;
}

export interface AddMemberVals {
  userId: number;
  teamId: number;
  role: ProjectRole;
}

export interface UpdateMemberVals {
  role: ProjectRole;
}
