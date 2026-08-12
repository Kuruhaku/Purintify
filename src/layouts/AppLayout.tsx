import { Outlet, NavLink } from "react-router";
import { LayoutGrid, Settings, LogOut } from "lucide-react";

export default function AppLayout() {
  // const { user, logout } = useAuth();

  return (
    <div className="app-shell flex h-screen">
      <aside className="border-hairline bg-canvas flex w-16 flex-col items-center gap-6 border-r py-4">
        <div className="text-primary font-bold">JT</div>

        <nav className="flex flex-col items-center gap-4">
          <NavLink
            to="/project"
            className={({ isActive }) =>
              `rounded-md p-2 transition-normal ${
                isActive ? "bg-canvas-soft text-primary" : "text-muted hover:bg-canvas-soft hover:text-ink"
              }`
            }
          >
            <LayoutGrid size={20} />
          </NavLink>
        </nav>

        <div className="mt-auto flex flex-col items-center gap-3">
          <button className="text-muted hover:bg-canvas-soft hover:text-ink rounded-md p-2 transition-normal">
            <Settings size={20} />
          </button>

          <button className="text-muted hover:bg-canvas-soft hover:text-ink rounded-md p-2 transition-normal">
            <LogOut size={20} />
          </button>

          {/* {user?.avatarUrl ? (
            <img src={} alt={} className="h-8 w-8 rounded-full" />
          ) : (
            <div className="bg-primary flex h-8 w-8 items-center justify-center rounded-full text-sm text-white">
              {?. ?? "?"}
            </div>
          )} */}
        </div>
      </aside>

      {/* Everything project-specific renders here — ProjectList, or ProjectLayout + its children */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
