import { Link } from "react-router-dom";

const portalCards = [
  {
    name: "Super Admin Control",
    description:
      "Multi-tenant SaaS control plane: onboard schools, manage subscriptions, quotas, feature flags, and NDPR audit logs.",
    to: "/super-admin",
    status: "Routes wired in App.tsx",
  },
  {
    name: "Admin Portal",
    description: "School administration, admissions, staff, fees, timetable, and report cards.",
    to: "/admin",
    status: "Routes wired in App.tsx",
  },
  {
    name: "Teacher Portal",
    description: "Class delivery, attendance, assessments, and teacher views under src/pages/teachers.",
    to: "/teachers",
    status: "Files in src/pages/teachers",
  },
  {
    name: "Parent Portal",
    description: "Ward switching, fees, attendance, and messages under src/pages/parent.",
    to: "/parent",
    status: "Files in src/pages/parent",
  },
  {
    name: "Student Portal",
    description:
      "JSS 1 – SS 3 subject registration, personal timetable, curriculum outlines, modules, videos, self-tests, and grades.",
    to: "/student",
    status: "8 tabs wired in App.tsx",
  },
];

export default function DevPortals() {
  return (
    <div className="min-h-screen bg-[#F8F9FC] p-8 text-[#2D2D2D]">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block rounded bg-[#F0E5FC] px-2.5 py-1 text-xs font-medium text-[#3F01AD]">
              Dev Switcher
            </span>
            <h1 className="mt-2 text-2xl font-bold text-[#2D2D2D]">
              LMS Portals Quick Switcher
            </h1>
            <p className="mt-1 text-sm text-[#757575]">
              Select a portal below to jump straight into its screens while building.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/super-admin"
              className="rounded-lg border border-[#E5E5EF] bg-white px-4 py-2 text-sm font-medium text-[#3F01AD] hover:border-[#BD4FFC]"
            >
              Super Admin Control
            </Link>
            <Link
              to="/admin"
              className="rounded-lg bg-[#BD4FFC] px-4 py-2 text-sm font-medium text-white hover:opacity-95"
            >
              Open Admin Dashboard
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {portalCards.map((portal) => (
            <Link
              key={portal.name}
              to={portal.to}
              className="group rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] transition hover:border-[#BD4FFC]"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[#2D2D2D] group-hover:text-[#3F01AD]">
                  {portal.name}
                </h2>
                <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-xs text-[#615E83]">
                  {portal.status}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#757575]">{portal.description}</p>
              <div className="mt-4 text-xs font-medium text-[#BD4FFC]">
                Go to {portal.to} →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}