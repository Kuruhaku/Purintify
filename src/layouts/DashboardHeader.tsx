import { Share2, Circle, Rows3, LayoutGrid, UserPlus, User } from "lucide-react";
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

  function NavTab({ to, label, icon: Icon }: NavTabValue) {
    return (
      <NavLink
        to={to}
        end
        className={({ isActive }) =>
          `text-body-sm hover:border-primary flex items-center gap-2 border-b-2 border-transparent py-3 transition-colors ${
            isActive ? "text-primary" : "text-muted"
          }`
        }
        // className="text-body-sm hover:border-primary flex items-center gap-2 border-b-2 border-transparent py-3 transition-colors"
      >
        <Icon size={16} /> {label}
      </NavLink>
    );
  }

  return (
    <header className="border-hairline bg-canvas border-b">
      <div className="mb-4 flex items-center justify-between pt-3">
        <div className="flex items-center gap-1.5">
          <h1 className="text-ink text-display-md font-bold">{boardName}</h1>
        </div>

        <div className="text-muted flex items-center gap-3">
          <button className="border-hairline hover:bg-canvas-soft hover:text-ink rounded-md border p-2 transition-normal">
            <Share2 size={18} />
          </button>

          {isAdmin && (
            <>
              <button
                onClick={() => setIsAddOpen(true)}
                className="border-hairline hover:bg-canvas-soft hover:text-ink flex items-center gap-1.5 rounded-md border px-3 py-2 text-sm transition-normal hover:-translate-y-px"
              >
                <UserPlus size={16} /> Add Member
              </button>

              <button
                onClick={() => setIsManageOpen(true)}
                className="border-hairline hover:bg-canvas-soft hover:text-ink flex items-center gap-1.5 rounded-md border px-3 py-2 text-sm transition-normal hover:-translate-y-px"
              >
                <User size={16} /> Manage Member
              </button>
            </>
          )}
        </div>
      </div>

      <nav className="border-hairline flex items-center gap-10 border-b">
        {tabs.map((tab) => (
          <NavTab key={tab.to} {...tab} />
        ))}
      </nav>

      {isAddOpen && <AddMemberModal projectId={Number(projectId)} onClose={() => setIsAddOpen(false)} />}
      {isManageOpen && <EditMembersModal projectId={Number(projectId)} onClose={() => setIsManageOpen(false)} />}
    </header>
  );
}
