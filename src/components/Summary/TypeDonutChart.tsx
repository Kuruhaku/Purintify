import { Pie, PieChart, Tooltip, ResponsiveContainer } from "recharts";
import SummaryCard from "./SummaryCard";

interface SummaryDonutChartProps {
  data: { status: string; percentage: number; fill: string }[];
}

export default function SummaryDonutChart({ data }: SummaryDonutChartProps) {
  return (
    <SummaryCard title="Status Overview" description="Get a snapshot of the status of your work items">
      {data.length === 0 ? (
        <p className="text-body-sm text-muted py-10 text-center">No data yet.</p>
      ) : (
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <div className="card-chart h-56 w-full min-w-0 sm:h-70 sm:flex-1">
            <ResponsiveContainer width={"100%"} height={"100%"}>
              <PieChart>
                <Tooltip />
                <Pie data={data} dataKey="percentage" nameKey="status" innerRadius="55%" outerRadius="85%" paddingAngle={2} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:flex-col sm:flex-nowrap sm:justify-start">
            {data.map((d) => (
              <li key={d.status} className="text-body-sm text-ink flex items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: d.fill }} />
                {d.status}
                <span className="text-muted">{d.percentage}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </SummaryCard>
  );
}
