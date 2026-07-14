import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Dashboard from "./routes/Dashboard";

import Summary from "./routes/Summary";
import Backlog from "./routes/Backlog";
import ProjectLayout from "./layouts/ProjectLayout";
import Timeline from "./routes/Timeline";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/projects" element={<ProjectLayout />}>
          <Route path="summary" element={<Summary />} />
          <Route path="backlog" element={<Backlog />} />
          <Route path="board" element={<Dashboard />} />
          <Route path="timeline" element={<Timeline />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
