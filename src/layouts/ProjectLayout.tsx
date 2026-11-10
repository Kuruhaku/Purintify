import { Outlet } from "react-router";
import DashboardHeader from "./DashboardHeader";

export default function ProjectLayout() {
  return (
    <div className="px-4 py-4 sm:px-6 md:px-10 lg:px-20 lg:py-5">
      <DashboardHeader />
      <Outlet />
    </div>
  );
}
