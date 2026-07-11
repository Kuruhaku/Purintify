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
