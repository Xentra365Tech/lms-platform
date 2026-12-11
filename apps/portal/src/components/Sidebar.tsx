import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import logo from "../assets/logo.png";
import {
  DashboardIcon, PeopleIcon, EnrollmentIcon, RoleBasedIcon, FeeStructureIcon, InvoiceIcon,
  ClassManagerIcon, BroadcastIcon, CertificateIcon, HelpIcon,
} from "./icons.tsx";

const adminGroups = [
  { title: "Overview", items: [{ to: "/admin", label: "Dashboard", icon: DashboardIcon }] },
  { title: "Student Records Management", items: [
    { to: "/Students", label: "Student Directory & Roster", icon: PeopleIcon },
    { to: "/enrollment", label: "Enrollment & Class Promotion", icon: EnrollmentIcon },
  ]},
  { title: "Staff Management", items: [
    { to: "/staff", label: "Staff Directory & Roles", icon: PeopleIcon },
    { to: "/role-access", label: "Role-Based Access Control", icon: RoleBasedIcon },
  ]},
  { title: "Fee Management & Financials", items: [
    { to: "/fee-management", label: "Fee Management Overview", icon: DashboardIcon },
    { to: "/fee-structure", label: "Fee Structure & Billing Setup", icon: FeeStructureIcon },
    { to: "/invoices", label: "Invoice & Defaulters Mgt.", icon: InvoiceIcon },
    { to: "/transactions", label: "Transaction History & Gateway", icon: RoleBasedIcon },
  ]},
  { title: "Academic & Exam Oversight", items: [
    { to: "/timetable", label: "Class & Timetable Manager", icon: ClassManagerIcon },
    { to: "/report-cards", label: "Exam & Report Card Generator", icon: EnrollmentIcon },
  ]},
  { title: "Communication & Administration", items: [
    { to: "/broadcast", label: "Broadcast & Announcements", icon: BroadcastIcon },
    { to: "/documents", label: "Document & Certificate Builder", icon: CertificateIcon },
  ]},
];

const studentGroups = [
  { title: "Overview", items: [{ to: "/student", label: "Student Dashboard", icon: DashboardIcon }] },
  { title: "Subject & Class Setup", items: [
    { to: "/student/registration", label: "Subject Registration", icon: EnrollmentIcon },
    { to: "/student/timetable", label: "Class Timetable", icon: ClassManagerIcon },
  ]},
  { title: "Learning & Curriculum", items: [
    { to: "/student/outline", label: "Subjects Outline", icon: RoleBasedIcon },
    { to: "/student/modules", label: "Modules & Textbooks", icon: CertificateIcon },
    { to: "/student/videos", label: "Video Lessons", icon: BroadcastIcon },
  ]},
  { title: "Assessments & Records", items: [
    { to: "/student/assessments", label: "Self-Tests & Assignments", icon: PeopleIcon },
    { to: "/student/grades", label: "Reports & Grades", icon: DashboardIcon },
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

const link = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] hover:bg-slate-50 ${isActive ? "bg-indigo-50 font-semibold text-[#3f01ad]" : "text-[#45464d]"}`;

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  variant?: "admin" | "student" | "super-admin";
}

export default function Sidebar({ open, onClose, variant = "admin" }: SidebarProps) {
  const groups =
    variant === "student"
      ? studentGroups
      : variant === "super-admin"
        ? superAdminGroups
        : adminGroups;

  const portalLabel =
    variant === "student"
      ? "Student Portal"
      : variant === "super-admin"
        ? "Super Admin Control"
        : "Admin Portal";

  return (
    <aside className={`fixed inset-y-0 left-0 z-40 flex h-screen w-[min(85vw,280px)] flex-col overflow-y-auto bg-white p-4 shadow-xl transition-transform duration-200 lg:shadow-none print:hidden ${open ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="flex items-center gap-2.5 px-1 pb-4">
        <img src={logo} alt="Xentra" className="size-10" />
        <div className="leading-tight"><strong className="block text-lg">MightyEd</strong><span className="text-xs text-slate-500">{portalLabel}</span></div>
        <button className="icon-btn ml-auto" aria-label="Close navigation" onClick={onClose}><X size={20} /></button>
      </div>
      <nav>
        {groups.map((g) => (
          <div key={g.title}>
            <p className="mx-3 mb-1.5 mt-4 text-xs font-semibold uppercase tracking-wide text-[#45464d]">{g.title}</p>
            {g.items.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} end={to === "/admin" || to === "/student" || to === "/super-admin"} className={link} onClick={onClose}>
                <span className="grid w-5 flex-none place-items-center"><Icon size={18} /></span> {label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="-mx-4 -mb-4 mt-auto bg-indigo-50 p-4">
        <NavLink to="/help" className={link} onClick={onClose}><span className="grid w-5 flex-none place-items-center"><HelpIcon size={18} /></span> Help &amp; Support Center</NavLink>
        <div className="mt-2 flex justify-between rounded-lg bg-white p-3 text-xs">System Core <b className="text-indigo-700">MightyEd v3.4</b></div>
      </div>
    </aside>
  );
}