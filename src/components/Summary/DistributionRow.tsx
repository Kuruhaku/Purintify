import type { ReactNode } from "react";
import { Link } from "react-router";

interface DistributionHeaderProps {
  labelHeader: string;
}

interface DistributionRowProps {
  to: string;
  label: ReactNode;
  percentage: number;
}

const columnDesign = "grid grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)] gap-3 sm:grid-cols-[minmax(0,1fr)_2fr]";

export function DistributionHeader({ labelHeader }: DistributionHeaderProps) {
  return (
    <div className={`${columnDesign} px-2 pb-2`}>
      <span className="text-caption-uppercase text-muted">{labelHeader}</span>
      <span className="text-caption-uppercase text-muted">Distribution</span>
    </div>
  );
}

export function DistributionRow({ to, label, percentage }: DistributionRowProps) {
  return (
    <Link
      to={to}
      className={`${columnDesign} hover:bg-canvas-soft/50 items-center rounded-md px-2 py-3 transition-colors duration-200`}
    >
      <div className="text-body-sm text-ink flex min-w-0 items-center gap-2">{label}</div>

      <div className="flex items-center gap-2">
        <div className="bg-canvas-soft h-6 min-w-0 flex-1 overflow-hidden rounded">
          <div
            className="bg-hairline-strong h-full rounded transition-all duration-200"
            style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
          />
        </div>

        <span className="text-caption text-ink w-10 shrink-0 text-right">{percentage}%</span>
      </div>
    </Link>
  );
}
