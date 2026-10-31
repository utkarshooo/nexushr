import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import { homePathFor, useAuth } from "../auth/AuthContext";
import type { ApiError } from "../types/auth";

const DEMO_ACCOUNTS = [
  { label: "Admin", email: "admin@nexushr.com" },
  { label: "HR", email: "hr@nexushr.com" },
  { label: "Manager", email: "manager@nexushr.com" },
  { label: "Employee", email: "emp@nexushr.com" },
];

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={homePathFor(user.role)} replace />;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const signedIn = await login(email, password);
      navigate(homePathFor(signedIn.role), { replace: true });
    } catch (err) {
      if (isAxiosError<ApiError>(err)) {
        setError(
          err.response?.data?.message ??
            "Cannot reach the server. Check that the backend is running on port 8080."
        );
      } else {
        setError("Sign in failed. Try again.");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-full md:grid-cols-[1fr_1.1fr]">
      <section className="flex flex-col justify-between bg-teal-deep p-8 text-white md:p-12">
        <span className="text-xl font-bold tracking-tight">NexusHR</span>
        <div className="my-12 max-w-md">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Every employee record, one place.
          </h1>
          <p className="mt-4 text-lg text-white/80">
            Leave, attendance, payroll and performance, kept in step for your whole workforce.
          </p>
        </div>
        <p className="text-sm text-white/60">Internship build · Zidio Development</p>
      </section>

      <section className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-sm">
          <h2 className="text-2xl font-semibold">Sign in</h2>
          <p className="mt-1 text-ink-soft">Use your work email to continue.</p>

          <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">
                Work email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-md border border-line bg-white px-3 py-2.5"
              />
            </div>
            <div>
              <label htmlFor="password" className="mb-1 block text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-md border border-line bg-white px-3 py-2.5"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-danger">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy || !email || !password}
              className="w-full rounded-md bg-teal-deep px-4 py-2.5 font-semibold text-white hover:bg-teal-mid disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>

          {import.meta.env.DEV && (
            <div className="mt-8 border-t border-line pt-5">
              <p className="text-sm font-medium">Demo accounts (password: Password@123)</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {DEMO_ACCOUNTS.map((a) => (
                  <button
                    key={a.email}
                    type="button"
                    onClick={() => {
                      setEmail(a.email);
                      setPassword("Password@123");
                    }}
                    className="rounded-full border border-line bg-white px-3 py-1 text-sm hover:border-teal-mid"
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
