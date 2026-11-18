import { Outlet, NavLink, useParams, useLocation } from "react-router";
import { LayoutGrid, Settings, LogOut, FolderKanban, Menu, X } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router";
import { useToast } from "../context/ToastContext";
import { useEffect, useState } from "react";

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

function Brand() {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-primary text-body-sm flex h-7 w-7 items-center justify-center rounded-md font-semibold text-white">
        P
      </div>
      <span className="font-display text-title-sm text-ink font-semibold">Purintify</span>
    </div>
  );
}

export default function AppLayout() {
  const { user, logout: setAuth } = useAuth();
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { showToast } = useToast();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const primaryNav: NavItem[] = [
    { to: "/project", label: "Projects", icon: FolderKanban, end: true },
    ...(projectId ? [{ to: `/project/${projectId}/board`, label: "Boards", icon: LayoutGrid }] : []),
  ];

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isSidebarOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsSidebarOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSidebarOpen]);

  function handleLogout() {
    setAuth();
    showToast("Account logout successfully.");
    navigate("/login");
  }

  return (
    <div className="app-shell flex h-dvh flex-col overflow-hidden xl:flex-row">
      <div className="border-hairline bg-canvas flex items-center gap-3 border-b px-4 py-3 xl:hidden">
        <button
          type="button"
          aria-label="Open navigation"
          aria-expanded={isSidebarOpen}
          onClick={() => setIsSidebarOpen(true)}
          className="text-muted hover:bg-canvas-soft hover:text-ink -ml-2 rounded-md p-2"
        >
          <Menu size={22} />
        </button>
        <Brand />
      </div>

      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/40 xl:hidden"
        />
      )}

      <aside
        className={`border-hairline bg-canvas fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r py-5 transition-transform duration-200 xl:static xl:z-auto xl:w-56 xl:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-2 px-5 pb-6">
          <Brand />
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setIsSidebarOpen(false)}
            className="text-muted hover:bg-canvas-soft hover:text-ink rounded-md p-2 xl:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-3">
          {primaryNav.map((item) => (
            <ShowNavItem key={item.to} {...item} />
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-1 px-3">
          <div className="border-hairline mb-2 border-t pt-3">
            <ShowNavItem to="/settings" label="Account" icon={Settings} />

            <button
              type="button"
              onClick={handleLogout}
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
                <p className="text-muted truncate text-xs">{user?.email}</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="relative min-w-0 flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
