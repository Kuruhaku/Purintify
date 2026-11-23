// import data from "./dummy.json";

// // function resolveIssue(issue) {
// //   const assignee = data.users.find((u) => u.id === issue.assignee_id) ?? null;
// //   return {
// //     id: issue.id,
// //     key: issue.key,
// //     title: issue.title,
// //     type: issue.type,
// //     status: issue.status,
// //     priority: issue.priority,
// //     estimate: issue.story_point_estimate,
// //     dueDate: issue.due_date,
// //     dueDateFlag: issue.due_date_flag,
// //     assignee: assignee ? { id: assignee.id, initials: assignee.initials, avatarColor: assignee.avatar_color } : null,
// //   };
// // }

// function resolveUser(userId: string | null) {
//   if (!userId) return null;
//   const u = data.users.find((u) => u.id === userId);
//   return u ? { id: u.id, name: u.name, initials: u.initials, avatarColor: u.avatar_color } : null;
// }

// export function getIssueDetail(issueId: string) {
//   const issue = data.issues.find((i) => i.id === issueId);
//   if (!issue) return null;

//   const sprint = data.sprints.find((s) => s.id === issue.sprint_id) ?? null;
//   const parent = data.issues.find((i) => i.id === issue.parent_id) ?? null;
//   const subtasks = data.issues.filter((i) => i.parent_id === issue.id).map(resolveIssue);

//   const labelIds = data.issue_labels.filter((il) => il.issue_id === issue.id).map((il) => il.label_id);
//   const labels = data.labels.filter((l) => labelIds.includes(l.id));

//   const comments = data.comments.filter((c) => c.issue_id === issue.id).map((c) => ({ ...c, author: resolveUser(c.author_id) }));

//   return {
//     id: issue.id,
//     key: issue.key,
//     title: issue.title,
//     description: issue.description,
//     type: issue.type,
//     status: issue.status,
//     priority: issue.priority,
//     estimate: issue.story_point_estimate,
//     startDate: issue.start_date,
//     dueDate: issue.due_date,
//     dueDateFlag: issue.due_date_flag,
//     assignee: resolveUser(issue.assignee_id),
//     reporter: resolveUser(issue.reporter_id),
//     team: issue.team,
//     sprintName: sprint?.name ?? null,
//     parent: parent ? { id: parent.id, key: parent.key, title: parent.title } : null,
//     labels,
//     subtasks,
//     comments,
//   };
// }

// // Every the summary of the specific project sprint
// export function getSummarySprint() {
//   // Status
//   const STATUS_CONFIG = [
//     { key: "TO DO", label: "To Do", fill: "#378ADD" },
//     { key: "IN PROGRESS", label: "In Progress", fill: "#6FCF97" },
//     { key: "IN REVIEW", label: "In Review", fill: "#B48CE0" },
//     { key: "DONE", label: "Done", fill: "#8B5CF6" },
//   ];

//   const statusCounts = data.issues.reduce<Record<string, number>>((accumulator, issue) => {
//     accumulator[issue.status] = (accumulator[issue.status] ?? 0) + 1;
//     return accumulator;
//   }, {});

//   const workTypeChart = STATUS_CONFIG.map(({ key, label, fill }) => ({
//     label: label,
//     value: statusCounts[key] ?? 0,
//     fill: fill,
//   }));

//   // Priority
//   const priorityOrder = ["None", "Lowest", "Low", "Medium", "High", "Highest"];

//   const priorityCounts = data.issues.reduce<Record<string, number>>((accumulator, issue) => {
//     accumulator[issue.priority] = (accumulator[issue.priority] ?? 0) + 1;
//     return accumulator;
//   }, {});

//   const priorityChartData = priorityOrder.map((priority) => ({
//     priority: priority,
//     count: priorityCounts[priority] ?? 0,
//   }));

//   // Work
//   const totalIssues = data.issues.length;

//   const workTypeArray = ["Task", "Story", "Subtask", "Epic"];
//   const workPercentageChartData = workTypeArray.map((type) => ({
//     type: type,
//     percentage: Math.round((data.issues.filter((i) => i.type === type).length / totalIssues) * 100),
//   }));

//   // TeamWorkLoad
//   const TeamWorkLoadPercentage = data.users.map((u) => ({
//     name: u.name,
//     initials: u.initials,
//     percentage: Math.round((data.issues.filter((i) => u.id === i.assignee_id).length / totalIssues) * 100),
//     fill: u.avatar_color,
//   }));

//   return {
//     Priority: priorityChartData,
//     WorkType: workTypeChart,
//     WorkPercentage: workPercentageChartData,
//     TeamPercentage: TeamWorkLoadPercentage,
//   };
// }

// // Get Issue that is part with specfic sprint
// export function getSprintWithIssues(projectId: string) {
//   return data.sprints
//     .filter((s) => s.project_id === projectId)
//     .map((sprint) => ({
//       ...sprint,
//       issues: data.issues.filter((i) => i.sprint_id === sprint.id).map(resolveIssue),
//     }));
// }

// // Get Issues that is not part with any sprint
// export function getBacklogIssues(projectId: string) {
//   return data.issues.filter((i) => i.project_id === projectId && i.sprint_id === null);
// }

// // Get all issues based on their status/
// export function getIssuesByStatus(sprintId: string) {
//   const issues = data.issues.filter((i) => i.sprint_id === sprintId);
//   return {
//     "TO DO": issues.filter((i) => i.status === "TO DO").map(resolveIssue),
//     "IN PROGRESS": issues.filter((i) => i.status === "IN PROGRESS").map(resolveIssue),
//     "IN REVIEW": issues.filter((i) => i.status === "IN REVIEW").map(resolveIssue),
//     DONE: issues.filter((i) => i.status === "DONE").map(resolveIssue),
//   };
// }
