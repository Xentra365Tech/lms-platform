import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, Search, ChevronDown, X, Megaphone, UserRound, Phone, Mail, Smartphone, Send } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import StatusFooter from "../../components/StatusFooter.tsx";
import { lmsApi } from "../../lib/lms.ts";

interface InvoiceRow {
  id: string;
  i: string;
  name: string;
  studentCode: string;
  cls: string;
  cc: string;
  parent: string;
  phone: string;
  email: string;
  inv: string;
  date: string;
  billedNum: number;
  paidNum: number;
  balanceNum: number;
  billed: string;
  paid: string;
  balance: string;
  bc: string;
  severity: "critical" | "partial" | "clear";
  days: number;
}

const fmtNaira = (n: number) => `₦${Math.max(0, n).toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("") || "ST";

function normalizeInvoices(
  invoices: Array<Record<string, unknown>>,
  students: Array<Record<string, unknown>>
): InvoiceRow[] {
  const studentById = new Map<string, Record<string, unknown>>();
  for (const s of students) {
    const key = String(s.id ?? s.student_id ?? "");
    if (key) studentById.set(key, s);
  }

  return invoices.map((raw, idx) => {
    const studentId = String(raw.student_id ?? raw.studentId ?? "");
    const stu = studentById.get(studentId) ?? {};
    const name = String(raw.student_name ?? stu.full_name ?? stu.name ?? `Student ${idx + 1}`);
    const studentCode = String(
  (raw.admission_number ?? stu.admission_number ?? stu.student_code ?? studentId) ||
    `STU-${idx + 1}`
);
    const cls = String(raw.class_name ?? stu.class_name ?? stu.cls ?? "Unassigned");

    const billedNum = Number(raw.total_amount ?? raw.amount ?? raw.billed ?? 0) || 0;
    const paidNum = Number(raw.amount_paid ?? raw.paid_amount ?? raw.paid ?? 0) || 0;
    const balanceNum =
      raw.balance !== undefined
        ? Number(raw.balance) || 0
        : Math.max(0, billedNum - paidNum);

    const dueDate = raw.due_date ? new Date(String(raw.due_date)) : null;
    const days =
      balanceNum <= 0
        ? 0
        : dueDate && !Number.isNaN(dueDate.getTime())
          ? Math.max(1, Math.floor((Date.now() - dueDate.getTime()) / (1000 * 60 * 60 * 24)))
          : 15;

    const statusStr = String(raw.status ?? "").toLowerCase();
    const severity: InvoiceRow["severity"] =
      balanceNum <= 0 || statusStr === "paid"
        ? "clear"
        : days > 20 || statusStr === "overdue"
          ? "critical"
          : "partial";

    const colors = [
      "bg-indigo-100 text-brand",
      "bg-orange-100 text-orange-700",
      "bg-purple-100 text-purple-700",
      "bg-green-100 text-green-700",
    ];

    return {
      id: String(raw.id ?? `inv-${idx + 1}`),
      i: initials(name),
      name,
      studentCode,
      cls,
      cc: colors[idx % colors.length],
      parent: String(raw.guardian_name ?? stu.guardian_name ?? "—"),
      phone: String(raw.guardian_phone ?? stu.guardian_phone ?? "—"),
      email: String(raw.guardian_email ?? stu.guardian_email ?? "—"),
      inv: String(raw.invoice_number ?? raw.reference ?? raw.id ?? `INV-${idx + 1}`),
      date: raw.created_at ? new Date(String(raw.created_at)).toLocaleDateString("en-GB") : "—",
      billedNum,
      paidNum,
      balanceNum,
      billed: fmtNaira(billedNum),
      paid: fmtNaira(paidNum),
      balance: fmtNaira(balanceNum),
      bc: severity === "clear" ? "text-green-600" : severity === "critical" ? "text-red-600" : "text-orange-500",
      severity,
      days,
    };
  });
}

export default function InvoiceDefaulters() {
  const toast = useToast();
  const [rows, setRows] = useState<InvoiceRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [tab, setTab] = useState("defaulters");
  const [selected, setSelected] = useState<InvoiceRow | null>(null);
  const [q, setQ] = useState("");
  const [channel, setChannel] = useState({ sms: true, portal: true, email: true });
  const [template, setTemplate] = useState("Notice 2: Final Warning Before Portal Restriction");
  const [classFilter, setClassFilter] = useState("All Classes");
  const [durationFilter, setDurationFilter] = useState("All durations");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [invRes, stuRes] = await Promise.all([
        lmsApi.getInvoices(),
        lmsApi.getStudents().catch(() => ({ students: [] })),
      ]);
      const normalized = normalizeInvoices(invRes.invoices ?? [], stuRes.students ?? []);
      setRows(normalized);
      setSelected((prev) => prev ?? normalized[0] ?? null);
    } catch (err) {
      setRows([]);
      setError(err instanceof Error ? err.message : "Failed to load invoices");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filteredRows = useMemo(
    () =>
      rows.filter((row) => {
        const matchesQuery = !q || `${row.name} ${row.studentCode} ${row.inv}`.toLowerCase().includes(q.toLowerCase());
        const matchesClass = classFilter === "All Classes" || row.cls.includes(classFilter);
        const matchesDuration =
          durationFilter === "All durations" ||
          (durationFilter === "Overdue > 14 Days" && row.days > 14) ||
          (durationFilter === "Overdue > 21 Days" && row.days > 21) ||
          (durationFilter === "1–14 Days" && row.days >= 1 && row.days <= 14);
        const matchesStatus =
          statusFilter === "All statuses" ||
          (statusFilter === "Overdue / Defaulter" && row.balanceNum > 0) ||
          (statusFilter === "Critical" && row.severity === "critical") ||
          (statusFilter === "Partial" && row.severity === "partial") ||
          (statusFilter === "Cleared" && row.severity === "clear");
        const matchesTab =
          tab === "all" ||
          (tab === "defaulters" && row.balanceNum > 0) ||
          (tab === "approvals" && row.severity === "partial");
        return matchesQuery && matchesClass && matchesDuration && matchesStatus && matchesTab;
      }),
    [rows, q, classFilter, durationFilter, statusFilter, tab]
  );

  const totals = useMemo(() => {
    let overdue = 0;
    let criticalCount = 0;
    let criticalBalance = 0;
    for (const r of rows) {
      if (r.balanceNum > 0) overdue += r.balanceNum;
      if (r.severity === "critical") {
        criticalCount += 1;
        criticalBalance += r.balanceNum;
      }
    }
    return { overdue, criticalCount, criticalBalance };
  }, [rows]);

  const toggleSelected = (id: string) =>
    setSelectedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="-m-4 sm:-m-6 flex min-h-screen flex-col">
      <div className="bg-white px-6 py-4">
        <Breadcrumb trail={[{ label: "Academics" }, { label: "Fee Management" }, { label: "Invoice & Defaulters Management" }]} />
      </div>

      <div className="flex-1 bg-indigo-50/70 p-6">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Invoice & Defaulters Management</h1>
            <p className="mt-1 max-w-xl text-sm text-slate-500">
              Track individual student fee billing, view paid vs. outstanding ledger balances, and dispatch reminders to fee defaulters.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button className="btn btn-ghost" onClick={() => toast("Exporting defaulters list...")}><Download size={14} /> Export Defaulters</button>
            <button className="btn btn-ghost" onClick={() => toast("Broadcasting bulk reminders...")}><Megaphone size={14} /> Broadcast Bulk Reminders</button>
            <button className="btn btn-primary" onClick={() => void load()}><Search size={14} /> Refresh Ledger</button>
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <span>Invoice API error: {error}</span>
            <button className="btn btn-ghost btn-sm" onClick={() => void load()}>Retry</button>
          </div>
        )}

        <div className="mb-5 grid gap-5 sm:grid-cols-3">
          <div className="card">
            <p className="text-xs text-slate-500 mb-1">Total Overdue Amount</p>
            <p className="text-2xl font-bold text-orange-600">{loading ? "…" : fmtNaira(totals.overdue)}</p>
            <p className="text-xs text-slate-500 mt-1">Across {rows.filter((r) => r.balanceNum > 0).length} open accounts</p>
          </div>
          <div className="card">
            <p className="text-xs text-slate-500 mb-1">Critical Defaulters</p>
            <p className="text-2xl font-bold text-red-600">{loading ? "…" : `${totals.criticalCount} Accounts`}</p>
            <p className="text-xs text-slate-500 mt-1">Balance: {fmtNaira(totals.criticalBalance)}</p>
          </div>
          <div className="card">
            <p className="text-xs text-slate-500 mb-1">Total Invoices</p>
            <p className="text-2xl font-bold">{loading ? "…" : rows.length}</p>
            <p className="text-xs text-slate-500 mt-1">Synced from /api/invoices</p>
          </div>
        </div>

        <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
          <div className="flex flex-col gap-4">
            <div className="card p-0 overflow-hidden">
              <div className="flex border-b border-slate-200">
                {[
                  ["all", `All Invoices (${rows.length})`],
                  ["defaulters", `Defaulters (${rows.filter((r) => r.balanceNum > 0).length})`],
                  ["approvals", "Partial Balances"],
                ].map(([k, l]) => (
                  <button
                    key={k}
                    onClick={() => setTab(k)}
                    className={`flex-1 py-3 text-sm font-medium ${tab === k ? "border-b-2 border-brand text-brand bg-indigo-50/50" : "text-slate-600 hover:bg-slate-50"}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 p-3">
                <label className="flex flex-1 min-w-48 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-500">
                  <Search size={15} />
                  <input className="flex-1 bg-transparent text-sm text-ink outline-none" placeholder="Search student, adm ID, invoice…" value={q} onChange={(e) => setQ(e.target.value)} />
                </label>
                <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none">
                  <option>All Classes</option><option>JSS 1</option><option>JSS 2</option><option>JSS 3</option><option>SSS 1</option><option>SSS 2</option><option>SSS 3</option>
                </select>
                <select value={durationFilter} onChange={(e) => setDurationFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none">
                  <option>All durations</option><option>1–14 Days</option><option>Overdue &gt; 14 Days</option><option>Overdue &gt; 21 Days</option>
                </select>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none">
                  <option>All statuses</option><option>Overdue / Defaulter</option><option>Critical</option><option>Partial</option><option>Cleared</option>
                </select>
                <button className="icon-btn" onClick={() => toast("Filters are applied automatically")}><ChevronDown size={15} /></button>
              </div>
            </div>

            <section className="card overflow-hidden p-0">
              <div className="flex items-center justify-between p-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm">Filtered Ledger Records</span>
                  <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-brand">{filteredRows.length} Matching Accounts</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-y border-slate-200">
                      <th className="py-3 pl-4">
                        <input
                          type="checkbox"
                          className="size-4 accent-brand"
                          checked={filteredRows.length > 0 && filteredRows.every((row) => selectedIds.has(row.id))}
                          onChange={() => {
                            const allSelected = filteredRows.every((row) => selectedIds.has(row.id));
                            setSelectedIds((current) => {
                              const next = new Set(current);
                              filteredRows.forEach((row) => (allSelected ? next.delete(row.id) : next.add(row.id)));
                              return next;
                            });
                          }}
                        />
                      </th>
                      {["STUDENT RECORD", "PARENT CONTACT", "INVOICE REF", "BILLED", "PAID", "BALANCE DUE"].map((h) => (
                        <th key={h} className="py-3 pr-3 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {loading && (
                      <tr><td colSpan={7} className="py-8 text-center text-slate-500">Loading invoices from API…</td></tr>
                    )}
                    {!loading && filteredRows.length === 0 && (
                      <tr><td colSpan={7} className="py-8 text-center text-slate-500">No invoice records match the current filters.</td></tr>
                    )}
                    {!loading && filteredRows.map((r) => (
                      <tr
                        key={r.id}
                        onClick={() => setSelected(r)}
                        className={`border-t border-slate-100 cursor-pointer ${selected?.id === r.id ? "bg-blue-50" : r.severity === "critical" ? "bg-red-50/30" : "hover:bg-slate-50"}`}
                      >
                        <td className="py-3 pl-4" onClick={(e) => e.stopPropagation()}>
                          <input type="checkbox" className="size-4 accent-brand" checked={selectedIds.has(r.id)} onChange={() => { toggleSelected(r.id); setSelected(r); }} />
                        </td>
                        <td className="py-3 pr-3">
                          <div className="flex items-center gap-2.5">
                            <span className={`grid size-9 flex-none place-items-center rounded-full text-xs font-bold ${r.cc}`}>{r.i}</span>
                            <div>
                              <p className="font-semibold">{r.name}</p>
                              <code className="text-[11px] text-slate-500">{r.studentCode}</code>
                              <span className="ml-1.5 rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700">{r.cls}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 pr-3 text-sm">{r.parent}<br /><span className="text-xs text-slate-500">{r.phone}</span></td>
                        <td className="py-3 pr-3"><p className="font-mono text-xs font-semibold text-brand">{r.inv}</p><p className="text-xs text-slate-500">{r.date}</p></td>
                        <td className="py-3 pr-3 font-semibold">{r.billed}</td>
                        <td className="py-3 pr-3 font-semibold text-green-600">{r.paid}</td>
                        <td className={`py-3 pr-3 font-bold ${r.bc}`}>{r.balance}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 p-3 text-sm text-slate-500">
                <span>Showing {filteredRows.length} of {rows.length} invoice records</span>
              </div>
            </section>
          </div>

          {selected && (
            <aside className="card flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Mail size={18} aria-hidden="true" />
                  <div>
                    <h2 className="font-bold">Direct Payment Notice</h2>
                    <p className="text-xs text-slate-500">1 Student Account Target</p>
                  </div>
                </div>
                <button className="icon-btn" onClick={() => setSelected(null)}><X size={16} /></button>
              </div>

              <div className="rounded-xl bg-indigo-50/80 p-3">
                <div className="flex items-start gap-2.5 mb-2">
                  <span className={`grid size-10 flex-none place-items-center rounded-full text-sm font-bold ${selected.cc}`}>{selected.i}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold">{selected.name}</p>
                      {selected.days > 0 && <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-bold text-orange-700">{selected.days} Days Overdue</span>}
                    </div>
                    <p className="text-xs text-slate-500">Class: {selected.cls} • Adm: {selected.studentCode}</p>
                    <p className="flex items-center gap-1 text-xs text-slate-600"><UserRound size={12} /> Parent: {selected.parent}</p>
                    <p className="flex items-center gap-1 text-xs text-slate-600"><Phone size={12} /> Phone: {selected.phone}</p>
                    <p className="flex items-center gap-1 text-xs text-slate-600"><Mail size={12} /> Email: {selected.email}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Overdue Ledger Balance</p>
                  <div className="flex items-end justify-between">
                    <p className="text-xl font-bold text-brand">{selected.balance}</p>
                    <div className="text-right text-xs text-slate-500"><p>Billed: {selected.billed}</p><p>Deposit: {selected.paid}</p></div>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">Inv #{selected.inv}</p>
                </div>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Delivery Channels</p>
                <div className="space-y-2">
                  {[
                    ["sms", "Priority SMS Alert", `(${selected.phone})`, "bg-blue-500"],
                    ["portal", "In-App Parent Portal Notification Push", "", "bg-indigo-500"],
                    ["email", "Official Email Dispatch with PDF Invoice", "", "bg-blue-400"],
                  ].map(([k, l, s, c]) => (
                    <label key={k} className="flex cursor-pointer items-center gap-2.5 text-sm">
                      <input type="checkbox" className="size-4 accent-brand" checked={channel[k]} onChange={() => setChannel({ ...channel, [k]: !channel[k] })} />
                      <span className={`grid size-5 flex-none place-items-center rounded text-white ${c}`}><Smartphone size={11} /></span>
                      <span>{l} {s}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Standard Notice Template</p>
                <select className="input w-full text-sm py-2" value={template} onChange={(e) => setTemplate(e.target.value)}>
                  <option>Notice 2: Final Warning Before Portal Restriction</option>
                  <option>Notice 1: Friendly Reminder</option>
                  <option>Notice 3: Exam Card Hold</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Editable Message Preview</p>
                  <button className="text-xs font-semibold text-brand hover:underline" onClick={() => toast("Resetting to default...")}>Reset to Default</button>
                </div>
                <textarea
                  rows={4}
                  className="input w-full resize-none py-2 text-xs"
                  defaultValue={`Dear ${selected.parent}, formal reminder regarding the outstanding fee balance of ${selected.balance} for ${selected.name}.`}
                />
              </div>

              <div className="flex gap-2.5">
                <button className="btn btn-primary flex-1 justify-center" onClick={() => toast("Notice dispatched!")}><Send size={14} /> Dispatch Notice Now</button>
                <button className="btn btn-ghost" onClick={() => setSelected(null)}>Cancel</button>
              </div>
            </aside>
          )}
        </div>
      </div>
      <StatusFooter />
    </div>
  );
}