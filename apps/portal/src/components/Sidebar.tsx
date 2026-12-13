import { useEffect, useId, useRef, useState } from "react";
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
      { to: "/staff", label: "Staff Directory & Roles" },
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
    items: [
      { to: "/parent", label: "Parent Dashboard" },
    ],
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

function matchesPath(pathname: string, to: string) {
  const currentPath = pathname.toLowerCase();
  const targetPath = to.toLowerCase();
  return targetPath === "/" || ["/admin", "/parent", "/student", "/teacher", "/super-admin"].includes(targetPath)
    ? currentPath === targetPath
    : currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

interface SidebarProps {
  open: boolean;
  onToggle: () => void;
  onExpand: () => void;
  collapsed: boolean;
  isMobile: boolean;
  variant?: "admin" | "student" | "parent" | "teacher" | "super-admin";
}

export default function Sidebar({ open, onClose, variant = "admin" }: SidebarProps) {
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
      if (saved) {
        const savedGroups = JSON.parse(saved) as Record<string, boolean>;
        if (variant === "parent") {
          return Object.fromEntries(
            groups.map((group) => [group.title, Boolean(savedGroups[group.title])])
          );
        }
        const firstOpenGroup = groups.find((group) => savedGroups[group.title]);
        return Object.fromEntries(
          groups.map((group) => [group.title, group.title === firstOpenGroup?.title])
        );
      }
    } catch {
      // ignore storage errors
    }
    return Object.fromEntries(groups.map((group, index) => [group.title, index === 0]));
  });
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(expanded));
    } catch {
      // ignore storage errors
    }
  }, [expanded, storageKey]);

  useEffect(() => () => {
    if (hoverCloseTimer.current !== null) clearTimeout(hoverCloseTimer.current);
  }, []);

  const setGroupOpen = (title: string, isOpen: boolean) => {
    if (variant === "parent") {
      setExpanded((previous) => ({ ...previous, [title]: isOpen }));
      return;
    }
    setExpanded(Object.fromEntries(groups.map((group) => [group.title, isOpen && group.title === title])));
  };
  const toggleGroup = (title: string) => {
    if (variant === "parent") {
      setExpanded((previous) => ({ ...previous, [title]: !(previous[title] ?? false) }));
      return;
    }
    setExpanded((previous) => {
      const shouldOpen = !(previous[title] ?? false);
      return Object.fromEntries(
        groups.map((group) => [group.title, shouldOpen && group.title === title])
      );
    });
  };
  const handleMouseEnter = () => {
    if (hoverCloseTimer.current !== null) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
    if (!isMobile && collapsed) onExpand();
  };
  const handleMouseLeave = () => {
    if (isMobile || !open) return;
    hoverCloseTimer.current = setTimeout(() => {
      hoverCloseTimer.current = null;
      onClose();
    }, 140);
  };

  return (
    <aside
      id={navId}
      className={`fixed inset-y-0 left-0 z-40 flex h-screen w-[min(85vw,280px)] flex-col overflow-hidden bg-white p-4 shadow-xl transition-[width,transform,padding] duration-200 lg:shadow-none print:hidden ${
        open ? "translate-x-0" : "-translate-x-full lg:translate-x-0 lg:w-0 lg:overflow-hidden lg:p-0"
      }`}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="flex flex-none items-center gap-2.5 px-1 pb-4">
        <img src={logo} alt="Xentra" className="size-10" />
        <div className="leading-tight">
          <strong className="block text-lg">MightyEd</strong>
          <span className="text-xs text-slate-500">{portalLabel}</span>
        </div>
        <button className="icon-btn ml-auto" aria-label="Close sidebar" onClick={onClose}>
          <X size={20} />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto pr-1">
        {groups.map((g) => {
          const GroupIcon = g.icon;
          const isOpen = expanded[g.title] ?? true;
          return (
            <div key={g.title} className="mt-3 first:mt-0">
              <button
                type="button"
                onClick={() => toggleGroup(g.title)}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-xs font-semibold uppercase tracking-wide text-[#45464d] hover:bg-slate-50"
              >
                <GroupIcon size={14} className="text-slate-500" />
                <span className="flex-1">{g.title}</span>
                <ChevronDown
                  size={14}
                  className={`text-slate-400 transition-transform ${isOpen ? "" : "-rotate-90"}`}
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
                        end={["/admin", "/student", "/teacher", "/super-admin"].includes(to)}
                        onClick={onClose}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] hover:bg-slate-50 ${
                          active ? "bg-indigo-50 font-semibold text-[#3f01ad]" : "text-[#45464d]"
                        }`}
                      >
                        <span className={`size-1.5 rounded-full ${active ? "bg-[#3f01ad]" : "bg-slate-300"}`} />
                        {label}
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="-mx-4 -mb-4 mt-auto flex-none bg-indigo-50 p-4">
        <NavLink
          to="/help"
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] hover:bg-slate-50 ${
              isActive ? "bg-indigo-50 font-semibold text-[#3f01ad]" : "text-[#45464d]"
            }`
          }
        >
          <span className="grid w-5 flex-none place-items-center">
            <HelpIcon size={18} />
          </span>
          Help &amp; Support Center
        </NavLink>
        <div className="mt-2 flex justify-between rounded-lg bg-white p-3 text-xs">
          System Core <b className="text-indigo-700">MightyEd v3.4</b>
        </div>
      </div>
    </aside>
  );
}