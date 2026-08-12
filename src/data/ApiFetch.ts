import type { BoardIssue, BacklogSprint, ProjectSummary, ProjectList, BoardColumns, TaskIssue } from "../types/Index";

const API_URL = import.meta.env.VITE_API_BASE_URL ?? "https://localhost:7043/api";

async function apiFetch<T>(path: string): Promise<T | null> {
  const res = await fetch(`${API_URL}${path}`);

  if (res.status === 404) return null;
  if (!res.ok) throw new Error("!res.ok error trigger");

  const data = await res.json();
  return data as T;
}

export function getProjects() {
  return apiFetch<ProjectList[]>(`/Project`);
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
    todo: issues.filter((i) => i.status === "Todo"),
    inProgress: issues.filter((i) => i.status === "InProgress"),
    inReview: issues.filter((i) => i.status === "InReview"),
    done: issues.filter((i) => i.status === "Done"),
  };
}
