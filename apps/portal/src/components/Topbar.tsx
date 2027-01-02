import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, Calendar, ChevronDown, Bell, Building2, LogOut, Settings } from "lucide-react";
import profile from "../assets/profile.png";
import { useToast } from "../context/AppContext.tsx";
import { useAuth } from "../context/AuthContext.tsx";
import { lmsApi } from "../lib/lms.ts";

export default function Topbar() {
  const nav = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const auth = useAuth() as ReturnType<typeof useAuth> & {
    user?: { name?: string; full_name?: string; email?: string; role?: string };
  };
  const headerRef = useRef<HTMLElement>(null);
  const [q, setQ] = useState("");
  const [sessions, setSessions] = useState<string[]>([]);
  const [session, setSession] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const [notes, setNotes] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    void lmsApi
      .getSessions()
      .then((res) => {
        if (!active) return;
        const labels = (res.sessions ?? [])
          .map((s) => {
            const row = s as Record<string, unknown>;
            const name = String(row.name ?? "").trim();
            const term = String(row.current_term ?? row.active_term ?? row.term ?? "").trim();
            return term ? `${name} · ${term}` : name;
          })
          .filter(Boolean);
        setSessions(labels);
        setSession((prev) => prev || labels[0] || "");
      })
      .catch(() => {
        // Keep empty until sessions load
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const closeOnOutsidePointer = (e: PointerEvent) => {
      if (!(e.target instanceof Node) || !headerRef.current?.contains(e.target)) {
        setOpen(null);
      }
    };
    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, []);

  if (location.pathname === "/" || location.pathname === "/landing") {
    return null;
  }

  const isSuperAdmin =
    location.pathname === "/super-admin" || location.pathname.startsWith("/super-admin/");
  const isTeacher =
    location.pathname === "/teacher" || location.pathname.startsWith("/teacher/");
  const isStudent =
    location.pathname === "/student" || location.pathname.startsWith("/student/");
  const isAdmin = !isSuperAdmin && !isTeacher && !isStudent;

  const toggle = (k: string) => setOpen(open === k ? null : k);

  const authUser = auth.user;
  const userName =
    authUser?.full_name ||
    authUser?.name ||
    authUser?.email ||
    (isSuperAdmin ? "Super Admin" : isTeacher ? "Teacher" : isStudent ? "Student" : "Administrator");
  const userRole =
    authUser?.role ||
    (isSuperAdmin
      ? "SUPER_ADMIN"
      : isTeacher
        ? "Teacher"
        : isStudent
          ? "Student"
          : "School Admin");

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl supports-backdrop-filter:bg-white/80 print:hidden"
    >
      <div className="flex items-center gap-3 px-4 py-2.5 sm:gap-4 sm:px-6">
        <form
          className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-slate-600 focus-within:border-slate-300 focus-within:bg-white sm:max-w-sm"
          onSubmit={(e) => {
            e.preventDefault();
            const query = q.trim();
            if (!query) return;
            const target = isSuperAdmin
              ? `/super-admin/schools?q=${encodeURIComponent(query)}`
              : isTeacher
                ? `/teacher/gradebook?q=${encodeURIComponent(query)}`
                : isStudent
                  ? `/student?q=${encodeURIComponent(query)}`
                  : `/students?q=${encodeURIComponent(query)}`;
            nav(target);
            setQ("");
          }}
        >
          <Search size={16} className="shrink-0 text-slate-400" />
          <input
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-slate-400"
            placeholder="Search records..."
            aria-label="Search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </form>

        {!isSuperAdmin && (
          <div className="relative mx-auto hidden md:block">
            <button
              type="button"
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
              onClick={() => toggle("session")}
            >
              <Calendar size={15} className="text-slate-500" />
              <span>{session || "No active session"}</span>
              <ChevronDown size={15} className="text-slate-400" />
            </button>
            {open === "session" && (
              <div className="pop left-0 right-auto min-w-48">
                {sessions.length ? (
                  sessions.map((s) => (
                    <button
                      type="button"
                      key={s}
                      className={`pop-item ${
                        s === session ? "bg-brand-light font-semibold text-brand" : ""
                      }`}
                      onClick={() => {
                        setSession(s);
                        setOpen(null);
                        toast(`Active session: ${s}`);
                      }}
                    >
                      {s}
                    </button>
                  ))
                ) : (
                  <Link
                    to="/admin/academic-setup"
                    className="pop-item text-brand"
                    onClick={() => setOpen(null)}
                  >
                    Configure session
                  </Link>
                )}
              </div>
            )}
          </div>
        )}

        <Link
          to="/"
          aria-label="Return to the school website"
          title="Return to the school website"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <Building2 size={15} className="text-slate-500" />
          <span className="xl:hidden">Website</span>
          <span className="hidden xl:inline">School Website</span>
        </Link>

        <div className="ml-auto flex items-center gap-2.5 sm:gap-3">
          <div className="relative">
            <button
              type="button"
              className="relative grid size-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
              aria-label="Notifications"
              onClick={() => toggle("bell")}
            >
              <Bell size={18} />
              {notes.length > 0 && (
                <i className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-slate-900 text-[10px] font-semibold not-italic text-white">
                  {notes.length}
                </i>
              )}
            </button>
            {open === "bell" && (
              <div className="pop w-64">
                {notes.length ? (
                  notes.map((n) => (
                    <p key={n} className="border-b border-slate-100 px-3 py-2 text-xs text-slate-700">
                      {n}
                    </p>
                  ))
                ) : (
                  <p className="px-3 py-2.5 text-xs text-slate-500">No unread alerts.</p>
                )}
                {notes.length > 0 && (
                  <button
                    type="button"
                    className="pop-item text-xs font-semibold text-brand"
                    onClick={() => {
                      setNotes([]);
                      setOpen(null);
                    }}
                  >
                    Mark all as read
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              className="flex items-center gap-2.5 rounded-xl border border-transparent py-1 pl-1 pr-2 text-left transition hover:border-slate-200 hover:bg-slate-50"
              onClick={() => toggle("user")}
            >
              <img
                src={profile}
                alt={userName}
                className="size-9 rounded-full object-cover ring-1 ring-slate-200"
              />
              <div className="hidden leading-tight sm:block">
                <strong className="block text-xs font-semibold text-slate-900">{userName}</strong>
                <span className="text-[11px] text-slate-500">{userRole}</span>
              </div>
              <ChevronDown size={14} className="hidden text-slate-400 sm:block" />
            </button>
            {open === "user" && (
              <div className="pop w-56">
                <div className="border-b border-slate-100 px-3 py-2">
                  <p className="truncate text-xs font-semibold text-slate-900">{userName}</p>
                  {authUser?.email && (
                    <p className="truncate text-[11px] text-slate-500">{authUser.email}</p>
                  )}
                </div>
                {isAdmin && (
                  <button
                    type="button"
                    className="pop-item flex items-center gap-2"
                    onClick={() => {
                      setOpen(null);
                      nav("/admin/academic-setup");
                    }}
                  >
                    <Settings size={14} className="text-slate-500" />
                    <span>Academic setup</span>
                  </button>
                )}
                <Link
                  to="/"
                  className="pop-item flex items-center gap-2"
                  onClick={() => setOpen(null)}
                >
                  <Building2 size={14} className="text-slate-500" />
                  <span>School website</span>
                </Link>
                <button
                  type="button"
                  className="pop-item flex items-center gap-2 text-rose-600 hover:bg-rose-50"
                  onClick={async () => {
                    setOpen(null);
                    try {
                      await auth.signOut?.();
                    } finally {
                      nav("/login", { replace: true });
                    }
                  }}
                >
                  <LogOut size={14} />
                  <span>Sign out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}