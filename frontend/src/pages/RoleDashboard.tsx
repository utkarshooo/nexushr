import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import api from "../api/client";
import AppLayout from "../layouts/AppLayout";
import type { Me, Role } from "../types/auth";

const COPY: Record<Role, { title: string; blurb: string }> = {
  ADMIN: {
    title: "Admin dashboard",
    blurb: "Users, roles, departments and audit logs will live here.",
  },
  HR: {
    title: "HR dashboard",
    blurb: "Onboarding, leave policy, payroll runs and attrition risk will live here.",
  },
  MANAGER: {
    title: "Manager dashboard",
    blurb: "Team attendance, leave approvals and reviews will live here.",
  },
  EMPLOYEE: {
    title: "My workspace",
    blurb: "Your attendance, leave balance, payslips and goals will live here.",
  },
};

type CheckState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "done"; code: number; text: string };

export default function RoleDashboard({ role }: { role: Role }) {
  const [me, setMe] = useState<Me | null>(null);
  const [meError, setMeError] = useState(false);
  const [check, setCheck] = useState<CheckState>({ status: "idle" });

  useEffect(() => {
    api
      .get<Me>("/users/me")
      .then((r) => setMe(r.data))
      .catch(() => setMeError(true));
  }, []);

  const runCheck = async () => {
    setCheck({ status: "loading" });
    try {
      const r = await api.get("/check/hr");
      setCheck({ status: "done", code: r.status, text: JSON.stringify(r.data) });
    } catch (err) {
      if (isAxiosError(err) && err.response) {
        setCheck({ status: "done", code: err.response.status, text: err.response.data?.message ?? "" });
      } else {
        setCheck({ status: "done", code: 0, text: "Cannot reach the server" });
      }
    }
  };

  const copy = COPY[role];
  const allowed = role === "HR" || role === "ADMIN";

  return (
    <AppLayout>
      <h1 className="text-3xl font-bold">
        {me ? `Welcome, ${me.fullName}` : meError ? "Welcome" : "Loading…"}
      </h1>
      <p className="mt-1 text-ink-soft">{copy.title}</p>
      <p className="mt-6 max-w-xl text-lg">{copy.blurb}</p>

      <section className="mt-10 max-w-xl rounded-lg border border-line bg-white p-5">
        <h2 className="text-lg font-semibold">Access check</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Calls an endpoint that only HR and Admin can use. You should see{" "}
          {allowed ? "a 200 response" : "a 403 response"} as {role.toLowerCase()}.
        </p>
        <button
          onClick={runCheck}
          disabled={check.status === "loading"}
          className="mt-4 rounded-md bg-teal-deep px-4 py-2 font-semibold text-white hover:bg-teal-mid disabled:opacity-50"
        >
          Test HR-only endpoint
        </button>

        {check.status === "done" && (
          <p
            role="status"
            className={`mt-4 rounded-md px-3 py-2 text-sm ${
              check.code === 200 ? "bg-green-50 text-ok" : "bg-red-50 text-danger"
            }`}
          >
            {check.code === 0 ? check.text : `HTTP ${check.code} · ${check.text}`}
          </p>
        )}
      </section>
    </AppLayout>
  );
}
