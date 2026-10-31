import { Link } from "react-router-dom";
import { homePathFor, useAuth } from "../auth/AuthContext";
import AppLayout from "../layouts/AppLayout";

export default function UnauthorizedPage() {
  const { user } = useAuth();
  return (
    <AppLayout>
      <h1 className="text-3xl font-bold">You can’t open this page</h1>
      <p className="mt-2 max-w-md text-ink-soft">
        Your role doesn’t have access to this area. Go back to your own dashboard.
      </p>
      <Link
        to={user ? homePathFor(user.role) : "/login"}
        className="mt-6 inline-block rounded-md bg-teal-deep px-4 py-2 font-semibold text-white hover:bg-teal-mid"
      >
        Back to my dashboard
      </Link>
    </AppLayout>
  );
}
