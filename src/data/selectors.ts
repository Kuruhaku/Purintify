import data from "./dummy.json";

function resolveIssue(issue) {
  const assignee = data.users.find((u) => u.id === issue.assignee_id) ?? null;
  return {
    id: issue.id,
    key: issue.key,
    title: issue.title,
    type: issue.type,
    status: issue.status,
    priority: issue.priority,
    estimate: issue.story_point_estimate,
    dueDate: issue.due_date,
    dueDateFlag: issue.due_date_flag,
    assignee: assignee ? { id: assignee.id, initials: assignee.initials, avatarColor: assignee.avatar_color } : null,
  };
}

// Every the summary of the specific project sprint
export function getSummarySprint() {
  // Priority
  const priorityOrder = ["None", "Low", "Medium", "High", "Highest"];

  const priorityCounts = data.issues.reduce<Record<string, number>>((accumulator, issue) => {
    accumulator[issue.priority] = (accumulator[issue.priority] ?? 0) + 1;
    return accumulator;
  }, {});

  const priorityChartData = priorityOrder.map((priority) => ({
    priority: priority,
    count: priorityCounts[priority] ?? 0,
  }));

  // Status
  const STATUS_CONFIG = [
    { key: "TO DO", label: "To Do", fill: "#9fbbe0" },
    { key: "IN PROGRESS", label: "In Progress", fill: "#9fc9a2" },
    { key: "IN REVIEW", label: "In Review", fill: "#e0c99f" },
    { key: "DONE", label: "Done", fill: "#c9a2e0" },
  ];

  const statusCounts = data.issues.reduce<Record<string, number>>((accumulator, issue) => {
    accumulator[issue.status] = (accumulator[issue.status] ?? 0) + 1;
    return accumulator;
  }, {});

  const workTypeChart = STATUS_CONFIG.map(({ key, label, fill }) => ({
    label: label,
    value: statusCounts[key] ?? 0,
    fill: fill,
  }));

  return {
    Priority: priorityChartData,
    WorkType: workTypeChart,
  };
}

// Get Issue that is part with specfic sprint
export function getSprintWithIssues(projectId: string) {
  return data.sprints
    .filter((s) => s.project_id === projectId)
    .map((sprint) => ({
      ...sprint,
      issues: data.issues.filter((i) => i.sprint_id === sprint.id).map(resolveIssue),
    }));
}

// Get Issues that is not part with any sprint
export function getBacklogIssues(projectId: string) {
  return data.issues.filter((i) => i.project_id === projectId && i.sprint_id === null);
}

// Get all issues based on their status/
export function getIssuesByStatus(sprintId: string) {
  const issues = data.issues.filter((i) => i.sprint_id === sprintId);
  return {
    "TO DO": issues.filter((i) => i.status === "TO DO").map(resolveIssue),
    "IN PROGRESS": issues.filter((i) => i.status === "IN PROGRESS").map(resolveIssue),
    "IN REVIEW": issues.filter((i) => i.status === "IN REVIEW").map(resolveIssue),
    DONE: issues.filter((i) => i.status === "DONE").map(resolveIssue),
  };
}
