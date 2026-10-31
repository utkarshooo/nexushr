import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const ROLE_LABEL = {
  ADMIN: "Administrator",
  HR: "HR",
  MANAGER: "Manager",
  EMPLOYEE: "Employee",
} as const;

export default function AppLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const signOut = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-full flex flex-col">
      <header className="bg-teal-deep text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <span className="text-lg font-bold tracking-tight">NexusHR</span>
          {user && (
            <div className="flex items-center gap-4 text-sm">
              <span className="hidden sm:inline text-white/80">
                {user.email} · {ROLE_LABEL[user.role]}
              </span>
              <button
                onClick={signOut}
                className="rounded-md border border-white/40 px-3 py-1.5 font-medium hover:bg-white/10"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8">{children}</main>
    </div>
  );
}
