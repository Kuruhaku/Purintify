import { useNavigate, useParams } from "react-router";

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
  const navigate = useNavigate();
  const { projectId, boardId } = useParams();

  function DistributionRow({ percentage, initials, name, fill }: DistributionRowParams) {
    return (
      <div
        onClick={() =>
          navigate(`/project/${projectId}/board/${boardId}/issues?filterType=assignee&value=${encodeURIComponent(name)}`)
        }
        className="group hover:bg-canvas-soft/50 grid grid-cols-[minmax(0,1fr)_2fr] items-center gap-3 rounded-md px-2 py-3 transition-colors duration-200"
      >
        <div className="text-body-sm text-ink flex items-center gap-5">
          <div
            className="flex h-6 w-6 items-center justify-center rounded-full text-[8px] font-semibold text-white transition-transform duration-200"
            style={{ backgroundColor: fill }}
          >
            {initials}
          </div>
          {name}
        </div>
        <div className="bg-canvas-soft relative h-6 w-full overflow-hidden rounded">
          {percentage > 0 && (
            <div
              className="bg-hairline-strong flex h-full items-center rounded px-2 transition-all duration-200"
              style={{ width: `${percentage}%` }}
            >
              <span className="text-caption text-ink whitespace-nowrap">{percentage}%</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="card-container bg-surface-card border-hairline rounded-lg border p-5">
      <div className="card-header">
        <h1 className="text-title-sm text-ink font-medium">Team workload</h1>
        <p className="text-body-sm text-muted">Monitor the capacity of your team.</p>
      </div>

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)_2fr] gap-4 pb-2">
        <span className="text-caption-uppercase text-muted">Type</span>
        <span className="text-caption-uppercase text-muted">Distribution</span>
      </div>

      {data.map((row, index) => (
        <DistributionRow key={index} {...row} />
      ))}
    </div>
  );
}
