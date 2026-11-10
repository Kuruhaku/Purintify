import { useParams } from "react-router";
import SummaryCard from "./SummaryCard";
import { DistributionHeader, DistributionRow } from "./DistributionRow";

interface DistributionRowParams {
  name: string;
  initials: string;
  percentage: number;
  fill: string;
}

interface TeamBarChartProps {
  data: DistributionRowParams[];
}

export default function TeamBarChart({ data }: TeamBarChartProps) {
  const { projectId, boardId } = useParams();

  return (
    <SummaryCard title="Team workload" description="Monitor the capacity of your team.">
      <DistributionHeader labelHeader="Member" />

      {data.map(({ name, initials, percentage, fill }) => (
        <DistributionRow
          key={name}
          to={`/project/${projectId}/board/${boardId}/issues?filterType=assignee&value=${encodeURIComponent(name)}`}
          percentage={percentage}
          label={
            <>
              <div
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[8px] font-semibold text-white"
                style={{ backgroundColor: fill }}
              >
                {initials}
              </div>
              <span className="truncate">{name}</span>
            </>
          }
        />
      ))}
    </SummaryCard>
  );
}
