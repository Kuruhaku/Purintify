import type { LucideIcon } from "lucide-react";

type SummaryStatCardProps = {
  value: number;
  label: string;
  icon: LucideIcon;
};

export default function SummaryStatCard({ value, label, icon: Icon }: SummaryStatCardProps) {
  return (
    <div className="stat-card-container bg-surface-card/40 flex flex-1 flex-row items-center gap-5 rounded-2xl p-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl">
      <div className="stat-card-icon border-hairline hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal">
        <Icon size={20} />
      </div>

      <div className="stat-card-detail text-body-sm">
        <h2 className="stat-card-value font-bold">
          {value} {label}
        </h2>
        <p className="text-muted">in the last 7 days</p>
      </div>
    </div>
  );
}
