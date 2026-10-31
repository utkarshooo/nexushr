import { Navigate, Route, Routes } from "react-router-dom";
import { homePathFor, useAuth } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RoleDashboard from "./pages/RoleDashboard";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import type { Role } from "./types/auth";

const ROLES: Role[] = ["ADMIN", "HR", "MANAGER", "EMPLOYEE"];

function Landing() {
  const { user } = useAuth();
  return <Navigate to={user ? homePathFor(user.role) : "/login"} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<LoginPage />} />
      {ROLES.map((role) => (
        <Route
          key={role}
          path={`/${role.toLowerCase()}`}
          element={
            <ProtectedRoute roles={[role]}>
              <RoleDashboard role={role} />
            </ProtectedRoute>
          }
        />
      ))}
      <Route
        path="/unauthorized"
        element={
          <ProtectedRoute>
            <UnauthorizedPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Landing />} />
    </Routes>
  );
}
