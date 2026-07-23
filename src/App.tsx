import { BrowserRouter, Routes, Route } from "react-router";
import Dashboard from "./routes/Dashboard";

import Summary from "./routes/Summary";
import Backlog from "./routes/Backlog";
import ProjectLayout from "./layouts/ProjectLayout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/projects" element={<ProjectLayout />}>
          <Route path="summary" element={<Summary />} />
          <Route path="backlog" element={<Backlog />} />
          <Route path="board" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
