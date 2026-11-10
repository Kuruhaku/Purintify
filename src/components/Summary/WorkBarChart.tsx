import { useParams } from "react-router";
import SummaryCard from "./SummaryCard";
import { DistributionHeader, DistributionRow } from "./DistributionRow";
import { TypeIcons } from "./IssueMeta";

interface DistributionRowParams {
  type: string;
  percentage: number;
}

interface WorkBarChartProps {
  data: DistributionRowParams[];
}

export default function WorkBarChart({ data }: WorkBarChartProps) {
  const { projectId, boardId } = useParams();

  return (
    <SummaryCard title="Types of work" description="Get a breakdown of work items by their types.">
      <DistributionHeader labelHeader="Type" />

      {data.map(({ type, percentage }) => {
        const meta = TypeIcons[type];
        const Icon = meta?.icon;

        return (
          <DistributionRow
            key={type}
            to={`/project/${projectId}/board/${boardId}/issues?filterType=type&value=${encodeURIComponent(type)}`}
            percentage={percentage}
            label={
              <>
                {Icon && <Icon size={14} className="shrink-0" style={{ color: meta.color }} />}
                <span className="truncate">{type}</span>
              </>
            }
          />
        );
      })}
    </SummaryCard>
  );
}
