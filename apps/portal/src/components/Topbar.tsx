import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, Calendar, ChevronDown, Bell, Menu, Building2 } from "lucide-react";
import profile from "../assets/profile.png";
import { useToast } from "../context/AppContext.tsx";
import GlassSurface from "./GlassSurface.tsx";

const sessions = [
  "2026/2027 Academic Session - Term 3",
  "2026/2027 Academic Session - Term 2",
  "2026/2027 Academic Session - Term 1",
  "2025/2026 Academic Session - Term 3",
];
const initialNotes = [
  "Mock WAEC/NECO registration closes in 8 days",
  "12 fee adjustments await bursar sign-off",
  "SMS batch to parents was delivered",
];

interface TopbarProps {
  sidebarOpen?: boolean;
  onOpen?: () => void;
}

export default function Topbar({ sidebarOpen = true, onOpen }: TopbarProps) {
  const nav = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const headerRef = useRef<HTMLElement>(null);
  const [q, setQ] = useState("");
  const [session, setSession] = useState(sessions[0]);
  const [open, setOpen] = useState<string | null>(null);
  const [notes, setNotes] = useState(initialNotes);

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

  const userName = isSuperAdmin
    ? "Darkieson"
    : isTeacher
      ? "Mrs. Chioma Okafor"
      : isStudent
        ? "Samuel Adebayo"
        : "Jenny Wilson";
  const userRole = isSuperAdmin
    ? "SUPER_ADMIN • Platform Owner"
    : isTeacher
      ? "Mathematics & Physics"
      : isStudent
        ? "SSS 2A • Student Portal"
        : "Chief Bursar & Administrator";

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 border-b border-white/60 bg-white/40 print:hidden"
    >
      {/* GlassSurface Background Layer */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <GlassSurface
          width="100%"
          height="100%"
          borderRadius={0}
          brightness={92}
          opacity={0.82}
          blur={14}
          backgroundOpacity={0.35}
          saturation={1.4}
          className="h-full w-full"
        />
      </div>

      {/* Interactive Topbar Content (above GlassSurface so popovers never clip) */}
      <div className="relative z-10 flex items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6">
        {!sidebarOpen && onOpen && (
          <button
            type="button"
            className="icon-btn shrink-0 bg-white/60 hover:bg-white/90"
            aria-label="Open sidebar"
            onClick={onOpen}
          >
            <Menu size={20} />
          </button>
        )}

        <form
          className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-300/80 bg-white/70 px-3.5 py-2 text-slate-600 backdrop-blur-sm sm:max-w-sm"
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
            className="flex items-center gap-2.5 rounded-xl border border-white/80 bg-white/70 px-4 py-2 text-sm backdrop-blur-sm hover:bg-white/90"
            onClick={() => toggle("session")}
          >
            <Calendar size={16} /> {session} <ChevronDown size={16} />
          </button>
          {open === "session" && (
            <div className="pop left-0 right-auto">
              {sessions.map((s) => (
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
              ))}
            </div>
          )}
        </div>

        <Link
          to="/"
          aria-label="Return to the school website"
          title="Return to the school website"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/80 bg-white/70 px-2.5 py-2 text-xs font-semibold text-slate-700 backdrop-blur-sm transition hover:bg-white/90 sm:px-3"
        >
          <Building2 size={15} />
          <span className="text-[10px] xl:hidden">Website</span>
          <span className="hidden xl:inline">School Website</span>
        </Link>

        <div className="ml-auto flex items-center gap-3 sm:gap-4">
          <div className="relative">
            <button
              type="button"
              className="relative grid size-10 place-items-center rounded-full border border-white/80 bg-white/70 backdrop-blur-sm hover:bg-white/90 sm:size-11"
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
              className="flex items-center gap-2.5 rounded-full p-0.5 text-left transition-colors hover:bg-white/50 sm:rounded-xl sm:pr-2"
              onClick={() => toggle("user")}
            >
              <img
                src={profile}
                alt={userName}
                className="size-9 rounded-full object-cover ring-2 ring-white/80 sm:size-10"
              />
              <div className="hidden leading-tight sm:block">
                <strong className="block text-sm">{userName}</strong>
                <span className="text-xs text-slate-600">{userRole}</span>
              </div>
            </button>
            {open === "user" && (
              <div className="pop">
                <Link
                  to="/"
                  className="pop-item"
                  onClick={() => setOpen(null)}
                >
                  Return to School Website
                </Link>
                <button
                  type="button"
                  className="pop-item"
                  onClick={() => {
                    setOpen(null);
                    nav("/dev-portals");
                  }}
                >
                  Dev Portals Switcher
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
                  onClick={() => {
                    setOpen(null);
                    toast("Signed out (demo only, no backend yet)");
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