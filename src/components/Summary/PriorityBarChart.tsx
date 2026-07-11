import { BarChart, Bar, Tooltip, ResponsiveContainer, XAxis, YAxis } from "recharts";

export default function SummaryBarChart() {
  const priorityBreakdown = [
    {
      priority: "None",
      count: 10,
    },
    {
      priority: "Lowest",
      count: 5,
    },
    {
      priority: "Low",
      count: 4,
    },
    {
      priority: "Medium",
      count: 3,
    },
    {
      priority: "High",
      count: 8,
    },
    {
      priority: "Highest",
      count: 4,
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
          <BarChart data={priorityBreakdown}>
            <Tooltip />
            <Bar dataKey="count" fill="#dfa88f" />
            <XAxis dataKey="priority" />
            <YAxis width={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
