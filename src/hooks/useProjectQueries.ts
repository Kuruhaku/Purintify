import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getSpecificBoard,
  getSummary,
  getBacklog,
  getAllProject,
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
  getProjectMembers,
  addMember,
  updateMember,
  removeMember,
  searchUsers,
  createProject,
  updateSpecificProject,
  createBoard,
  updateSpecificBoard,
  getSpecificProject,
  updateSpecificComment,
  startSprint,
  completeSprint,
  getSpecificSprint,
  updateSpecificSprint,
  removeSprint,
  removeProject,
  removeBoard,
  removeIssue,
  removeComment,
  removeAccount,
  patchSpecificIssue,
  moveIssueToSprint,
} from "../data/ApiFetch";

import type {
  ProfileFormVals,
  IssueFormVal,
  IssueType,
  LoginFormVal,
  SignupFormVal,
  SprintFormVal,
  CommentFormVal,
  AddMemberVals,
  UpdateMemberVals,
  ProjectFormVal,
  UpdateProjectVal,
  BoardFormVal,
  CompleteSprintVal,
  PatchIssueVal,
  BoardIssue,
  MoveIssueSprintVal,
} from "../types/Index";

import { useAuth } from "./useAuth";

// PROJECTS
export function useProjects() {
  return useQuery({
    queryKey: ["project"],
    queryFn: () => getAllProject(),
  });
}

export function useSpecificProject(projectId: number | undefined) {
  return useQuery({
    queryKey: ["projectDetail", projectId],
    queryFn: () => getSpecificProject(projectId!),
    enabled: !!projectId,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ProjectFormVal) => createProject(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["project"] }),
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ projectId, data }: { projectId: number; data: UpdateProjectVal }) => updateSpecificProject(projectId, data),
    onSuccess: (_result, { projectId }) => {
      queryClient.invalidateQueries({ queryKey: ["project"] });
      queryClient.invalidateQueries({ queryKey: ["projectDetail", projectId] });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (projectId: number) => removeProject(projectId),
    onSuccess: (_result, projectId) => {
      queryClient.invalidateQueries({ queryKey: ["project"] });
      queryClient.removeQueries({ queryKey: ["projectDetail", projectId] });
    },
  });
}

// BOARDS & ISSUES
export function useGetBoards(projectId: number) {
  return useQuery({
    queryKey: ["boards", projectId],
    queryFn: () => getAllBoard(projectId),
  });
}

export function useBoard(projectId: number, boardId: number) {
  return useQuery({
    queryKey: ["board", projectId, boardId],
    queryFn: () => getSpecificBoard(projectId, boardId),
  });
}

export function useCreateBoard(projectId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: BoardFormVal) => createBoard(projectId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["boards", projectId] });
      queryClient.invalidateQueries({ queryKey: ["project"] });
    },
  });
}

export function useUpdateBoard(projectId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ boardId, data }: { boardId: number; data: BoardFormVal }) => updateSpecificBoard(projectId, boardId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["boards", projectId] });
      queryClient.invalidateQueries({ queryKey: ["project"] });
    },
  });
}

export function useDeleteBoard(projectId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (boardId: number) => removeBoard(projectId, boardId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["boards", projectId] });
      queryClient.invalidateQueries({ queryKey: ["project"] });
    },
  });
}

export function useIssue(projectId: number, boardId: number, issueId: number) {
  return useQuery({
    queryKey: ["issue", projectId, boardId, issueId],
    queryFn: () => getIssue(projectId, boardId, issueId),
    enabled: !!issueId,
  });
}

export function useParentIssueOptions(projectId: number, boardId: number, types: IssueType[], sprintId?: number | null) {
  return useQuery({
    queryKey: ["parentIssues", projectId, types, sprintId ?? null],
    queryFn: () => getIssuesByType(projectId, boardId, types, sprintId ?? null),
    enabled: types.length > 0,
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
      queryClient.invalidateQueries({ queryKey: ["backlog", projectId, boardId] });
    },
  });
}

export function usePatchIssue(projectId: number, boardId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ issueId, data }: { issueId: number; data: PatchIssueVal }) =>
      patchSpecificIssue(projectId, boardId, issueId, data),
    onMutate: async ({ issueId, data }) => {
      await queryClient.cancelQueries({ queryKey: ["board", projectId, boardId] });
      const previousBoard = queryClient.getQueryData<BoardIssue[]>(["board", projectId, boardId]);

      queryClient.setQueryData<BoardIssue[]>(["board", projectId, boardId], (old) =>
        old?.map((issue) => (issue.id === issueId ? { ...issue, status: data.status } : issue)),
      );

      return { previousBoard };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousBoard) {
        queryClient.setQueryData(["board", projectId, boardId], context.previousBoard);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["board", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["backlog", projectId, boardId] });
    },
  });
}

export function useDeleteIssue(projectId: number, boardId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (issueId: number) => removeIssue(projectId, boardId, issueId),
    onSuccess: (_result, issueId) => {
      queryClient.invalidateQueries({ queryKey: ["board", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["backlog", projectId, boardId] });
      queryClient.removeQueries({ queryKey: ["issue", projectId, boardId, issueId] });
    },
  });
}

// BACKLOG & SPRINTS
export function useBacklog(projectId: number, boardId: number) {
  return useQuery({
    queryKey: ["backlog", projectId, boardId],
    queryFn: () => getBacklog(projectId, boardId),
  });
}

export function useSprint(projectId: number, boardId: number) {
  return useQuery({
    queryKey: ["sprint", projectId, boardId],
    queryFn: () => getSprint(projectId, boardId),
  });
}

export function useSprintDetail(projectId: number, boardId: number, sprintId: number) {
  return useQuery({
    queryKey: ["sprintDetail", projectId, boardId, sprintId],
    queryFn: () => getSpecificSprint(projectId, boardId, sprintId),
    enabled: !!sprintId,
  });
}

export function useCreateSprint(projectId: number, boardId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: SprintFormVal) => createSprint(projectId, boardId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["board", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["sprint", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["backlog", projectId, boardId] });
    },
  });
}

export function useUpdateSprint(projectId: number, boardId: number, sprintId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: SprintFormVal) => updateSpecificSprint(projectId, boardId, sprintId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["board", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["backlog", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["sprint", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["sprintDetail", projectId, boardId, sprintId] });
    },
  });
}

export function useDeleteSprint(projectId: number, boardId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (sprintId: number) => removeSprint(projectId, boardId, sprintId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["backlog", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["sprint", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["board", projectId, boardId] });
    },
  });
}

export function useStartSprint(projectId: number, boardId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (sprintId: number) => startSprint(projectId, boardId, sprintId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["backlog", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["sprint", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["board", projectId, boardId] });
    },
  });
}

export function useCompleteSprint(projectId: number, boardId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ sprintId, data }: { sprintId: number; data: CompleteSprintVal }) =>
      completeSprint(projectId, boardId, sprintId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["backlog", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["sprint", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["board", projectId, boardId] });
    },
  });
}

export function useMoveIssueToSprint(projectId: number, boardId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ issueId, data }: { issueId: number; data: MoveIssueSprintVal }) =>
      moveIssueToSprint(projectId, boardId, issueId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["backlog", projectId, boardId] });
      queryClient.invalidateQueries({ queryKey: ["board", projectId, boardId] });
    },
  });
}

// COMMENTS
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

export function useUpdateComment(projectId: number, boardId: number, issueId: number, commentId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CommentFormVal) => updateSpecificComment(projectId, boardId, issueId, commentId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", projectId, boardId, issueId] });
    },
  });
}

export function useDeleteComment(projectId: number, boardId: number, issueId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (commentId: number) => removeComment(projectId, boardId, issueId, commentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", projectId, boardId, issueId] });
    },
  });
}

// SUMMARY
export function useSummary(projectId: number, boardId: number) {
  return useQuery({
    queryKey: ["summary", projectId, boardId],
    queryFn: () => getSummary(projectId, boardId),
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

// USERS
export function useUserChoices() {
  return useQuery({
    queryKey: ["projectUsers"],
    queryFn: () => getUser(),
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

export function useDeleteUser() {
  return useMutation({
    mutationFn: () => removeAccount(),
  });
}

// PROJECTS MEMBER
export function useProjectsMembers(projectId: number) {
  return useQuery({
    queryKey: ["members", projectId],
    queryFn: () => getProjectMembers(projectId),
    enabled: !!projectId,
    staleTime: 60_000,
  });
}

export function useProjectAdmin(projectId: number) {
  const { user } = useAuth();
  const { data: members } = useProjectsMembers(projectId);
  return members?.some((m) => m.userId === user?.id && m.role === "Admin") ?? false;
}

export function useAddMember(projectId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: AddMemberVals) => addMember(projectId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["members", projectId] });
    },
  });
}

export function useUpdateMemberRole(projectId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, data }: { userId: number; data: UpdateMemberVals }) => updateMember(projectId, userId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["members", projectId] });
    },
  });
}

export function useRemoveMember(projectId: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (userId: number) => removeMember(projectId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["members", projectId] });
    },
  });
}

export function useSearchUsers(query: string) {
  return useQuery({
    queryKey: ["userSearch", query],
    queryFn: () => searchUsers(query),
    enabled: query.trim().length >= 2,
    staleTime: 30_000,
  });
}

export function useTeams() {
  return useQuery({
    queryKey: ["team"],
    queryFn: () => getTeams(),
  });
}
