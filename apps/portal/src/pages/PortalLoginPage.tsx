import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
} from "lucide-react";
import loginimg from "../assets/school/loginimg.jpeg";
import { useAuth } from "../context/AuthContext.tsx";
import { useSiteContent } from "../context/SiteContentContext.tsx";
import { supabase } from "../lib/supabase.ts";

const ROLE_META = {
  admin: {
    shortLabel: "Admin",
    label: "Admin Portal",
    placeholder: "admin@meadowbrookhall.edu.ng",
    dest: "/admin",
  },
  teacher: {
    shortLabel: "Teacher",
    label: "Teacher Portal",
    placeholder: "teacher@meadowbrookhall.edu.ng",
    dest: "/teacher",
  },
  student: {
    shortLabel: "Student",
    label: "Student Portal",
    placeholder: "student@meadowbrookhall.edu.ng",
    dest: "/student",
  },
  parent: {
    shortLabel: "Parent",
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

/** Deeper two-tone academic line-art sketch pattern */
function AcademicSketchPattern() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full text-[#3f01ad] opacity-[0.12]"
    >
      <defs>
        <pattern
          id="academic-sketches"
          width="220"
          height="220"
          patternUnits="userSpaceOnUse"
        >
          {/* Open Book (top-left) */}
          <g
            transform="translate(22, 24) rotate(-8)"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 6h14a4 4 0 0 1 4 4v20a3 3 0 0 0-3-3H2z" />
            <path d="M38 6H24a4 4 0 0 0-4 4v20a3 3 0 0 1 3-3h15z" />
            <path fill="none" d="M7 12h7M7 17h7M26 12h7M26 17h7" />
          </g>

          {/* Erlenmeyer Chemistry Flask (top-right) */}
          <g
            transform="translate(142, 20) rotate(10)"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path fill="none" d="M14 4h12" />
            <path d="M16 4v10L6 32a3 3 0 0 0 2.6 4.5h22.8A3 3 0 0 0 34 32L24 14V4" />
            <path fill="none" d="M10 26h20" />
            <circle cx="17" cy="31" r="1.4" />
            <circle cx="23" cy="29" r="1.4" />
            <circle cx="20" cy="20" r="1.2" />
          </g>

          {/* Classic School Building (center) */}
          <g
            transform="translate(82, 92)"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path fill="none" d="M22 4v6M22 4l7 2.5-7 2.5" />
            <path d="M10 18 22 10l12 8" />
            <path d="M4 22h36v20H4z" />
            <path fill="none" d="M12 18v24M32 18v24" />
            <path d="M19 42v-9a3 3 0 0 1 6 0v9" />
            <rect x="7" y="27" width="3" height="4" />
            <rect x="34" y="27" width="3" height="4" />
          </g>

          {/* Graduation Cap (bottom-left) */}
          <g
            transform="translate(24, 156) rotate(-12)"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 2 14l18 8 18-8z" />
            <path fill="none" d="M9 17v9c0 3 5 6 11 6s11-3 11-6v-9" />
            <path fill="none" d="M36 15v11" />
          </g>

          {/* Globe (bottom-right) */}
          <g
            transform="translate(148, 152) rotate(6)"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="18" cy="18" r="12" />
            <ellipse fill="none" cx="18" cy="18" rx="5.5" ry="12" />
            <path fill="none" d="M6 18h24" />
            <path fill="none" d="M12 34h12M18 30v4" />
          </g>

          {/* Pencil Accent */}
          <g
            transform="translate(96, 28) rotate(35)"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 2h6v18l-3 5-3-5z" />
            <path fill="none" d="M4 6h6" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#academic-sketches)" />
    </svg>
  );
}

export default function PortalLoginPage() {
  const { role } = useParams();
  const nav = useNavigate();
  const { signIn, branding } = useAuth();
  const { content } = useSiteContent();

  const activeRole = isPortalRole(role) ? role : "parent";
  const meta = ROLE_META[activeRole];

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const schoolName =
    branding?.schoolName ?? content.schoolInfo.name ?? "Meadowbrook Hall School";
  const shortName = content.schoolInfo.shortName ?? "Meadowbrook Hall";
  const loginBackground = content.schoolInfo.loginPhoto || loginimg;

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
          { headers: { Authorization: `Bearer ${token}` } },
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
    <div className="flex min-h-screen flex-col bg-[#F5F4FF] lg:grid lg:grid-cols-2">
      {/* MOBILE / TABLET COMPACT CAMPUS BANNER (visible below lg) */}
      <div className="relative h-44 w-full overflow-hidden sm:h-52 lg:hidden">
        <img
          src={loginBackground}
          alt={`${schoolName} campus in Ikeja GRA, Lagos`}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#1e0054]/90 via-[#3f01ad]/75 to-[#881337]/80" />
        <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:px-8 sm:py-5">
          <div className="flex items-center justify-between gap-2">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/25 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md"
            >
              <ArrowLeft size={13} />
              <span>{shortName}</span>
            </Link>
            <Link
              to="/portals"
              className="rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md"
            >
              All Portals
            </Link>
          </div>

          <div className="max-w-md text-white">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-200">
              <Sparkles size={12} />
              {content.schoolInfo.admissionsBadge}
            </span>
            <p className="mt-0.5 line-clamp-1 text-base font-bold sm:text-lg">
              “{content.schoolInfo.tagline}”
            </p>
          </div>
        </div>
      </div>

      {/* LEFT COLUMN: PORTAL SIGN-IN WITH ACADEMIC SKETCH WATERMARK */}
      <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-linear-to-b from-[#faf9ff] via-white to-[#fdf8fa] px-5 py-6 sm:px-10 sm:py-8 lg:px-14 xl:px-16">
        {/* Repeating academic sketches (books, flask, schoolhouse, cap, globe, pencil) */}
        <AcademicSketchPattern />

        {/* Ambient soft background accents */}
        <div className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-indigo-200/35 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 size-72 rounded-full bg-rose-200/25 blur-3xl" />

        {/* Desktop Top Navigation */}
        <header className="relative z-10 hidden items-center justify-between gap-4 lg:flex">
          <Link
            to="/"
            aria-label="Return to the school website"
            title="Return to the school website"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 transition hover:text-[#3f01ad]"
          >
            <ArrowLeft size={14} />
            <span>Back to {shortName}</span>
          </Link>

          <Link
            to="/portals"
            className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#3f01ad] transition hover:bg-indigo-100"
          >
            All Portals
          </Link>
        </header>

        {/* Centered Form Area */}
        <main className="relative z-10 mx-auto my-auto w-full max-w-md space-y-5 py-4 sm:space-y-6">
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-linear-to-br from-[#3f01ad] to-[#881337] text-white shadow-sm">
              <Building2 size={20} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold uppercase tracking-wider text-[#881337]">
                {schoolName}
              </p>
              <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                {meta.label}
              </h1>
            </div>
          </div>

          {/* Responsive Role Switcher */}
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Switch portal role
            </p>
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-slate-200/80 bg-white/90 p-1.5 shadow-2xs backdrop-blur-xs sm:grid-cols-4">
              {PORTAL_ROLES.map((portalRole) => {
                const roleItem = ROLE_META[portalRole];
                const isSelected = activeRole === portalRole;
                return (
                  <button
                    key={portalRole}
                    type="button"
                    onClick={() => {
                      setErrorMsg(null);
                      nav(`/login/${portalRole}`);
                    }}
                    className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold capitalize transition ${
                      isSelected
                        ? "bg-[#3f01ad] text-white shadow-xs"
                        : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                    }`}
                  >
                    <span>{roleItem.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          
          {errorMsg && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <label className="grid gap-1.5 font-semibold text-slate-700">
              Email or Portal ID
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-2xs transition focus-within:border-[#3f01ad] focus-within:ring-4 focus-within:ring-indigo-500/10">
                <Mail size={15} className="shrink-0 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={meta.placeholder}
                  className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-xs placeholder:text-slate-400"
                />
              </div>
            </label>

            <label className="grid gap-1.5 font-semibold text-slate-700">
              <div className="flex items-center justify-between gap-2">
                <span>Password</span>
                <Link
                  to="/help"
                  className="text-[11px] font-semibold text-[#3f01ad] hover:underline"
                >
                  Need help signing in?
                </Link>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-2xs transition focus-within:border-[#3f01ad] focus-within:ring-4 focus-within:ring-indigo-500/10">
                <Lock size={15} className="shrink-0 text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-slate-400 transition hover:text-slate-700"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#3f01ad] py-3 text-xs font-bold text-white shadow-md shadow-indigo-900/15 transition hover:bg-[#32018a] disabled:opacity-60"
            >
              <span>{submitting ? "Signing in…" : `Login to ${meta.label}`}</span>
              <ArrowRight size={15} />
            </button>
          </form>
        </main>

        {/* Footer info */}
        <footer className="relative z-10 pt-4 text-center text-[11px] leading-relaxed text-slate-500">
          {content.schoolInfo.address} • {content.schoolInfo.infoEmail}
        </footer>
      </div>

      {/* RIGHT COLUMN: DESKTOP CAMPUS SHOWCASE */}
      <div className="relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-10 xl:p-12">
        <img
          src={loginBackground}
          alt={`${schoolName} campus in Ikeja GRA, Lagos`}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-linear-to-br from-[#1e0054]/92 via-[#3f01ad]/72 to-[#4c0519]/88" />

        <div className="relative z-10 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
            <Sparkles size={14} className="text-amber-300" />
            {content.schoolInfo.admissionsBadge}
          </span>
          <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1 text-[11px] font-medium text-indigo-100 backdrop-blur-md">
            MightyEd Portal
          </span>
        </div>

        <div className="relative z-10 my-auto max-w-lg space-y-4">
          <h2 className="text-3xl font-bold leading-tight text-white xl:text-4xl">
            “{content.schoolInfo.tagline}”
          </h2>
          <p className="text-sm leading-relaxed text-indigo-100/90">
            Unified academic records, continuous assessment tracking, and parent
            communications for {schoolName} in {content.schoolInfo.location}.
          </p>
        </div>
      </div>
    </div>
  );
}