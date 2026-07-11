import { Maximize2, PanelRight, Share2, Zap, Circle, Rows3, LayoutGrid, GanttChartIcon } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { NavLink } from "react-router";

interface NavTabValue {
  to: string;
  label: string;
  icon: LucideIcon;
}

export default function DashboardHeader() {
  const tabs = [
    { to: "summary", label: "Summary", icon: Circle },
    { to: "backlog", label: "Backlog", icon: Rows3 },
    { to: "board", label: "Board", icon: LayoutGrid },
    { to: "timeline", label: "timeline", icon: GanttChartIcon },
  ];

  function NavTab({ to, label, icon: Icon }: NavTabValue) {
    return (
      <NavLink
        to={to}
        className="text-body-sm hover:border-primary flex items-center gap-2 border-b-2 border-transparent py-3 transition-colors"
      >
        <Icon size={16} /> {label}
      </NavLink>
    );
  }

  return (
    <header className="border-hairline bg-canvas border-b">
      <div className="mb-4 flex items-center justify-between pt-3">
        <div className="flex items-center gap-1.5">
          <h1 className="text-ink text-display-md font-bold">My Placeholder</h1>
        </div>

        <div className="text-muted flex items-center gap-3">
          <button className="border-hairline hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal">
            <Share2 size={18} />
          </button>

          <button className="border-hairline hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal">
            <Zap size={18} />
          </button>

          <button className="border-hairline hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal">
            <PanelRight size={18} />
          </button>

          <button className="border-hairline hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>

      <nav className="border-hairline flex items-center gap-10 border-b">
        {tabs.map((tab) => (
          <NavTab key={tab.to} {...tab} />
        ))}
      </nav>
    </header>
  );
}
