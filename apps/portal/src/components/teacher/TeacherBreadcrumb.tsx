import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface TeacherBreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function TeacherBreadcrumb({ items }: TeacherBreadcrumbProps) {
  return (
    <div className="border-b border-slate-100 bg-white px-6 py-3">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <Fragment key={`${item.label}-${index}`}>
              {index > 0 && <ChevronRight aria-hidden="true" size={14} />}
              {!isCurrent && item.to ? (
                <Link className="hover:text-brand" to={item.to}>{item.label}</Link>
              ) : (
                <span aria-current={isCurrent ? "page" : undefined} className={isCurrent ? "font-bold text-ink" : undefined}>
                  {item.label}
                </span>
              )}
            </Fragment>
          );
        })}
      </nav>
    </div>
  );
}
