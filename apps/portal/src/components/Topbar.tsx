import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Search, Calendar, ChevronDown, Bell, Menu } from "lucide-react";
import profile from "../assets/profile.png";
import { useToast } from "../context/AppContext.tsx";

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
const parentNotes = [
  "End-of-term progress meeting: contact the form tutor to book a time",
  "Term fee statement is available in Tuition, Bills & Payment",
  "New homework feedback is available in the Homework & Project Tracker",
];

interface TopbarProps {
  sidebarOpen?: boolean;
  onOpen?: () => void;
}

export default function Topbar({ sidebarOpen = true, onOpen }: TopbarProps) {
  const nav = useNavigate();
  const location = useLocation();
  const isParent =
    location.pathname === "/parent" || location.pathname.startsWith("/parent/");
  const toast = useToast();
  const headerRef = useRef<HTMLElement>(null);
  const [q, setQ] = useState("");
  const [session, setSession] = useState(sessions[0]);
  const [open, setOpen] = useState<string | null>(null);
  const [notes, setNotes] = useState(initialNotes);
  const toggle = (k: string) => setOpen(open === k ? null : k);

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
      : isParent
        ? "Mrs. Jenny Wilson"
      : isStudent
        ? "Samuel Adebayo"
        : "Jenny Wilson";
  const userRole = isSuperAdmin
    ? "SUPER_ADMIN • Platform Owner"
    : isTeacher
      ? "Mathematics & Physics"
      : isParent
        ? "Parent Portal | Guardian"
      : isStudent
        ? "SSS 2A • Student Portal"
        : "Chief Bursar & Administrator";

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 flex items-center gap-3 bg-white px-4 py-3.5 sm:gap-4 sm:px-6 print:hidden"
    >
      {!sidebarOpen && onOpen && (
        <button
          className="icon-btn shrink-0"
          aria-label="Open sidebar"
          onClick={onOpen}
        >
          <Menu size={21} />
        </button>
      )}
      <form
        className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border-[1.5px] border-slate-500 px-3.5 py-2.5 text-slate-500 sm:max-w-sm"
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
                    : isParent
                      ? `/parent?q=${encodeURIComponent(q.trim())}`
                      : `/students?q=${encodeURIComponent(q.trim())}`
            );
            setQ("");
          }
        }}
      >
        <Search size={16} />
        <input
          className="min-w-0 flex-1 bg-transparent text-ink outline-none"
          placeholder="Search"
          aria-label="Search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </form>

      <div className="relative mx-auto hidden md:block">
        <button
          type="button"
          className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5"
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

      <div className="ml-auto flex items-center gap-4">
        <div className="relative">
          <button
            type="button"
            className="relative grid size-11 place-items-center rounded-full bg-indigo-50"
            aria-label="Notifications"
            onClick={() => toggle("bell")}
          >
            <Bell size={20} />
            {notes.length > 0 && (
              <i className="absolute -right-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-slate-700 text-[10px] not-italic text-white">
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
            className="flex items-center gap-2.5 text-left"
            onClick={() => toggle("user")}
          >
            <img
              src={profile}
              alt={userName}
              className="size-10 rounded-full object-cover"
            />
            {isParent && (
              <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-semibold text-brand sm:hidden">
                Parent
              </span>
            )}
            <div className="hidden leading-tight sm:block">
              <strong className="block">{userName}</strong>
              <span className="text-xs text-slate-500">{userRole}</span>
            </div>
          </button>
          {open === "user" && (
            <div className="pop">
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
                  nav("/teacher");
                }}
              >
                Open teacher portal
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
                  nav("/parent");
                }}
              >
                Open parent portal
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
    </header>
  );
}