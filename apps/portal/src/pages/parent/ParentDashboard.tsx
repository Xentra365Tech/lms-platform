import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  FileText,
  MessagesSquare,
  RefreshCw,
  Wallet,
} from "lucide-react";
import { lmsApi } from "../../lib/lms.ts";
import { useAuth } from "../../context/AuthContext.tsx";

const QUICK_LINKS = [
  { label: "Tuition, Bills & Payment", description: "Review balances and payment options", to: "/parent/tuition-bills", icon: CreditCard },
  { label: "Terminal Report Cards", description: "View grades and term summaries", to: "/parent/report-cards", icon: FileText },
  { label: "Homework & Project Tracker", description: "Check deadlines and teacher feedback", to: "/parent/homework", icon: ClipboardCheck },
  { label: "Attendance & Absence", description: "Review attendance and notify the school", to: "/parent/attendance", icon: CheckCircle2 },
  { label: "School Calendar", description: "See school events and important dates", to: "/parent/calendar", icon: Calendar },
  { label: "School Updates & Messages", description: "Read school notices and contact the form tutor", to: "/parent/messages", icon: MessagesSquare },
];

interface ChildRow {
  id: string;
  name: string;
  className: string;
  admissionNumber: string;
}

interface NoticeRow {
  id: string;
  title: string;
  tag: string;
  date: string;
  detail: string;
}

const fmtNaira = (n: number) =>
  `₦${Number(n || 0).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;

export default function ParentDashboard() {
  const { user } = useAuth();

  const [children, setChildren] = useState<ChildRow[]>([]);
  const [selectedChildId, setSelectedChildId] = useState<string>("");
  const [invoices, setInvoices] = useState<Array<Record<string, unknown>>>([]);
  const [grades, setGrades] = useState<Array<Record<string, unknown>>>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<Array<Record<string, unknown>>>([]);
  const [notices, setNotices] = useState<NoticeRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [stuRes, invRes, gradeRes, attRes, annRes] = await Promise.all([
        lmsApi.getStudents().catch(() => ({ students: [] })),
        lmsApi.getInvoices().catch(() => ({ invoices: [] })),
        lmsApi.getGrades().catch(() => ({ grades: [] })),
        lmsApi.getAttendance().catch(() => ({ records: [] })),
        lmsApi.getAnnouncements().catch(() => ({ announcements: [] })),
      ]);

      const rawStudents = (
        (stuRes as { students?: Array<Record<string, unknown>> }).students ?? []
      );
      const mappedChildren: ChildRow[] = rawStudents.map((s, idx) => ({
        id: String(s.id ?? s.student_id ?? `stu-${idx + 1}`),
        name: String(
          s.full_name ??
            `${String(s.first_name ?? "")} ${String(s.last_name ?? "")}`.trim() ??
            `Student ${idx + 1}`
        ),
        className: String(s.class_name ?? s.class ?? "—"),
        admissionNumber: String(s.admission_number ?? s.student_code ?? "—"),
      }));

      setChildren(mappedChildren);
      setSelectedChildId((prev) =>
        prev && mappedChildren.some((c) => c.id === prev)
          ? prev
          : (mappedChildren[0]?.id ?? "")
      );

      setInvoices(
        (invRes as { invoices?: Array<Record<string, unknown>> }).invoices ?? []
      );
      setGrades(
        (gradeRes as { grades?: Array<Record<string, unknown>> }).grades ?? []
      );
      setAttendanceRecords(
        (attRes as { records?: Array<Record<string, unknown>>; attendance?: Array<Record<string, unknown>> })
          .records ??
          (attRes as { attendance?: Array<Record<string, unknown>> }).attendance ??
          []
      );

      const rawAnnouncements = (
        (annRes as { announcements?: Array<Record<string, unknown>> }).announcements ?? []
      );
      setNotices(
        rawAnnouncements.slice(0, 3).map((a, idx) => {
          const created = a.created_at ? new Date(String(a.created_at)) : null;
          return {
            id: String(a.id ?? `ann-${idx + 1}`),
            title: String(a.title ?? a.subject ?? "School Notice"),
            tag: String(a.audience ?? a.category ?? "Notice"),
            date:
              created && !Number.isNaN(created.getTime())
                ? created.toLocaleDateString("en-GB", { day: "2-digit", month: "short" }).toUpperCase()
                : "NOTICE",
            detail: String(a.body ?? a.message ?? ""),
          };
        })
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load parent dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const activeChild = useMemo(
    () => children.find((c) => c.id === selectedChildId) ?? children[0] ?? null,
    [children, selectedChildId]
  );

  const feeSummary = useMemo(() => {
    const filtered = activeChild
      ? invoices.filter(
          (inv) =>
            !inv.student_id ||
            String(inv.student_id) === activeChild.id
        )
      : invoices;

    const outstanding = filtered.reduce((sum, inv) => {
      const amount = Number(inv.amount_due ?? inv.amount ?? inv.total_amount ?? 0);
      const paid = Number(inv.amount_paid ?? inv.paid_amount ?? 0);
      const status = String(inv.status ?? "").toLowerCase();
      if (status === "paid") return sum;
      return sum + Math.max(0, amount - paid);
    }, 0);

    return {
      outstanding,
      hasOutstandingFees: outstanding > 0,
      label: fmtNaira(outstanding),
    };
  }, [invoices, activeChild]);

  const avgLabel = useMemo(() => {
    const filtered = activeChild
      ? grades.filter(
          (g) => !g.student_id || String(g.student_id) === activeChild.id
        )
      : grades;

    const scores = filtered
      .map(
        (g) =>
          Number(g.total_score ?? g.total ?? 0) ||
          Number(g.ca1 ?? 0) + Number(g.ca2 ?? 0) + Number(g.exam ?? 0)
      )
      .filter((s) => s > 0);

    if (scores.length === 0) return "—";
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    return `${avg.toFixed(1)}%`;
  }, [grades, activeChild]);

  const attendanceLabel = useMemo(() => {
    const filtered = activeChild
      ? attendanceRecords.filter(
          (r) => !r.student_id || String(r.student_id) === activeChild.id
        )
      : attendanceRecords;

    if (filtered.length === 0) return "—";
    const present = filtered.filter(
      (r) => String(r.status ?? "").toLowerCase() === "present"
    ).length;
    return `${((present / filtered.length) * 100).toFixed(1)}%`;
  }, [attendanceRecords, activeChild]);

  return (
    <div className="-m-4 sm:-m-6">
      <div className="border-b border-slate-100 bg-white px-6 py-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Parent Portal</span>
          <ChevronRight size={14} />
          <b className="text-ink">Overview</b>
        </div>
      </div>

      <div className="min-h-screen space-y-5 bg-indigo-50/50 p-6">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold">Family Overview</h1>
            <p className="mt-1 text-sm text-slate-500">
              Live progress, fees, and school updates
              {activeChild
                ? ` for ${activeChild.name}`
                : user?.full_name
                  ? ` for ${user.full_name}`
                  : ""}
              .
            </p>
          </div>
          <button
            type="button"
            onClick={() => void load()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-brand"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </header>

        {error && (
          <div className="flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
            <span>Parent API error: {error}</span>
            <button
              type="button"
              onClick={() => void load()}
              className="rounded border border-rose-300 bg-white px-2.5 py-1 font-semibold"
            >
              Retry
            </button>
          </div>
        )}

        {children.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {children.map((c) => {
              const active = c.id === activeChild?.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedChildId(c.id)}
                  className={`rounded-xl border px-4 py-2 text-left text-xs transition ${
                    active
                      ? "border-brand bg-white shadow-sm"
                      : "border-slate-200 bg-white/70 hover:border-slate-300"
                  }`}
                >
                  <b className="block text-sm text-ink">{c.name}</b>
                  <span className="text-slate-500">
                    {c.className} • {c.admissionNumber}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {!loading && children.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-500">
            No linked student records returned yet from <code>/api/students</code>.
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-3">
          <Link to="/parent/tuition-bills" className="card group hover:border-brand">
            <div className="flex items-start justify-between">
              <p className="text-[10px] font-bold uppercase text-slate-400">FEE BALANCE</p>
              <Wallet
                size={17}
                className={feeSummary.hasOutstandingFees ? "text-amber-600" : "text-green-600"}
              />
            </div>
            <p className="mt-1 text-2xl font-extrabold text-ink">
              {loading ? "…" : feeSummary.label}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand">
              Review fees <ArrowUpRight size={13} />
            </span>
          </Link>

          <Link to="/parent/report-cards" className="card group hover:border-brand">
            <div className="flex items-start justify-between">
              <p className="text-[10px] font-bold uppercase text-slate-400">TERM AVERAGE</p>
              <FileText size={17} className="text-brand" />
            </div>
            <p className="mt-1 text-2xl font-extrabold text-ink">
              {loading ? "…" : avgLabel}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand">
              View report card <ArrowUpRight size={13} />
            </span>
          </Link>

          <Link to="/parent/attendance" className="card group hover:border-brand">
            <div className="flex items-start justify-between">
              <p className="text-[10px] font-bold uppercase text-slate-400">ATTENDANCE</p>
              <CheckCircle2 size={17} className="text-green-600" />
            </div>
            <p className="mt-1 text-2xl font-extrabold text-ink">
              {loading ? "…" : attendanceLabel}
            </p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand">
              View attendance history <ArrowUpRight size={13} />
            </span>
          </Link>
        </section>

        <div className="grid gap-5 lg:grid-cols-2">
          <section className="card">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold">Coming up &amp; School Notices</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Live announcements from /api/announcements
                </p>
              </div>
              <Calendar size={18} className="text-brand" />
            </div>
            <div className="mt-4 space-y-2.5">
              {loading && <p className="text-xs text-slate-500">Loading notices…</p>}
              {!loading && notices.length === 0 && (
                <p className="text-xs text-slate-500">No announcements posted yet.</p>
              )}
              {notices.map((notice) => (
                <div
                  key={notice.id}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3"
                >
                  <span className="rounded-lg bg-indigo-100 px-2.5 py-2 text-center text-[10px] font-bold text-brand">
                    {notice.date}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{notice.title}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {notice.detail || notice.tag}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/parent/calendar"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              Open school calendar <ChevronRight size={14} />
            </Link>
          </section>

          <section className="card">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold">Family reminders</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Items to keep an eye on{activeChild ? ` for ${activeChild.name}` : ""}
                </p>
              </div>
              <ClipboardCheck size={18} className="text-brand" />
            </div>
            <div className="mt-4 space-y-3">
              {feeSummary.hasOutstandingFees ? (
                <div className="flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
                  <Wallet size={15} className="mt-0.5 flex-none" />
                  <p>
                    Outstanding tuition balance: {feeSummary.label}. See the fee page for invoice
                    details.
                  </p>
                </div>
              ) : (
                <div className="flex items-start gap-2 rounded-lg bg-green-50 p-3 text-xs text-green-800">
                  <CheckCircle2 size={15} className="mt-0.5 flex-none" />
                  <p>No outstanding tuition balance recorded for this selection.</p>
                </div>
              )}
              <div className="flex items-start gap-2 rounded-lg bg-indigo-50 p-3 text-xs text-indigo-800">
                <ClipboardCheck size={15} className="mt-0.5 flex-none" />
                <p>Check homework deadlines and read the latest teacher feedback.</p>
              </div>
            </div>
            <Link
              to="/parent/homework"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
            >
              Open homework tracker <ChevronRight size={14} />
            </Link>
          </section>
        </div>

        <section>
          <h2 className="mb-3 font-bold">Quick links</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {QUICK_LINKS.map(({ label, description, to, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand hover:shadow-sm"
              >
                <span className="grid size-10 flex-none place-items-center rounded-xl bg-indigo-50 text-brand">
                  <Icon size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <b className="block text-sm">{label}</b>
                  <span className="mt-0.5 block text-xs text-slate-500">{description}</span>
                </span>
                <ChevronRight size={16} className="flex-none text-slate-400" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}