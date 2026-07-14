import { Outlet } from "react-router";
import DashboardHeader from "./DashboardHeader";

export default function ProjectLayout() {
  return (
    <div className="px-20 py-5">
      <DashboardHeader />
      <Outlet />
    </div>
  );
}
