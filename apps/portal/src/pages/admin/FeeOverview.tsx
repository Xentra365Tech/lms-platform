import { useState, useEffect, useCallback, useMemo } from "react";
import { RefreshCw } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;
const num = (v: unknown) => Number(v) || 0;
const fmt = (n: number) => `₦${n.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function FeeOverview() {
  const [invoices, setInvoices] = useState<Row[]>([]);
  const [classes, setClasses] = useState<Row[]>([]);
  const [students, setStudents] = useState<Row[]>([]);
  const [sessions, setSessions] = useState<Row[]>([]);
  const [sessionId, setSessionId] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [inv, cls, stu, ses] = await Promise.all([
        lmsApi.getInvoices().catch(() => ({ invoices: [] })),
        lmsApi.getClasses().catch(() => ({ classes: [] })),
        lmsApi.getStudents().catch(() => ({ students: [] })),
        lmsApi.getSessions().catch(() => ({ sessions: [] })),
      ]);
      setInvoices(inv.invoices ?? []);
      setClasses(cls.classes ?? []);
      setStudents(stu.students ?? []);
      const sRows = ses.sessions ?? [];
      setSessions(sRows);
      if (!sessionId && sRows[0]?.id) setSessionId(String(sRows[0].id));
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => { void load(); }, [load]);

  const stats = useMemo(() => {
    let billed = 0, paid = 0, open = 0;
    for (const r of invoices) {
      const amt = num(r.total_amount ?? r.amount);
      const p = num(r.amount_paid ?? (String(r.status).toLowerCase() === "paid" ? amt : 0));
      billed += amt;
      paid += p;
      if (amt - p > 0) open += 1;
    }
    return { billed, paid, due: Math.max(0, billed - paid), open };
  }, [invoices]);

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Fee Overview" }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Fee Overview</h1>
        <div className="flex gap-2">
          <select className="input" value={sessionId} onChange={(e) => setSessionId(e.target.value)}>
            {sessions.map((s) => <option key={String(s.id)} value={String(s.id)}>{String(s.name)} {String(s.active_term ?? "")}</option>)}
          </select>
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card"><p className="text-xs text-slate-500">Billed</p><p className="text-xl font-bold">{loading ? "…" : fmt(stats.billed)}</p></div>
        <div className="card"><p className="text-xs text-slate-500">Collected</p><p className="text-xl font-bold text-green-600">{loading ? "…" : fmt(stats.paid)}</p></div>
        <div className="card"><p className="text-xs text-slate-500">Outstanding ({stats.open})</p><p className="text-xl font-bold text-orange-600">{loading ? "…" : fmt(stats.due)}</p></div>
      </div>

      <div className="card">
        <h2 className="mb-3 text-sm font-semibold">Classes ({classes.length}) • Students ({students.length})</h2>
        <div className="space-y-2">
          {classes.map((c) => {
            const cid = String(c.id ?? "");
            const stuIds = new Set(students.filter((s) => String(s.current_class_id ?? "") === cid).map((s) => String(s.id ?? "")));
            const clsInv = invoices.filter((i) => stuIds.has(String(i.student_id ?? "")));
            const total = clsInv.reduce((acc, i) => acc + num(i.total_amount ?? i.amount), 0);
            const collected = clsInv.reduce((acc, i) => acc + num(i.amount_paid), 0);
            return (
              <div key={cid} className="flex items-center justify-between rounded border p-3 text-sm">
                <span className="font-medium">{String(c.name)} ({stuIds.size})</span>
                <span>{fmt(collected)} / {fmt(total)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}