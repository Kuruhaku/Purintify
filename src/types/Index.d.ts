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
  status: "To Do" | "In Progress" | "In Review" | "Done";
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
