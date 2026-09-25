import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getBoard,
  getSummary,
  getBacklog,
  getProjects,
  getIssue,
  getUser,
  getSprint,
  getTeams,
  updateSpecificIssue,
  createIssue,
  getAllBoard,
  getIssuesByType,
  createSprint,
  getIssueSummary,
  loginUser,
  createUser,
  updateUser,
  getComments,
  createComment,
} from "../data/ApiFetch";
import type {
  ProfileFormVals,
  IssueFormVal,
  IssueType,
  LoginFormVal,
  SignupFormVal,
  SprintFormVal,
  CommentFormVal,
} from "../types/Index";

// GET
export function useProjects() {
  return useQuery({
    queryKey: ["project"],
    queryFn: () => getProjects(),
  });
}

export function useUserChoices() {
  return useQuery({
    queryKey: ["projectUsers"],
    queryFn: () => getUser(),
  });
}

export function useSprint(projectId: number, boardId: number) {
  return useQuery({
    queryKey: ["sprint"],
    queryFn: () => getSprint(projectId, boardId),
  });
}

export function useTeams() {
  return useQuery({
    queryKey: ["team"],
    queryFn: () => getTeams(),
  });
}

export function useGetBoards(projectId: number) {
  return useQuery({
    queryKey: ["boards", projectId],
    queryFn: () => getAllBoard(projectId),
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
  return useQuery({
    queryKey: ["issue", projectId, boardId, issueId],
    queryFn: () => getIssue(projectId, boardId, issueId),
    enabled: !!issueId,
  });
}

export function useIssueSummary(
  projectId: number,
  boardId: number,
  filterType: "priority" | "type" | "assignee" | null,
  value: string | null,
) {
  return useQuery({
    queryKey: ["filteredIssues", projectId, boardId, filterType, value],
    queryFn: () => getIssueSummary(projectId, boardId, filterType!, value!),
    enabled: !!filterType && !!value,
  });
}

export function useLogin() {
  return useMutation({
    mutationFn: (data: LoginFormVal) => loginUser(data),
  });
}

export function useSignUp() {
  return useMutation({
    mutationFn: (data: SignupFormVal) => createUser(data),
  });
}

export function useEditUser() {
  return useMutation({
    mutationFn: (data: ProfileFormVals) => updateUser(data),
  });
}

export function useCreateSprint(projectId: number, boardId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: SprintFormVal) => createSprint(projectId, boardId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["board", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["sprint", projectId, boardId] });
    },
  });
}

export function useCreateIssue(projectId: number, boardId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IssueFormVal) => createIssue(projectId, boardId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["board", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["backlog", projectId, boardId] });
    },
  });
}

export function useUpdateIssue(projectId: number, boardId: number, issueId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IssueFormVal) => updateSpecificIssue(projectId, boardId, issueId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["issue", projectId, boardId, issueId] });
      queryClient.invalidateQueries({ queryKey: ["board", projectId, boardId] });
    },
  });
}

export function useParentIssueOptions(projectId: number, boardId: number, types: IssueType[]) {
  return useQuery({
    queryKey: ["parentIssues", projectId, types],
    queryFn: () => getIssuesByType(projectId, boardId, types),
    enabled: types.length > 0,
  });
}

export function useComments(projectId: number, boardId: number, issueId: number) {
  return useQuery({
    queryKey: ["comments", projectId, boardId, issueId],
    queryFn: () => getComments(projectId, boardId, issueId),
    enabled: !!issueId,
  });
}

export function useCreateComment(projectId: number, boardId: number, issueId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CommentFormVal) => createComment(projectId, boardId, issueId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", projectId, boardId, issueId] });
    },
  });
}
