import { CheckSquare, Bookmark, GitFork, Zap, Bug, type LucideIcon } from "lucide-react";
import { useNavigate, useParams } from "react-router";

interface DistributionRowParams {
  type: string;
  percentage: number;
}

interface WorkBarChartProps {
  data: DistributionRowParams[];
}

export default function WorkBarChart({ data }: WorkBarChartProps) {
  const navigate = useNavigate();
  const { projectId, boardId } = useParams();

  const TYPE_ICONS: Record<string, { icon: LucideIcon; color: string }> = {
    Task: { icon: CheckSquare, color: "#378ADD" },
    Story: { icon: Bookmark, color: "#6FCF97" },
    Subtask: { icon: GitFork, color: "#B48CE0" },
    Bug: { icon: Bug, color: "#DE350B" },
    Epic: { icon: Zap, color: "#8B5CF6" },
  };

  function DistributionRow({ type, percentage }: DistributionRowParams) {
    const { icon: Icon, color } = TYPE_ICONS[type] ?? {};

    return (
      <div
        onClick={() => navigate(`/project/${projectId}/board/${boardId}/issues?filterType=type&value=${type}`)}
        className="group hover:bg-canvas-soft/50 grid grid-cols-[minmax(0,1fr)_2fr] items-center gap-3 rounded-md px-2 py-3 transition-colors duration-200"
      >
        <div className="text-body-sm text-ink flex items-center gap-2">
          {Icon && <Icon size={14} style={{ color }} />}
          {type}
        </div>

        <div className="bg-canvas-soft relative h-6 w-full overflow-hidden rounded">
          {percentage > 0 && (
            <div className="bg-hairline-strong flex h-full items-center rounded px-2" style={{ width: `${percentage}%` }}>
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
        <h1 className="text-title-sm text-ink font-medium">Types of work</h1>
        <p className="text-body-sm text-muted">Get a breakdown of work items by their types.</p>
      </div>

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)_2fr] gap-4 pb-2">
        <span className="text-caption-uppercase text-muted">Type</span>
        <span className="text-caption-uppercase text-muted">Distribution</span>
      </div>

      {data.map((row) => (
        <DistributionRow key={row.type} {...row} />
      ))}
    </div>
  );
}
