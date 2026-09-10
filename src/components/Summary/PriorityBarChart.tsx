import { ChevronDown, ChevronsDown, ChevronsUp, ChevronUp, Equal, type LucideIcon } from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { BarChart, Bar, Tooltip, ResponsiveContainer, XAxis, YAxis, type XAxisTickContentProps } from "recharts";

interface SummaryBarChart {
  data: { priority: string; count: number }[];
}

export default function SummaryBarChart({ data }: SummaryBarChart) {
  const navigate = useNavigate();
  const { projectId, boardId } = useParams();

  const priorityIcons: Record<string, { icon: LucideIcon; color: string }> = {
    Highest: { icon: ChevronsUp, color: "#DE350B" },
    High: { icon: ChevronUp, color: "#DE350B" },
    Medium: { icon: Equal, color: "#E9A23B" },
    Low: { icon: ChevronDown, color: "#378ADD" },
    Lowest: { icon: ChevronsDown, color: "#378ADD" },
    None: { icon: Equal, color: "#6B7280" },
  };

  function handleBarClick(priority: string) {
    if (priority === "None") return;
    navigate(`/project/${projectId}/board/${boardId}/issues?filterType=priority&value=${priority}`);
  }

  function PriorityTick({ x, y, payload }: XAxisTickContentProps) {
    const config = priorityIcons[payload.value];
    if (!config) return null;

    const { icon: Icon, color } = config;

    return (
      <g transform={`translate  (${x}, ${y})`}>
        <Icon x={-28} y={4} width={14} height={14} color={color} />
        <text x={-8} y={14} textAnchor="start" fill="#9CA3AF" fontSize={14}>
          {payload.value}
        </text>
      </g>
    );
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
            <XAxis dataKey="priority" tick={PriorityTick} />
            <YAxis width={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
