import { Link } from "react-router-dom";
import {
  Shield,
  BookOpenCheck,
  GraduationCap,
  Users,
  ArrowRight,
} from "lucide-react";

const PORTALS = [
  {
    role: "admin",
    title: "Admin Portal",
    desc: "Manage admissions, student records, bursary fee schedules, and school-wide announcements.",
    cta: "Open Admin Login",
    icon: Shield,
    bg: "bg-rose-50 text-[#881337]",
  },
  {
    role: "teacher",
    title: "Teacher Portal",
    desc: "Record daily attendance, enter continuous assessment scores, and publish lesson notes.",
    cta: "Open Teacher Login",
    icon: BookOpenCheck,
    bg: "bg-sky-50 text-sky-700",
  },
  {
    role: "student",
    title: "Student Portal",
    desc: "Access class timetables, homework assignments, e-library books, and CBT practice tests.",
    cta: "Open Student Login",
    icon: GraduationCap,
    bg: "bg-amber-50 text-amber-700",
  },
  {
    role: "parent",
    title: "Parent Portal",
    desc: "View termly report cards, monitor attendance, pay school fees online, and message teachers.",
    cta: "Open Parent Login",
    icon: Users,
    bg: "bg-indigo-50 text-indigo-700",
  },
];

export default function PortalChooserPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <p className="text-[11px] font-semibold text-slate-400">
        <Link to="/" className="hover:text-[#881337]">
          Home
        </Link>{" "}
        / School Portals
      </p>
      <h1 className="mt-2 text-2xl font-extrabold text-slate-900">
        Choose Your School Portal
      </h1>
      <p className="mt-1 text-xs text-slate-500">
        Select your role below to sign in to Meadowbrook Hall’s digital learning
        and administration workspace.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {PORTALS.map((portal) => {
          const Icon = portal.icon;
          return (
            <Link
              key={portal.role}
              to={`/login/${portal.role}`}
              className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-[#881337]/40 hover:shadow-md"
            >
              <span
                className={`grid size-11 flex-none place-items-center rounded-xl ${portal.bg}`}
              >
                <Icon size={20} />
              </span>
              <div className="flex-1">
                <h2 className="text-base font-bold text-slate-900">
                  {portal.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {portal.desc}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#881337] group-hover:underline">
                  {portal.cta} <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
