import { useQuery } from "@tanstack/react-query";
import { getBoard, getSummary, getBacklog, getProjects } from "../data/ApiFetch";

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
