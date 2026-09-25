import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Dashboard from "./routes/Dashboard";
import ProjectPicker from "./routes/ProjectPicker";
import Summary from "./routes/Summary";
import Backlog from "./routes/Backlog";
import ProjectLayout from "./layouts/ProjectLayout";
import AppLayout from "./layouts/AppLayout";
import BoardPicker from "./routes/BoardPicker";
import AllIssueSummary from "./components/Summary/AllIssueSummary";
import Login from "./routes/Login";
import { AuthProvider } from "./context/AuthProvider";
import { ToastProvider } from "./context/ToastProvider";
import ProtectedRoute from "./routes/ProtectedRoute";
import Settings from "./routes/Settings";

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/project" replace />} />
            <Route path="/login" element={<Login />} />

            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route path="/settings" element={<Settings />} />
                <Route path="/project" element={<ProjectPicker />} />
                <Route path="/project/:projectId/board" element={<BoardPicker />} />
                <Route path="/project/:projectId" element={<ProjectLayout />}>
                  <Route path="summary/:boardId" element={<Summary />} />
                  <Route path="board/:boardId/issues" element={<AllIssueSummary />} />
                  <Route path="backlog/:boardId" element={<Backlog />} />
                  <Route path="board/:boardId" element={<Dashboard />} />
                </Route>
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </AuthProvider>
  );
}
