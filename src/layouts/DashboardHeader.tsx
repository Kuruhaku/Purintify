import { Circle, Rows3, LayoutGrid, UserPlus, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { NavLink, useParams } from "react-router";
import { useProjectAdmin, useProjects } from "../hooks/useProjectQueries";
import { useState } from "react";
import AddMemberModal from "../components/ProjectMember/AddMemberModal";
import EditMembersModal from "../components/ProjectMember/EditMemberModal";

interface NavTabValue {
  to: string;
  label: string;
  icon: LucideIcon;
}

function NavTab({ to, label, icon: Icon }: NavTabValue) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `text-body-sm hover:border-primary flex shrink-0 items-center gap-2 border-b-2 border-transparent py-3 whitespace-nowrap transition-colors ${
          isActive ? "text-primary" : "text-muted"
        }`
      }
    >
      <Icon size={16} /> {label}
    </NavLink>
  );
}

const actionBtn =
  "border-hairline hover:bg-canvas-soft hover:text-ink transition-normal flex items-center gap-1.5 rounded-md border px-3 py-2.5 text-sm hover:-translate-y-px sm:py-2";

export default function DashboardHeader() {
  const { boardId, projectId } = useParams();
  const { data: projects } = useProjects();
  const isAdmin = useProjectAdmin(Number(projectId));
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isManageOpen, setIsManageOpen] = useState(false);

  const boardName =
    projects?.find((p) => p.id === Number(projectId))?.boards.find((b) => b.id === Number(boardId))?.name ?? "Board";

  const tabs = [
    { to: `summary/${boardId}`, label: "Summary", icon: Circle },
    { to: `backlog/${boardId}`, label: "Backlog", icon: Rows3 },
    { to: `board/${boardId}`, label: "Board", icon: LayoutGrid },
  ];

  return (
    <header className="border-hairline bg-canvas border-b px-4 sm:px-0">
      <div className="mb-3 flex flex-col gap-3 pt-3 sm:mb-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-ink text-display-sm sm:text-display-md min-w-0 truncate font-bold">{boardName}</h1>

        {isAdmin && (
          <div className="text-muted flex flex-wrap items-center gap-2 sm:gap-5">
            <button onClick={() => setIsAddOpen(true)} className={actionBtn}>
              <UserPlus size={16} /> Add Member
            </button>

            <button onClick={() => setIsManageOpen(true)} className={actionBtn}>
              <User size={16} /> Manage Member
            </button>
          </div>
        )}
      </div>

      <nav className="border-hairline -mx-4 flex items-center gap-8 overflow-x-auto border-b px-4 sm:mx-0 sm:gap-10 sm:px-0">
        {tabs.map((tab) => (
          <NavTab key={tab.to} {...tab} />
        ))}
      </nav>

      {isAddOpen && <AddMemberModal projectId={Number(projectId)} onClose={() => setIsAddOpen(false)} />}
      {isManageOpen && <EditMembersModal projectId={Number(projectId)} onClose={() => setIsManageOpen(false)} />}
    </header>
  );
}
