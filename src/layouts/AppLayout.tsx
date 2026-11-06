import { Outlet, NavLink, useParams } from "react-router";
import { LayoutGrid, Settings, LogOut, FolderKanban } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router";
import { useToast } from "../context/ToastContext";

interface NavItem {
  to: string;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  end?: boolean;
}

function ShowNavItem({ to, label, icon: Icon, end }: NavItem) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `text-body-sm flex items-center gap-3 rounded-md px-3 py-3 font-medium transition-normal ${
          isActive ? "bg-canvas-soft text-primary" : "text-muted hover:bg-canvas-soft hover:text-ink"
        }`
      }
    >
      <Icon size={18} />
      {label}
    </NavLink>
  );
}

export default function AppLayout() {
  const { user } = useAuth();
  const { logout: setAuth } = useAuth();
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const primaryNav: NavItem[] = [
    { to: "/project", label: "Projects", icon: FolderKanban, end: true },
    { to: `/project/${projectId}/board`, label: "Boards", icon: LayoutGrid },
  ];

  function handleLogout() {
    setAuth();
    showToast("Account logout successfully.");
    navigate("/login");
  }

  return (
    <div className="app-shell flex h-screen">
      <aside className="border-hairline bg-canvas flex w-56 flex-col border-r py-5">
        <div className="item-center flex gap-2 px-5 pb-6">
          <div className="bg-primary text-body-sm flex h-7 w-7 items-center justify-center rounded-md font-semibold text-white">
            <p>P</p>
          </div>
          <span className="font-display text-title-sm text-ink font-semibold">Purintify</span>
        </div>

        <nav className="flex flex-col gap-1 px-3">
          {primaryNav.map((item) => (
            <ShowNavItem key={item.to} {...item} />
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-1 px-3">
          <div className="border-hairline mb-2 border-t pt-3">
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `text-body-sm flex items-center gap-3 rounded-md px-3 py-3 font-medium transition-normal ${
                  isActive ? "bg-canvas-soft text-primary" : "text-muted hover:bg-canvas-soft hover:text-ink"
                }`
              }
            >
              <Settings size={18} />
              Account
            </NavLink>

            <button
              onClick={() => handleLogout()}
              className="text-muted hover:bg-canvas-soft hover:text-ink text-body-sm flex w-full items-center gap-3 rounded-md px-3 py-3 font-medium transition-normal"
            >
              <LogOut size={18} />
              Log out
            </button>

            <div className="border-hairline mt-3 flex items-center gap-2.5 border-t px-3 pt-5">
              {user?.avatarColor ? (
                <div
                  className="text-body-sm flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-semibold text-white"
                  style={{ backgroundColor: user.avatarColor }}
                >
                  {user.initials}
                </div>
              ) : (
                <div className="bg-canvas-soft text-muted text-body-sm flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-semibold">
                  ?
                </div>
              )}
              <div className="min-w-0">
                <p className="text-ink text-body-sm truncate font-medium">{user?.displayName ?? "Guest"}</p>
                <p className="text-muted truncate text-[12px]">{user?.email}</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        {" "}
        {/* Everything project-specific renders here — ProjectList, or ProjectLayout + its children */}
        <Outlet />
      </main>
    </div>
  );
}
