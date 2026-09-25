import type {
  BoardIssue,
  BacklogSprint,
  ProjectSummary,
  ProjectList,
  BoardColumns,
  TaskIssue,
  IssueFormVal,
  UserRef,
  AllSprints,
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
} from "../types/Index";

const API_URL = import.meta.env.VITE_API_BASE_URL ?? "https://localhost:7043/api";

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

// GET REQUEST
export function getProjects() {
  return apiFetch<ProjectList[]>(`/Project`);
}

export function getUser() {
  return apiFetch<UserRef[]>(`/Project/User`);
}

export function getSprint(projectId: number, boardId: number) {
  return apiFetch<AllSprints[]>(`/Project/${projectId}/Board/${boardId}/Sprint`);
}

export function getTeams() {
  return apiFetch<AllTeams[]>(`/Project/Team`);
}

export function getAllBoard(projectId: number) {
  return apiFetch<GetAllBoard[]>(`/Projects/${projectId}/Board`);
}

export function getBoard(projectId: number, boardId: number) {
  return apiFetch<BoardIssue[]>(`/Projects/${projectId}/Board/${boardId}`);
}

export function getIssue(projectId: number, boardId: number, issueId: number) {
  return apiFetch<TaskIssue>(`/Projects/${projectId}/Board/${boardId}/${issueId}`);
}

export function getBacklog(projectId: number, boardId: number) {
  return apiFetch<BacklogSprint[]>(`/Projects/${projectId}/Backlog/${boardId}`);
}

export function getSummary(projectId: number, boardId: number) {
  return apiFetch<ProjectSummary>(`/Projects/${projectId}/Summary/${boardId}`);
}

export function issuesByStatus(issues: BoardIssue[]): BoardColumns {
  return {
    Todo: issues.filter((i) => i.status === "Todo"),
    InProgress: issues.filter((i) => i.status === "InProgress"),
    InReview: issues.filter((i) => i.status === "InReview"),
    Done: issues.filter((i) => i.status === "Done"),
  };
}

export function getIssuesByType(projectId: number, boardId: number, types: string[]) {
  if (types.length === 0) return Promise.resolve([]);
  const qs = types.map((t) => `types=${t}`).join("&");
  return apiFetch<ParentIssueOption[]>(`/Projects/${projectId}/Board/${boardId}/issues?${qs}`);
}

export function getIssueSummary(projectId: number, boardId: number, filterType: "priority" | "type" | "assignee", value: string) {
  return apiFetch<IssueSummary[]>(
    `/Projects/${projectId}/Summary/${boardId}/issue/${filterType}?value=${encodeURIComponent(value)}`,
  );
}

export function getComments(projectId: number, boardId: number, issueId: number) {
  return apiFetch<IssueComment[]>(`/Projects/${projectId}/Board/${boardId}/${issueId}/Comments`);
}

// POST REQUEST
export function loginUser(data: LoginFormVal) {
  return apiPost<LoginResponseDto>(`/user/login`, data);
}

export function createUser(data: SignupFormVal) {
  return apiPost(`/user/register`, data);
}

export function createIssue(projectId: number, boardId: number, data: IssueFormVal) {
  return apiPost(`/Projects/${projectId}/Board/${boardId}`, data);
}

export function createSprint(projectId: number, boardId: number, data: SprintFormVal) {
  return apiPost(`/Projects/${projectId}/Backlog/${boardId}/Sprint`, data);
}

export function createComment(projectId: number, boardId: number, issueId: number, data: CommentFormVal) {
  return apiPost<IssueComment>(`/Projects/${projectId}/Board/${boardId}/${issueId}/Comments`, data);
}

// PUT REQUEST
export function updateSpecificIssue(projectId: number, boardId: number, issueId: number, data: IssueFormVal) {
  return apiPut<null>(`/Projects/${projectId}/Board/${boardId}/${issueId}`, data);
}

export function updateUser(data: ProfileFormVals) {
  return apiPut<null>(`/user/edit`, data);
}
