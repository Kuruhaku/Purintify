import type {
  BoardIssue,
  BacklogReponse,
  ProjectSummary,
  BoardColumns,
  TaskIssue,
  IssueFormVal,
  UserRef,
  AllSprints,
  SprintDetail,
  AllTeams,
  GetAllBoard,
  ParentIssueOption,
  SprintFormVal,
  IssueSummary,
  LoginFormVal,
  LoginResponseDto,
  SignupFormVal,
  ProfileFormVals,
  IssueComment,
  CommentFormVal,
  BoardFormVal,
  ProjectFormVal,
  UpdateMemberVals,
  AddMemberVals,
  ProjectMember,
  UpdateProjectVal,
  SpecificProject,
  CompleteSprintVal,
  SprintCompleteRes,
  AllProject,
  PatchIssueVal,
  MoveIssueSprintVal,
} from "../types/Index";

// Personal Machine
// const API_URL = import.meta.env.VITE_API_BASE_URL ?? "https://localhost:7043/api";
// console.log(API_URL);

// Render Deployed Backend
const API_URL = import.meta.env.VITE_API_BASE_URL ?? "https://purintify-backend.onrender.com/api";
console.log(API_URL);

// Docker
// const API_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:32770/api";

function getToken(): string | null {
  return localStorage.getItem("token");
}

function authHeader(): HeadersInit {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function apiFetch<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: authHeader(),
  });

  if (res.status === 404) return null;

  if (res.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
    return null;
  }

  if (!res.ok) throw new Error("!res.ok error");

  const data = await res.json();
  return data as T;
}

async function apiPost<T>(path: string, data: unknown): Promise<T | null> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const message = await res.text().catch(() => null);
    throw new Error(message || `POST ${path} failed: ${res.status}`);
  }

  return res.json() as Promise<T>;
}

async function apiPut<T>(path: string, data: unknown): Promise<T | null> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error(`PUT ${path} failed: ${res.status}`);
  if (res.status === 204) return null;

  return res.json() as Promise<T>;
}

async function apiPatch<T>(path: string, data: unknown): Promise<T | null> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json", ...authHeader() },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error(`PATCH ${path} failed: ${res.status}`);
  if (res.status === 204) return null;

  return res.json() as Promise<T>;
}

async function apiDelete<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "DELETE",
    headers: authHeader(),
  });

  if (!res.ok) throw new Error(`DELETE ${path} failed: ${res.status}`);
  if (res.status === 204) return null;

  return res.json() as Promise<T>;
}

// GET REQUEST
export function getAllProject() {
  return apiFetch<AllProject[]>(`/projects`);
}

export function getSpecificProject(projectId: number) {
  return apiFetch<SpecificProject>(`/projects/${projectId}`);
}

export function getUser() {
  return apiFetch<UserRef[]>(`/user`);
}

export function getSprint(projectId: number, boardId: number) {
  return apiFetch<AllSprints[]>(`/projects/${projectId}/boards/${boardId}/sprints`);
}

export function getSpecificSprint(projectId: number, boardId: number, sprintId: number) {
  return apiFetch<SprintDetail>(`/projects/${projectId}/boards/${boardId}/sprints/${sprintId}`);
}

export function getTeams() {
  return apiFetch<AllTeams[]>(`/team`);
}

export function getAllBoard(projectId: number) {
  return apiFetch<GetAllBoard[]>(`/projects/${projectId}/boards`);
}

export function getSpecificBoard(projectId: number, boardId: number) {
  return apiFetch<BoardIssue[]>(`/projects/${projectId}/boards/${boardId}`);
}

export function getIssue(projectId: number, boardId: number, issueId: number) {
  return apiFetch<TaskIssue>(`/projects/${projectId}/boards/${boardId}/issues/${issueId}`);
}

export function getBacklog(projectId: number, boardId: number) {
  return apiFetch<BacklogReponse>(`/projects/${projectId}/boards/${boardId}/backlog`);
}

export function getSummary(projectId: number, boardId: number) {
  return apiFetch<ProjectSummary>(`/projects/${projectId}/boards/${boardId}/summary`);
}

export function issuesByStatus(issues: BoardIssue[]): BoardColumns {
  return {
    Todo: issues.filter((i) => i.status === "Todo"),
    InProgress: issues.filter((i) => i.status === "InProgress"),
    InReview: issues.filter((i) => i.status === "InReview"),
    Done: issues.filter((i) => i.status === "Done"),
  };
}

export function getIssuesByType(projectId: number, boardId: number, types: string[], sprintId?: number | null) {
  if (types.length === 0) return Promise.resolve([]);
  const qs = types.map((t) => `types=${t}`).join("&");
  const sprintQs = sprintId !== null && sprintId !== undefined ? `&sprintId=${sprintId}` : "";
  return apiFetch<ParentIssueOption[]>(`/projects/${projectId}/boards/${boardId}/issues?${qs}${sprintQs}`);
}

export function getIssueSummary(projectId: number, boardId: number, filterType: "priority" | "type" | "assignee", value: string) {
  return apiFetch<IssueSummary[]>(
    `/projects/${projectId}/boards/${boardId}/summary/issues/${filterType}?value=${encodeURIComponent(value)}`,
  );
}

export function getComments(projectId: number, boardId: number, issueId: number) {
  return apiFetch<IssueComment[]>(`/projects/${projectId}/boards/${boardId}/issues/${issueId}/comments`);
}

export function getProjectMembers(projectId: number) {
  return apiFetch<ProjectMember[]>(`/projects/${projectId}/members`);
}

export function searchUsers(query: string) {
  return apiFetch<UserRef[]>(`/user/search?query=${encodeURIComponent(query)}&limit=10`);
}

// POST REQUEST
export function loginUser(data: LoginFormVal) {
  return apiPost<LoginResponseDto>(`/user/login`, data);
}

export function createUser(data: SignupFormVal) {
  return apiPost(`/user/register`, data);
}

export function createProject(data: ProjectFormVal) {
  return apiPost(`/projects`, data);
}

export function createBoard(projectId: number, data: BoardFormVal) {
  return apiPost(`/projects/${projectId}/boards`, data);
}

export function createSprint(projectId: number, boardId: number, data: SprintFormVal) {
  return apiPost(`/projects/${projectId}/boards/${boardId}/sprints`, data);
}

export function startSprint(projectId: number, boardId: number, sprintId: number) {
  return apiPost<null>(`/projects/${projectId}/boards/${boardId}/sprints/${sprintId}/start`, {});
}

export function completeSprint(projectId: number, boardId: number, sprintId: number, data: CompleteSprintVal) {
  return apiPost<SprintCompleteRes>(`/projects/${projectId}/boards/${boardId}/sprints/${sprintId}/complete`, data);
}

export function createIssue(projectId: number, boardId: number, data: IssueFormVal) {
  return apiPost(`/projects/${projectId}/boards/${boardId}/issues`, data);
}

export function createComment(projectId: number, boardId: number, issueId: number, data: CommentFormVal) {
  return apiPost<IssueComment>(`/projects/${projectId}/boards/${boardId}/issues/${issueId}/comments`, data);
}

export function addMember(projectId: number, data: AddMemberVals) {
  return apiPost(`/projects/${projectId}/members`, data);
}

// PUT REQUEST
export function updateSpecificIssue(projectId: number, boardId: number, issueId: number, data: IssueFormVal) {
  return apiPut<null>(`/projects/${projectId}/boards/${boardId}/issues/${issueId}`, data);
}

export function updateUser(data: ProfileFormVals) {
  return apiPut<null>(`/user/edit`, data);
}

export function updateSpecificProject(projectId: number, data: UpdateProjectVal) {
  return apiPut<null>(`/projects/${projectId}`, data);
}

export function updateSpecificBoard(projectId: number, boardId: number, data: BoardFormVal) {
  return apiPut<null>(`/projects/${projectId}/boards/${boardId}`, data);
}

export function updateSpecificSprint(projectId: number, boardId: number, sprintId: number, data: SprintFormVal) {
  return apiPut<null>(`/projects/${projectId}/boards/${boardId}/sprints/${sprintId}`, data);
}

export function updateSpecificComment(
  projectId: number,
  boardId: number,
  issueId: number,
  commentId: number,
  data: CommentFormVal,
) {
  return apiPut<null>(`/projects/${projectId}/boards/${boardId}/issues/${issueId}/comments/${commentId}`, data);
}

export function updateMember(projectId: number, userId: number, data: UpdateMemberVals) {
  return apiPut<null>(`/projects/${projectId}/members/${userId}/role`, data);
}

// PATCH REQUEST
export function patchSpecificIssue(projectId: number, boardId: number, issueId: number, data: PatchIssueVal) {
  return apiPatch<null>(`/projects/${projectId}/boards/${boardId}/issues/${issueId}`, data);
}

export function moveIssueToSprint(projectId: number, boardId: number, issueId: number, data: MoveIssueSprintVal) {
  return apiPatch<null>(`/projects/${projectId}/boards/${boardId}/issues/${issueId}/sprint`, data);
}

// DELETE REQUEST
export function removeProject(projectId: number) {
  return apiDelete<null>(`/projects/${projectId}`);
}

export function removeBoard(projectId: number, boardId: number) {
  return apiDelete<null>(`/projects/${projectId}/boards/${boardId}`);
}

export function removeIssue(projectId: number, boardId: number, issueId: number) {
  return apiDelete<null>(`/projects/${projectId}/boards/${boardId}/issues/${issueId}`);
}

export function removeComment(projectId: number, boardId: number, issueId: number, commentId: number) {
  return apiDelete<null>(`/projects/${projectId}/boards/${boardId}/issues/${issueId}/comments/${commentId}`);
}
export function removeMember(projectId: number, userId: number) {
  return apiDelete<null>(`/projects/${projectId}/members/${userId}`);
}

export function removeSprint(projectId: number, boardId: number, sprintId: number) {
  return apiDelete<null>(`/projects/${projectId}/boards/${boardId}/sprints/${sprintId}`);
}

export function removeAccount() {
  return apiDelete<null>(`user/delete`);
}
