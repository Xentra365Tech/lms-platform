import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Users, Mail, Lock, Building2 } from "lucide-react";
import { useAuth } from "../context/AuthContext.tsx";
import { supabase } from "../lib/supabase.ts";

const ROLE_META = {
  admin: {
    label: "Admin Portal",
    placeholder: "admin@meadowbrookhall.edu.ng",
    dest: "/admin",
  },
  teacher: {
    label: "Teacher Portal",
    placeholder: "teacher@meadowbrookhall.edu.ng",
    dest: "/teacher",
  },
  student: {
    label: "Student Portal",
    placeholder: "student@meadowbrookhall.edu.ng",
    dest: "/student",
  },
  parent: {
    label: "Parent Portal",
    placeholder: "parent@meadowbrookhall.edu.ng",
    dest: "/parent/tuition-bills",
  },
};

const ROLE_DEST: Record<string, string> = {
  SUPER_ADMIN: "/super-admin",
  SCHOOL_ADMIN: "/admin",
  TEACHER: "/teacher",
  STUDENT: "/student",
  PARENT: "/parent/tuition-bills",
};

type PortalRole = keyof typeof ROLE_META;
const PORTAL_ROLES: PortalRole[] = ["admin", "teacher", "student", "parent"];

function isPortalRole(role: string | undefined): role is PortalRole {
  return role !== undefined && Object.prototype.hasOwnProperty.call(ROLE_META, role);
}

export default function PortalLoginPage() {
  const { role } = useParams();
  const nav = useNavigate();
  const { signIn, branding } = useAuth();

  const activeRole = isPortalRole(role) ? role : "parent";
  const meta = ROLE_META[activeRole];

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      await signIn(email.trim(), password);
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;

      if (token) {
        const res = await fetch(
          `${(import.meta.env.VITE_API_URL ?? "http://localhost:4000").replace(/\/+$/, "")}/api/auth/me`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (res.ok) {
          const me = (await res.json()) as { user?: { role?: string } };
          const serverRole = me.user?.role;
          if (serverRole && ROLE_DEST[serverRole]) {
            nav(ROLE_DEST[serverRole], { replace: true });
            return;
          }
        }
      }

      nav(meta.dest, { replace: true });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Sign-in failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F4FF]">
      <header className="flex items-center justify-between border-b border-slate-200/70 bg-white px-6 py-3.5">
        <Link
          to="/"
          aria-label="Return to the school website"
          title="Return to the school website"
          className="flex items-center gap-2 text-sm font-bold text-slate-900"
        >
          <span className="grid size-7 place-items-center rounded bg-[#881337] text-white">
            <Building2 size={14} />
          </span>
          {branding?.schoolName ?? "Meadowbrook Hall"}
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/" className="hidden text-xs font-semibold text-slate-600 hover:text-indigo-600 sm:inline">
            School Website
          </Link>
          <Link to="/portals" className="text-xs font-semibold text-slate-600 hover:text-indigo-600">
            ← Back to Portals
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-10">
        <div className="mb-5 flex flex-wrap gap-1.5 rounded-full bg-white p-1 shadow-xs">
          {PORTAL_ROLES.map((portalRole) => (
            <button
              key={portalRole}
              type="button"
              onClick={() => nav(`/login/${portalRole}`)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition ${
                activeRole === portalRole
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {portalRole}
            </button>
          ))}
        </div>

        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mx-auto grid size-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
            <Users size={20} />
          </div>
          <h1 className="mt-4 text-center text-xl font-bold text-slate-900">{meta.label}</h1>
          <p className="mt-1 text-center text-xs text-slate-500">
            Sign in to view report cards, attendance, and fee receipts.
          </p>

          {errorMsg && (
            <div className="mt-4 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-xs">
            <label className="grid gap-1.5 font-semibold text-slate-700">
              Email or Portal ID
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 focus-within:border-indigo-500">
                <Mail size={14} className="text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={meta.placeholder}
                  className="flex-1 bg-transparent text-xs outline-none"
                />
              </div>
            </label>

            <label className="grid gap-1.5 font-semibold text-slate-700">
              Password
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 focus-within:border-indigo-500">
                <Lock size={14} className="text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="flex-1 bg-transparent text-xs outline-none"
                />
              </div>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-indigo-600 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700 disabled:opacity-60"
            >
              {submitting ? "Signing in…" : `Login to ${meta.label}`}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}