import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw, Search, X, Send } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;
const num = (v: unknown) => Number(v) || 0;
const fmt = (n: number) => `₦${Math.max(0, n).toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

interface InvoiceRow {
  id: string;
  studentName: string;
  studentCode: string;
  cls: string;
  parent: string;
  phone: string;
  email: string;
  inv: string;
  date: string;
  billed: number;
  paid: number;
  balance: number;
  status: string;
  daysOverdue: number;
}

export default function InvoiceDefaulters() {
  const toast = useToast();
  const [invoices, setInvoices] = useState<Row[]>([]);
  const [students, setStudents] = useState<Row[]>([]);
  const [classes, setClasses] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [tab, setTab] = useState<"all" | "open" | "paid">("open");
  const [q, setQ] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [selected, setSelected] = useState<InvoiceRow | null>(null);
  const [noticeText, setNoticeText] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [inv, stu, cls] = await Promise.all([
        lmsApi.getInvoices(),
        lmsApi.getStudents().catch(() => ({ students: [] })),
        lmsApi.getClasses().catch(() => ({ classes: [] })),
      ]);
      setInvoices(inv.invoices ?? []);
      setStudents(stu.students ?? []);
      setClasses(cls.classes ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load invoices");
      setInvoices([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const rows = useMemo<InvoiceRow[]>(() => {
    const stuMap = new Map(students.map((s) => [String(s.id ?? s.student_id ?? ""), s]));
    const clsMap = new Map(classes.map((c) => [String(c.id ?? ""), String(c.name ?? "")]));

    return invoices.map((r, i) => {
      const stu = stuMap.get(String(r.student_id ?? "")) ?? {};
      const billed = num(r.total_amount ?? r.amount ?? r.billed);
      const paid = num(r.amount_paid ?? r.paid_amount ?? r.paid);
      const balance = r.balance !== undefined ? num(r.balance) : Math.max(0, billed - paid);
      const due = r.due_date ? new Date(String(r.due_date)) : null;
      const daysOverdue =
        balance > 0 && due && !Number.isNaN(due.getTime())
          ? Math.max(0, Math.floor((Date.now() - due.getTime()) / 86400000))
          : 0;
      const clsId = String(r.class_id ?? stu.current_class_id ?? "");

      return {
        id: String(r.id ?? i),
        studentName: String(r.student_name ?? stu.full_name ?? stu.name ?? ""),
        studentCode: String(r.admission_number ?? stu.admission_no ?? stu.student_code ?? r.student_id ?? ""),
        cls: String(r.class_name ?? stu.class_name ?? clsMap.get(clsId) ?? ""),
        parent: String(r.guardian_name ?? stu.guardian_name ?? ""),
        phone: String(r.guardian_phone ?? stu.guardian_phone ?? ""),
        email: String(r.guardian_email ?? stu.guardian_email ?? ""),
        inv: String(r.invoice_number ?? r.reference ?? r.id ?? ""),
        date: r.created_at ? new Date(String(r.created_at)).toLocaleDateString("en-GB") : "",
        billed,
        paid,
        balance,
        status: String(r.status ?? (balance <= 0 ? "paid" : paid > 0 ? "partial" : "unpaid")),
        daysOverdue,
      };
    });
  }, [invoices, students, classes]);

  const classOptions = useMemo(
    () => Array.from(new Set(rows.map((r) => r.cls).filter(Boolean))).sort(),
    [rows]
  );

  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        if (tab === "open" && r.balance <= 0) return false;
        if (tab === "paid" && r.balance > 0) return false;
        if (classFilter && r.cls !== classFilter) return false;
        if (q && !`${r.studentName} ${r.studentCode} ${r.inv}`.toLowerCase().includes(q.toLowerCase())) return false;
        return true;
      }),
    [rows, tab, classFilter, q]
  );

  const totals = useMemo(() => {
    const overdue = rows.reduce((acc, r) => acc + (r.balance > 0 ? r.balance : 0), 0);
    const openCount = rows.filter((r) => r.balance > 0).length;
    return { overdue, openCount };
  }, [rows]);

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Invoice & Defaulters" }]} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Invoice & Defaulters</h1>
        <button className="btn btn-ghost" onClick={() => void load()}>
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card"><p className="text-xs text-slate-500">Outstanding</p><p className="text-xl font-bold text-orange-600">{loading ? "…" : fmt(totals.overdue)}</p></div>
        <div className="card"><p className="text-xs text-slate-500">Open Accounts</p><p className="text-xl font-bold text-red-600">{loading ? "…" : totals.openCount}</p></div>
        <div className="card"><p className="text-xs text-slate-500">Total Invoices</p><p className="text-xl font-bold">{loading ? "…" : rows.length}</p></div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <div className="card overflow-hidden p-0">
          <div className="flex flex-wrap items-center gap-2 border-b p-3">
            {(["open", "all", "paid"] as const).map((k) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${tab === k ? "bg-brand text-white" : "bg-slate-100 text-slate-600"}`}
              >
                {k}
              </button>
            ))}
            <label className="ml-auto flex items-center gap-2 rounded-lg border px-2.5 py-1.5">
              <Search size={14} className="text-slate-400" />
              <input className="bg-transparent text-xs outline-none" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
            <select className="input py-1.5 text-xs" value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
              <option value="">All classes</option>
              {classOptions.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 text-left text-[11px] uppercase text-slate-500">
                  <th className="p-3">Student</th>
                  <th className="p-3">Class</th>
                  <th className="p-3">Invoice</th>
                  <th className="p-3">Billed</th>
                  <th className="p-3">Paid</th>
                  <th className="p-3">Balance</th>
                </tr>
              </thead>
              <tbody>
                {loading && <tr><td colSpan={6} className="p-6 text-center text-slate-500">Loading…</td></tr>}
                {!loading && !filtered.length && <tr><td colSpan={6} className="p-6 text-center text-slate-500">No invoices found.</td></tr>}
                {!loading && filtered.map((r) => (
                  <tr
                    key={r.id}
                    onClick={() => {
                      setSelected(r);
                      setNoticeText("");
                    }}
                    className={`cursor-pointer border-t hover:bg-slate-50 ${selected?.id === r.id ? "bg-indigo-50/70" : ""}`}
                  >
                    <td className="p-3">
                      <p className="font-medium">{r.studentName || "—"}</p>
                      <p className="text-xs text-slate-400">{r.studentCode}</p>
                    </td>
                    <td className="p-3 text-xs">{r.cls || "—"}</td>
                    <td className="p-3 font-mono text-xs">{r.inv}</td>
                    <td className="p-3">{fmt(r.billed)}</td>
                    <td className="p-3 text-green-600">{fmt(r.paid)}</td>
                    <td className={`p-3 font-semibold ${r.balance > 0 ? "text-red-600" : "text-green-600"}`}>
                      {fmt(r.balance)}
                      {r.daysOverdue > 0 && <span className="ml-1 text-[10px] text-orange-600">({r.daysOverdue}d)</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {selected && (
          <aside className="card flex h-fit flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Payment Notice</h2>
              <button className="icon-btn" onClick={() => setSelected(null)}><X size={15} /></button>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 text-xs space-y-1">
              <p className="font-semibold text-sm">{selected.studentName || "—"}</p>
              <p>Invoice: {selected.inv}</p>
              <p>Balance: <span className="font-semibold text-red-600">{fmt(selected.balance)}</span></p>
              {selected.parent && <p>Parent: {selected.parent}</p>}
              {selected.phone && <p>Phone: {selected.phone}</p>}
              {selected.email && <p>Email: {selected.email}</p>}
            </div>
            <textarea
              rows={4}
              className="input w-full text-xs"
              placeholder="Write payment reminder message…"
              value={noticeText}
              onChange={(e) => setNoticeText(e.target.value)}
            />
            <button
              className="btn btn-primary justify-center"
              disabled={!noticeText.trim()}
              onClick={() => toast("Add POST /api/invoices/remind to dispatch notices")}
            >
              <Send size={14} /> Send Notice
            </button>
          </aside>
        )}
      </div>
    </div>
  );
}