import { useNavigate, useParams } from "react-router";
import { BarChart, Bar, Tooltip, ResponsiveContainer, XAxis, YAxis } from "recharts";

interface SummaryBarChart {
  data: { priority: string; count: number }[];
}

export default function SummaryBarChart({ data }: SummaryBarChart) {
  const navigate = useNavigate();
  const { projectId, boardId } = useParams();

  function handleBarClick(priority: string) {
    if (priority === "None") return;
    navigate(`/project/${projectId}/board/${boardId}/issues?filterType=priority&value=${priority}`);
  }

  return (
    <div className="card-container bg-surface-card border-hairline rounded-lg border p-5">
      <div className="card-header">
        <h1 className="text-title-sm text-ink font-medium">Priority Breakdown</h1>
        <p className="text-body-sm text-muted">Get a holistic view of how work is being prioritized.</p>
      </div>

      <div className="card-chart mt-5 h-70">
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <BarChart data={data}>
            <Tooltip />
            <Bar
              dataKey="count"
              fill="#dfa88f"
              radius={[4, 4, 0, 0]}
              className="transition-opacity duration-200 hover:opacity-80"
              onClick={(entry) => handleBarClick(entry.payload.priority)}
            />
            <XAxis dataKey="priority" />
            <YAxis width={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
