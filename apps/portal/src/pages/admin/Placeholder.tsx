import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, Clock3, LayoutDashboard, Sparkles } from "lucide-react";

export default function Placeholder() {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const isParent = pathname.startsWith("/parent");
  const title = slug ? slug.replace(/-/g, " ") : "Workspace";
  const pageTitle = slug === "help" ? "Help & Support Center" : slug === "settings" ? "Account Settings" : title;
  const dashboardPath = isParent
    ? "/parent"
    : pathname.startsWith("/teacher")
      ? "/teacher"
      : pathname.startsWith("/student")
        ? "/student"
        : "/admin";
  const portalLabel = dashboardPath === "/parent" ? "Parent" : dashboardPath === "/teacher" ? "Teacher" : dashboardPath === "/student" ? "Student" : "Admin";

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500">
        <Link to={dashboardPath} className="inline-flex items-center gap-1.5 hover:text-brand">
          <LayoutDashboard size={15} /> {portalLabel} Portal
        </Link>
        <span>/</span>
        <span className="font-medium capitalize text-ink">{pageTitle}</span>
      </nav>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <span className="grid size-14 flex-none place-items-center rounded-2xl bg-indigo-50 text-brand">
            <Sparkles size={26} />
          </span>
          <div>
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-brand">
              <Clock3 size={13} /> Coming soon
            </span>
            <h1 className="text-2xl font-bold capitalize text-ink">{pageTitle}</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">This area is being prepared and will be available in a future update.</p>
          </div>
        </div>
        <div className="mt-7 border-t border-slate-100 pt-5">
          <Link to={dashboardPath} className="btn btn-primary">
            <ArrowLeft size={15} /> Return to {portalLabel.toLowerCase()} dashboard
          </Link>
        </div>
      </section>
    </div>
  );
}