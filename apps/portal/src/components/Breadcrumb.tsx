import { Fragment } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";

export type BreadcrumbItem = { label: string; to?: string };

export default function Breadcrumb({ trail = [] }: { trail?: BreadcrumbItem[] }) {
  const nav = useNavigate();
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-slate-600">
      <button className="icon-btn flex-none text-ink" aria-label="Go back" onClick={() => nav(-1)}>
        <ArrowLeft size={20} />
      </button>
      {trail.map((t, i) => (
        <Fragment key={t.label}>
          {i > 0 && <ChevronRight size={16} />}
          {i === trail.length - 1 ? (
            <b className="min-w-0 wrap-break-word font-semibold text-ink">{t.label}</b>
          ) : t.to ? (
            <Link to={t.to} className="min-w-0 wrap-break-word hover:text-brand">{t.label}</Link>
          ) : (
            <span className="min-w-0 wrap-break-word">{t.label}</span>
          )}
        </Fragment>
      ))}
    </div>
  );
}