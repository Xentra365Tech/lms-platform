import { useEffect, useId, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  BookOpen,
  BookOpenCheck,
  ChevronDown,
  ClipboardCheck,
  GraduationCap,
  HeartHandshake,
  Layers,
  LayoutDashboard,
  Megaphone,
  MessagesSquare,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
  UserCog,
  Wallet,
} from "lucide-react";
import logo from "../assets/logo.png";
import { HelpIcon } from "./icons.tsx";
import GlassSurface from "./GlassSurface.tsx";
import type { LucideIcon } from "lucide-react";

interface SidebarGroupConfig {
  title: string;
  icon: LucideIcon;
  items: { to: string; label: string }[];
}

const adminGroups: SidebarGroupConfig[] = [
  { title: "Overview", icon: LayoutDashboard, items: [{ to: "/admin", label: "Dashboard" }] },
  {
    title: "Student Records Management",
    icon: GraduationCap,
    items: [
      { to: "/Students", label: "Student Directory & Roster" },
      { to: "/enrollment", label: "Enrollment & Class Promotion" },
    ],
  },
  {
    title: "Staff Management",
    icon: UserCog,
    items: [
      { to: "/admin/staff", label: "Staff Directory & Roles" },
      { to: "/role-access", label: "Role-Based Access Control" },
    ],
  },
  {
    title: "Teacher & Class Allocation",
    icon: Layers,
    items: [
      { to: "/teacher-management", label: "Teacher Management" },
      { to: "/class-allocation", label: "Class & Subject Allocation" },
    ],
  },
  {
    title: "Fee Management & Financials",
    icon: Wallet,
    items: [
      { to: "/fee-management", label: "Fee Management Overview" },
      { to: "/fee-structure", label: "Fee Structure & Billing Setup" },
      { to: "/invoices", label: "Invoice & Defaulters Mgt." },
      { to: "/transactions", label: "Transaction History & Gateway" },
    ],
  },
  {
    title: "Academic & Exam Oversight",
    icon: BookOpenCheck,
    items: [
      { to: "/timetable", label: "Class & Timetable Manager" },
      { to: "/report-cards", label: "Exam & Report Card Generator" },
    ],
  },
  {
    title: "Communication & Administration",
    icon: Megaphone,
    items: [
      { to: "/broadcast", label: "Broadcast & Announcements" },
      { to: "/documents", label: "Document & Certificate Builder" },
    ],
  },
];

const studentGroups: SidebarGroupConfig[] = [
  { title: "Overview", icon: LayoutDashboard, items: [{ to: "/student", label: "Student Dashboard" }] },
  {
    title: "Subject & Class Setup",
    icon: Layers,
    items: [
      { to: "/student/registration", label: "Subject Registration" },
      { to: "/student/timetable", label: "Class Timetable" },
    ],
  },
  {
    title: "Learning & Curriculum",
    icon: BookOpen,
    items: [
      { to: "/student/outline", label: "Subjects Outline" },
      { to: "/student/modules", label: "Modules & Textbooks" },
      { to: "/student/videos", label: "Video Lessons" },
    ],
  },
  {
    title: "Assessments & Records",
    icon: GraduationCap,
    items: [
      { to: "/student/assessments", label: "Self-Tests & Assignments" },
      { to: "/student/grades", label: "Reports & Grades" },
    ],
  },
];

const parentGroups: SidebarGroupConfig[] = [
  {
    title: "OVERVIEW",
    icon: LayoutDashboard,
    items: [{ to: "/parent", label: "Parent Dashboard" }],
  },
  {
    title: "ACADEMIC PERFORMANCE TRACKING",
    icon: GraduationCap,
    items: [
      { to: "/parent/report-cards", label: "Terminal Report Cards" },
      { to: "/parent/homework", label: "Homework & Project Tracker" },
      { to: "/parent/attendance", label: "Attendance & Absence" },
    ],
  },
  {
    title: "FINANCIAL MGT. & FEE PAYMENTS",
    icon: Wallet,
    items: [
      { to: "/parent/tuition-bills", label: "Tuition, Bills & Payment" },
      { to: "/parent/payment-history", label: "Payment History & Receipt" },
    ],
  },
  {
    title: "SCHOOL COMMUNICATION & SCHEDULING",
    icon: MessagesSquare,
    items: [
      { to: "/parent/calendar", label: "School Calendar" },
      { to: "/parent/messages", label: "School Updates & Messages" },
    ],
  },
];

const superAdminGroups: SidebarGroupConfig[] = [
  {
    title: "Platform Overview",
    icon: LayoutDashboard,
    items: [{ to: "/super-admin", label: "Super Admin Dashboard" }],
  },
  {
    title: "Tenant Management",
    icon: ShieldCheck,
    items: [
      { to: "/super-admin/schools", label: "Schools Directory" },
      { to: "/super-admin/onboard", label: "Onboard New School" },
    ],
  },
  {
    title: "Plans, Billing & Quotas",
    icon: Wallet,
    items: [
      { to: "/super-admin/plans", label: "Subscription Tiers" },
      { to: "/super-admin/renewals", label: "School Renewals & Invoices" },
    ],
  },
  {
    title: "Governance & System Controls",
    icon: BookOpenCheck,
    items: [
      { to: "/super-admin/features", label: "Feature Flags" },
      { to: "/super-admin/broadcasts", label: "Platform Broadcasts" },
      { to: "/super-admin/audit", label: "Audit Logs & Cross-Tenant Users" },
    ],
  },
];

const teacherGroups: SidebarGroupConfig[] = [
  {
    title: "Overview",
    icon: LayoutDashboard,
    items: [
      { to: "/teacher", label: "Dashboard & Classroom Daily" },
      { to: "/teacher/attendance", label: "Daily Attendance Tracker" },
    ],
  },
  {
    title: "Academic & Curriculum Planning",
    icon: BookOpen,
    items: [
      { to: "/teacher/curriculum", label: "Curriculum Planner" },
      { to: "/teacher/timetable-allocation", label: "Timetable & Subject Allocation" },
    ],
  },
  {
    title: "Student Assessment & Gradebook",
    icon: ClipboardCheck,
    items: [
      { to: "/teacher/gradebook", label: "Gradebook & CA Entry" },
      { to: "/teacher/psychomotor", label: "Affective & Psychomotor" },
    ],
  },
  {
    title: "Student Engagement & Behavioural",
    icon: HeartHandshake,
    items: [
      { to: "/teacher/roster", label: "Student Behaviour Log" },
      { to: "/teacher/assignments", label: "Assignment & Homework" },
    ],
  },
  {
    title: "Communication & Parent Collab",
    icon: MessagesSquare,
    items: [{ to: "/teacher/messaging", label: "Direct Parent Messaging" }],
  },
];

const groupStorageKeys = {
  admin: "mightyed-admin-nav",
  teacher: "mightyed-teacher-nav",
  student: "mightyed-student-nav",
  parent: "mightyed-parent-nav",
  "super-admin": "mightyed-super-admin-nav",
} as const;

const ROOT_ROUTES = ["/admin", "/student", "/parent", "/teacher", "/super-admin"];

function matchesPath(pathname: string, to: string) {
  const currentPath = pathname.toLowerCase();
  const targetPath = to.toLowerCase();
  return targetPath === "/" || ROOT_ROUTES.includes(targetPath)
    ? currentPath === targetPath
    : currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
  onClose?: () => void;
  variant?: "admin" | "student" | "parent" | "teacher" | "super-admin";
}

export default function Sidebar({
  open,
  onToggle,
  onClose,
  variant = "admin",
}: SidebarProps) {
  const { pathname } = useLocation();
  const navId = useId();
  const groups =
    variant === "student"
      ? studentGroups
      : variant === "parent"
        ? parentGroups
        : variant === "teacher"
          ? teacherGroups
          : variant === "super-admin"
            ? superAdminGroups
            : adminGroups;

  const portalLabel =
    variant === "student"
      ? "Student Portal"
      : variant === "parent"
        ? "Parent Portal"
        : variant === "teacher"
          ? "Teacher Portal"
          : variant === "super-admin"
            ? "Super Admin Control"
            : "Admin Portal";

  const storageKey = groupStorageKeys[variant];
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved) as Record<string, boolean>;
    } catch {
      // ignore storage errors
    }
    return Object.fromEntries(groups.map((g) => [g.title, true]));
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(expanded));
    } catch {
      // ignore storage errors
    }
  }, [expanded, storageKey]);

  const toggleGroup = (title: string) => {
    setExpanded((prev) => ({ ...prev, [title]: !(prev[title] ?? true) }));
  };

  return (
    <aside
      id={navId}
      className={`fixed inset-y-0 left-0 z-40 flex h-screen flex-col overflow-hidden border-r border-white/60 bg-white/40 transition-[width,box-shadow] duration-200 ease-out print:hidden ${
        open ? "w-[268px] shadow-2xl sm:w-[280px]" : "w-20 shadow-none"
      }`}
    >
      {/* GlassSurface Background Layer */}
      <div className="pointer-events-none absolute inset-0 z-0">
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

      {/* Interactive Sidebar Foreground */}
      <div
        className={`relative z-10 flex h-full flex-col ${
          open ? "p-4" : "px-2.5 py-4"
        }`}
      >
        <div
          className={`flex flex-none items-center pb-4 ${
            open ? "gap-2.5 px-1" : "flex-col gap-2 px-0"
          }`}
        >
          <img src={logo} alt="MightyEd" className="size-9 shrink-0 sm:size-10" />
          {open && (
            <div className="min-w-0 leading-tight">
              <strong className="block truncate text-base sm:text-lg">MightyEd</strong>
              <span className="block truncate text-xs text-slate-600">{portalLabel}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onToggle}
            title={open ? "Collapse sidebar" : "Expand sidebar"}
            aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
            className={`icon-btn relative z-50 shrink-0 text-slate-700 hover:bg-white/70 hover:text-[#3f01ad] ${
              open ? "ml-auto" : "mx-auto"
            }`}
          >
            {open ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto pr-0.5">
          {open ? (
            groups.map((g) => {
              const GroupIcon = g.icon;
              const isOpen = expanded[g.title] ?? true;
              return (
                <div key={g.title} className="mt-3 first:mt-0">
                  <button
                    type="button"
                    onClick={() => toggleGroup(g.title)}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-xs font-semibold uppercase tracking-wide text-[#33343a] hover:bg-white/60"
                  >
                    <GroupIcon size={14} className="shrink-0 text-slate-600" />
                    <span className="flex-1 truncate">{g.title}</span>
                    <ChevronDown
                      size={14}
                      className={`shrink-0 text-slate-500 transition-transform ${
                        isOpen ? "" : "-rotate-90"
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="mt-0.5 space-y-0.5">
                      {g.items.map(({ to, label }) => {
                        const active = matchesPath(pathname, to);
                        return (
                          <NavLink
                            key={to}
                            to={to}
                            end={ROOT_ROUTES.includes(to)}
                            onClick={onClose}
                            className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] transition-colors hover:bg-white/60 ${
                              active
                                ? "bg-indigo-100/80 font-semibold text-[#3f01ad]"
                                : "text-[#3d3e45]"
                            }`}
                          >
                            <span
                              className={`size-1.5 shrink-0 rounded-full ${
                                active ? "bg-[#3f01ad]" : "bg-slate-400"
                              }`}
                            />
                            <span className="truncate">{label}</span>
                          </NavLink>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="flex flex-col items-center gap-2 pt-1">
              {groups.map((g) => {
                const GroupIcon = g.icon;
                const primaryItem = g.items[0];
                const active = g.items.some((item) => matchesPath(pathname, item.to));
                return (
                  <NavLink
                    key={g.title}
                    to={primaryItem.to}
                    end={ROOT_ROUTES.includes(primaryItem.to)}
                    title={`${g.title} — ${primaryItem.label}`}
                    className={`grid size-11 place-items-center rounded-xl transition-colors ${
                      active
                        ? "bg-indigo-100/85 text-[#3f01ad]"
                        : "text-slate-700 hover:bg-white/65 hover:text-slate-900"
                    }`}
                  >
                    <GroupIcon size={20} />
                  </NavLink>
                );
              })}
            </div>
          )}
        </nav>

        {open ? (
          <div className="-mx-4 -mb-4 mt-auto flex-none border-t border-white/60 bg-indigo-50/60 p-4 backdrop-blur-sm">
            <NavLink
              to="/help"
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] hover:bg-white/60 ${
                  isActive ? "bg-white/75 font-semibold text-[#3f01ad]" : "text-[#3d3e45]"
                }`
              }
            >
              <span className="grid w-5 flex-none place-items-center">
                <HelpIcon size={18} />
              </span>
              Help &amp; Support Center
            </NavLink>
            <div className="mt-2 flex justify-between rounded-lg bg-white/80 p-3 text-xs">
              System Core <b className="text-indigo-700">MightyEd v3.4</b>
            </div>
          </div>
        ) : (
          <div className="mt-auto flex flex-none justify-center pt-2">
            <NavLink
              to="/help"
              title="Help & Support Center"
              className={({ isActive }) =>
                `grid size-11 place-items-center rounded-xl ${
                  isActive ? "bg-indigo-100/85 text-[#3f01ad]" : "text-slate-700 hover:bg-white/65"
                }`
              }
            >
              <HelpIcon size={18} />
            </NavLink>
          </div>
        )}
      </div>
    </aside>
  );
}