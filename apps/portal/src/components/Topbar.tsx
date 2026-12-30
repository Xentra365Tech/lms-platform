import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, Calendar, ChevronDown, Bell, Menu, Building2 } from "lucide-react";
import profile from "../assets/profile.png";
import { useToast } from "../context/AppContext.tsx";
import { useAuth } from "../context/AuthContext.tsx";
import { lmsApi } from "../lib/lms.ts";

interface TopbarProps {
  sidebarOpen?: boolean;
  onOpen?: () => void;
}

export default function Topbar({ sidebarOpen = true, onOpen }: TopbarProps) {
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
            const name = String(s.name ?? "").trim();
            const term = String(s.active_term ?? s.term ?? "").trim();
            return term ? `${name} - ${term}` : name;
          })
          .filter(Boolean);
        setSessions(labels);
        setSession((prev) => prev || labels[0] || "");
      })
      .catch(() => {
        // leave empty until backend returns sessions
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
        ? "Teacher Portal"
        : isStudent
          ? "Student Portal"
          : "Admin Portal");

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70 print:hidden"
    >
      <div className="flex items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6">
        {!sidebarOpen && onOpen && (
          <button
            type="button"
            className="icon-btn shrink-0 border border-slate-200/80 bg-white/80 hover:bg-white"
            aria-label="Open sidebar"
            onClick={onOpen}
          >
            <Menu size={20} />
          </button>
        )}

        <form
          className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-200/90 bg-white/85 px-3.5 py-2 text-slate-600 sm:max-w-sm"
          onSubmit={(e) => {
            e.preventDefault();
            if (q.trim()) {
              nav(
                isSuperAdmin
                  ? `/super-admin/schools?q=${encodeURIComponent(q.trim())}`
                  : isTeacher
                    ? `/teacher/gradebook?q=${encodeURIComponent(q.trim())}`
                    : isStudent
                      ? `/student?q=${encodeURIComponent(q.trim())}`
                      : `/students?q=${encodeURIComponent(q.trim())}`
              );
              setQ("");
            }
          }}
        >
          <Search size={16} />
          <input
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-slate-500"
            placeholder="Search"
            aria-label="Search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </form>

        <div className="relative mx-auto hidden md:block">
          <button
            type="button"
            className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white/85 px-4 py-2 text-sm hover:bg-white"
            onClick={() => toggle("session")}
          >
            <Calendar size={16} />
            <span>{session || "No active session"}</span>
            <ChevronDown size={16} />
          </button>
          {open === "session" && (
            <div className="pop left-0 right-auto">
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
                      toast(`Switched to ${s}`);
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
                  Create academic session
                </Link>
              )}
            </div>
          )}
        </div>

        <Link
          to="/"
          aria-label="Return to the school website"
          title="Return to the school website"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/85 px-2.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-white sm:px-3"
        >
          <Building2 size={15} />
          <span className="text-[10px] xl:hidden">Website</span>
          <span className="hidden xl:inline">School Website</span>
        </Link>

        <div className="ml-auto flex items-center gap-3 sm:gap-4">
          <div className="relative">
            <button
              type="button"
              className="relative grid size-10 place-items-center rounded-full border border-slate-200/90 bg-white/85 hover:bg-white sm:size-11"
              aria-label="Notifications"
              onClick={() => toggle("bell")}
            >
              <Bell size={19} />
              {notes.length > 0 && (
                <i className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-slate-800 text-[10px] not-italic text-white">
                  {notes.length}
                </i>
              )}
            </button>
            {open === "bell" && (
              <div className="pop">
                {notes.length ? (
                  notes.map((n) => (
                    <p key={n} className="px-3 py-2">
                      {n}
                    </p>
                  ))
                ) : (
                  <p className="px-3 py-2 text-slate-500">You&apos;re all caught up.</p>
                )}
                {notes.length > 0 && (
                  <button
                    type="button"
                    className="pop-item font-semibold text-brand"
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
              className="flex items-center gap-2.5 rounded-full p-0.5 text-left transition-colors hover:bg-slate-900/5 sm:rounded-xl sm:pr-2"
              onClick={() => toggle("user")}
            >
              <img
                src={profile}
                alt={userName}
                className="size-9 rounded-full object-cover ring-2 ring-white sm:size-10"
              />
              <div className="hidden leading-tight sm:block">
                <strong className="block text-sm">{userName}</strong>
                <span className="text-xs text-slate-600">{userRole}</span>
              </div>
            </button>
            {open === "user" && (
              <div className="pop">
                <Link to="/" className="pop-item" onClick={() => setOpen(null)}>
                  Return to School Website
                </Link>
                <button
                  type="button"
                  className="pop-item"
                  onClick={() => {
                    setOpen(null);
                    nav("/admin/academic-setup");
                  }}
                >
                  Academic setup
                </button>
                <button
                  type="button"
                  className="pop-item"
                  onClick={() => {
                    setOpen(null);
                    nav("/super-admin");
                  }}
                >
                  Open super admin portal
                </button>
                <button
                  type="button"
                  className="pop-item"
                  onClick={() => {
                    setOpen(null);
                    nav("/admin");
                  }}
                >
                  Open admin portal
                </button>
                <button
                  type="button"
                  className="pop-item"
                  onClick={() => {
                    setOpen(null);
                    nav("/student");
                  }}
                >
                  Open student portal
                </button>
                <button
                  type="button"
                  className="pop-item"
                  onClick={async () => {
                    setOpen(null);
                    try {
                      await auth.signOut?.();
                    } finally {
                      nav("/login", { replace: true });
                    }
                  }}
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}