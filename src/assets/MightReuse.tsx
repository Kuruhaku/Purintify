import { BarChart, Bar, Tooltip, ResponsiveContainer, XAxis, YAxis } from "recharts";

export default function MightReuse() {
  function WorkBarChart() {
    const typesOfWork = [
      {
        type: "Task",
        count: 3,
        percentage: 60,
      },
      {
        type: "Story",
        count: 1,
        percentage: 20,
      },
      {
        type: "Subtask",
        count: 1,
        percentage: 20,
      },
      {
        type: "Epic",
        count: 0,
        percentage: 50,
      },
    ];

    return (
      <div className="card-container bg-surface-card border-hairline rounded-lg border p-5">
        <div className="card-header">
          <h1 className="text-title-sm text-ink font-medium">Priority Breakdown</h1>
          <p className="text-body-sm text-muted">Get a holistic view of how work is being prioritized.</p>
        </div>

        <div className="card-chart mt-5 h-70">
          <ResponsiveContainer width={"100%"} height={"100%"}>
            <BarChart data={typesOfWork} layout="vertical">
              <Tooltip />
              <Bar dataKey="percentage" fill="#dfa88f" label={{ position: "right" }} />
              <YAxis type="category" dataKey="type" />
              <XAxis type="number" domain={[0, 100]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  WorkBarChart();
}

{
  // /* <div className="ticket-Right-Side text-muted flex gap-4">
  //         <button
  //           onClick={onClose}
  //           className="border-hairline hover-bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal"
  //         >
  //           <X size={18} />
  //         </button>
  //       </div>
  //     </div>
  //     <div className="ticket-Body mt-10 flex gap-10">
  //       <div className="ticket-panel-main flex-2">
  //         <div className="title">
  //           <input
  //             type="text"
  //             name="title"
  //             id="title"
  //             placeholder="Title"
  //             value={issue.title}
  //             readOnly
  //             className="font-display text-display-sm text-ink placeholder-muted w-full border-none bg-transparent p-0 outline-none focus:ring-0"
  //           ></input>
  //         </div>
  //         <div className="description mt-6">
  //           <h2 className="font-body text-title-sm text-ink mb-2 font-medium">Description</h2>
  //           <input
  //             type="text"
  //             name="description"
  //             id="description"
  //             value={issue.description ? issue.description : "Testing"}
  //             readOnly
  //             className="font-body text-body-md text-body placeholder-muted bg-canvas-soft border-hairline focus:border-hairline-strong w-full rounded-md border px-3 py-2 outline-none"
  //           ></input>
  //         </div>
  //         <div className="subtask mt-6">
  //           <SubtasksSections subtask={issue.subTasks} />
  //         </div>
  //         <div className="comment mt-6">
  //           <div className="quick-actions"></div>
  //           <h2 className="font-body text-title-sm text-ink mb-2 font-medium">Comment</h2>
  //           <textarea
  //             rows={4}
  //             readOnly
  //             className="font-body text-body-md text-body placeholder-muted bg-canvas-soft border-hairline focus:border-hairline-strong w-full resize-none rounded-md border px-3 py-2 outline-none"
  //           ></textarea>
  //         </div>
  //       </div>
  //       <div className="ticket-panel-sidebar flex-1">
  //         <div className="status-bar flex items-center gap-2">
  //           <button className="border-hairline text-body-sm text-ink hover:bg-canvas-soft flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-medium transition-colors">
  //             {issue.issueType}
  //             <ChevronDown size={14} className="text-muted" />
  //           </button>
  //           <button className="border-hairline text-muted hover-bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal">
  //             <Zap size={16} />
  //           </button>
  //         </div>
  //         <div className="details border-hairline bg-surface-card mt-4 rounded-lg border p-5">
  //           <h2 className="font-body text-title-sm text-ink mb-1 font-medium">Details</h2>
  //           <div className="flex flex-col">
  //             {details.map((row) => (
  //               <DetailRow key={row.label} {...row} />
  //             ))}
  //           </div>
  //         </div>
  //       </div> */
}

// const details = [
//   { label: "Assignee", value: issue.assignee ? issue.assignee : "Unassigned", muted: !issue.assignee },
//   { label: "Priority", value: issue.priority ?? "None", muted: !issue.priority },
//   { label: "Parent", value: "None", muted: null },
//   { label: "Due date", value: issue.dueDate ?? "None", muted: !issue.dueDate },
//   {
//     label: "Labels",
//     value: issue.issueType ? issue.issueType : "None",
//     muted: !issue.issueType,
//   },
//   { label: "Team", value: issue.team ?? "None", muted: !issue.team },
//   { label: "Start date", value: issue.startDate ?? "None", muted: !issue.startDate },
//   { label: "Sprint", value: issue.sprint ?? "None", muted: !issue.sprint },
//   {
//     label: "Story point estimate",
//     value: issue.storyPoint != null ? String(issue.storyPoint) : "None",
//     muted: issue.storyPoint == null,
//   },
//   { label: "Reporter", value: issue.reporter ? issue.reporter : "Unassigned", muted: !issue.reporter },
// ];

// function DetailRow({ label, value, muted = false }: DetailRowParam) {
//   return (
//     <div className="border-hairline flex items-start justify-between gap-4 border-b py-2.5 last:border-b-0">
//       <span className="text-body-sm text-muted shrink-0">{label}</span>
//       <span className={`text-body-sm text-right ${muted ? "text-muted" : "text-ink"}`}>{value}</span>
//     </div>
//   );
// }
