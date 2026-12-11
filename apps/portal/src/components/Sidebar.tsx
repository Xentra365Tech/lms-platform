import { useEffect, useId, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  BookOpen, BookOpenCheck, ChevronDown, ClipboardCheck, GraduationCap, HeartHandshake,
  Layers, LayoutDashboard, Megaphone, MessagesSquare, UserCog, Wallet, X,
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
  { title: "Student Records Management", icon: GraduationCap, items: [
    { to: "/Students", label: "Student Directory & Roster" },
    { to: "/enrollment", label: "Enrollment & Class Promotion" },
  ]},
  { title: "Staff Management", icon: UserCog, items: [
    { to: "/staff", label: "Staff Directory & Roles" },
    { to: "/role-access", label: "Role-Based Access Control" },
  ]},
  { title: "Teacher & Class Allocation", icon: Layers, items: [
    { to: "/teacher-management", label: "Teacher Management" },
    { to: "/class-allocation", label: "Class & Subject Allocation" },
  ]},
  { title: "Fee Management & Financials", icon: Wallet, items: [
    { to: "/fee-management", label: "Fee Management Overview" },
    { to: "/fee-structure", label: "Fee Structure & Billing Setup" },
    { to: "/invoices", label: "Invoice & Defaulters Mgt." },
    { to: "/transactions", label: "Transaction History & Gateway" },
  ]},
  { title: "Academic & Exam Oversight", icon: BookOpenCheck, items: [
    { to: "/timetable", label: "Class & Timetable Manager" },
    { to: "/report-cards", label: "Exam & Report Card Generator" },
  ]},
  { title: "Communication & Administration", icon: Megaphone, items: [
    { to: "/broadcast", label: "Broadcast & Announcements" },
    { to: "/documents", label: "Document & Certificate Builder" },
  ]},
];

const studentGroups: SidebarGroupConfig[] = [
  { title: "Overview", icon: LayoutDashboard, items: [{ to: "/student", label: "Student Dashboard" }] },
  { title: "Subject & Class Setup", icon: Layers, items: [
    { to: "/student/registration", label: "Subject Registration" },
    { to: "/student/timetable", label: "Class Timetable" },
  ]},
  { title: "Learning & Curriculum", icon: BookOpen, items: [
    { to: "/student/outline", label: "Subjects Outline" },
    { to: "/student/modules", label: "Modules & Textbooks" },
    { to: "/student/videos", label: "Video Lessons" },
  ]},
  { title: "Assessments & Records", icon: GraduationCap, items: [
    { to: "/student/assessments", label: "Self-Tests & Assignments" },
    { to: "/student/grades", label: "Reports & Grades" },
  ]},
];

const superAdminGroups = [
  { title: "Platform Overview", items: [
    { to: "/super-admin", label: "Super Admin Dashboard", icon: DashboardIcon },
  ]},
  { title: "Tenant Management", items: [
    { to: "/super-admin/schools", label: "Schools Directory", icon: PeopleIcon },
    { to: "/super-admin/onboard", label: "Onboard New School", icon: EnrollmentIcon },
  ]},
  { title: "Plans, Billing & Quotas", items: [
    { to: "/super-admin/plans", label: "Subscription Tiers", icon: FeeStructureIcon },
    { to: "/super-admin/renewals", label: "School Renewals & Invoices", icon: InvoiceIcon },
  ]},
  { title: "Governance & System Controls", items: [
    { to: "/super-admin/features", label: "Feature Flags", icon: ClassManagerIcon },
    { to: "/super-admin/broadcasts", label: "Platform Broadcasts", icon: BroadcastIcon },
    { to: "/super-admin/audit", label: "Audit Logs & Cross-Tenant Users", icon: RoleBasedIcon },
  ]},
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
    items: [
      { to: "/teacher/messaging", label: "Direct Parent Messaging" },
    ],
  },
];

const groupStorageKeys = {
  admin: "mightyed-admin-nav",
  teacher: "mightyed-teacher-nav",
  student: "mightyed-student-nav",
} as const;

function matchesPath(pathname: string, to: string) {
  const currentPath = pathname.toLowerCase();
  const targetPath = to.toLowerCase();
  return targetPath === "/" || ["/admin", "/student", "/teacher"].includes(targetPath)
    ? currentPath === targetPath
    : currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  variant?: "admin" | "student";
}

export default function Sidebar({ open, onClose, variant = "admin" }: SidebarProps) {
  const groups = variant === "student" ? studentGroups : adminGroups;
  const portalLabel = variant === "student" ? "Student Portal" : "Admin Portal";

  return (
    <aside className={`fixed inset-y-0 left-0 z-40 flex h-screen w-[min(85vw,280px)] flex-col overflow-hidden bg-white p-4 shadow-xl transition-[width,transform,padding] duration-200 lg:shadow-none print:hidden ${
      open ? "translate-x-0" : "-translate-x-full lg:translate-x-0 lg:w-0 lg:overflow-hidden lg:p-0"
    }`} aria-hidden={!open} inert={!open}>
      <div className="flex flex-none items-center gap-2.5 px-1 pb-4">
        <img src={logo} alt="Xentra" className="size-10" />
        <div className="leading-tight"><strong className="block text-lg">MightyEd</strong><span className="text-xs text-slate-500">{portalLabel}</span></div>
        <button className="icon-btn ml-auto" aria-label="Close sidebar" onClick={onClose}><X size={20} /></button>
      </div>
      <nav>
        {groups.map((g) => (
          <div key={g.title}>
            <p className="mx-3 mb-1.5 mt-4 text-xs font-semibold uppercase tracking-wide text-[#45464d]">{g.title}</p>
            {g.items.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === "/admin" || to === "/student"} className={link} onClick={onClose}>
                <span className="grid w-5 flex-none place-items-center"><Icon size={18} /></span> {label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="-mx-4 -mb-4 mt-auto flex-none bg-indigo-50 p-4">
        <NavLink to="/help" className={({ isActive }) =>
          `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] hover:bg-slate-50 ${
            isActive ? "bg-indigo-50 font-semibold text-[#3f01ad]" : "text-[#45464d]"
          }`
        }><span className="grid w-5 flex-none place-items-center"><HelpIcon size={18} /></span> Help &amp; Support Center</NavLink>
        <div className="mt-2 flex justify-between rounded-lg bg-white p-3 text-xs">System Core <b className="text-indigo-700">MightyEd v3.4</b></div>
      </div>
    </aside>
  );
}