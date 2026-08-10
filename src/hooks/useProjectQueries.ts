import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBoard, getSummary, getBacklog, getProjects, getIssue } from "../data/ApiFetch";
import type { BoardIssue } from "../types/Index";

export function useProjects() {
  return useQuery({
    queryKey: ["project"],
    queryFn: () => getProjects(),
  });
}

export function useBoard(projectId: number, boardId: number) {
  return useQuery({
    queryKey: ["board", projectId, boardId],
    queryFn: () => getBoard(projectId, boardId),
  });
}

export function useSummary(projectId: number, boardId: number) {
  return useQuery({
    queryKey: ["summary", projectId, boardId],
    queryFn: () => getSummary(projectId, boardId),
  });
}

export function useBacklog(projectId: number, boardId: number) {
  return useQuery({
    queryKey: ["backlog", projectId, boardId],
    queryFn: () => getBacklog(projectId, boardId),
  });
}

export function useIssue(projectId: number, boardId: number, issueId: number) {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ["issue", projectId, boardId, issueId],
    queryFn: () => getIssue(projectId, boardId, issueId),
    enabled: !!issueId,
    placeholderData: () => {
      const board = queryClient.getQueryData<BoardIssue[]>(["board", projectId, boardId]);
      return board?.find((i) => i.id === issueId);
    },
  });
}
