import { useNavigate, useParams } from "react-router";
import { BarChart, Bar, Tooltip, ResponsiveContainer, XAxis, YAxis, type XAxisTickContentProps } from "recharts";
import { PriorityIcons } from "./IssueMeta";
import SummaryCard from "./SummaryCard";

interface SummaryBarChart {
  data: { priority: string; count: number }[];
}

function PriorityTick({ x, y, payload }: XAxisTickContentProps) {
  const config = PriorityIcons[payload.value];
  if (!config) return null;

  const { icon: Icon, color } = config;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <Icon x={-7} y={4} width={14} height={14} color={color} />
      <text x={0} y={30} textAnchor="middle" fill="#9CA3AF" fontSize={11}>
        {payload.value}
      </text>
    </g>
  );
}

export default function SummaryBarChart({ data }: SummaryBarChart) {
  const navigate = useNavigate();
  const { projectId, boardId } = useParams();

  function handleBarClick(priority: string) {
    if (priority === "None") return;
    navigate(`/project/${projectId}/board/${boardId}/issues?filterType=priority&value=${priority}`);
  }

  return (
    <SummaryCard title="Priority Breakdown" description="Get a holistic view of how work is being prioritized.">
      <div className="card-chart h-56 sm:h-70">
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <BarChart data={data}>
            <Tooltip />
            <Bar
              dataKey="count"
              fill="#dfa88f"
              radius={[4, 4, 0, 0]}
              className="cursor-pointer transition-opacity duration-200 hover:opacity-80"
              onClick={(entry) => handleBarClick(entry.payload.priority)}
            />
            <XAxis dataKey="priority" tick={PriorityTick} interval={0} height={44} tickLine={false} />
            <YAxis width={24} allowDecimals={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </SummaryCard>
  );
}
