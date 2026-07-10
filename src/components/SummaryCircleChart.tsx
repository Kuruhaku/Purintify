import { Pie, PieChart, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function SummaryCircleChart() {
  const statusOverview = [
    {
      label: "To Do",
      value: 2,
      fill: "#9fbbe0",
    },
    {
      label: "In Progress",
      value: 3,
      fill: "#9fc9a2",
    },
  ];

  return (
    <div className="card-container bg-surface-card border-hairline rounded-lg border p-5">
      <div className="card-header">
        <h1 className="text-title-sm text-ink font-medium">Status Overview</h1>
        <p className="text-body-sm text-muted">Get a snapshot of the status of your work items</p>
      </div>

      <div className="card-chart mt-5 h-70">
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <PieChart>
            <Tooltip />
            <Pie data={statusOverview} dataKey="value" nameKey="label" innerRadius={55} paddingAngle={2} />
            <Legend verticalAlign="middle" align="right" layout="vertical" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
