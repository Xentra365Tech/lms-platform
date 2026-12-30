import { useState, useEffect, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;
const num = (v: unknown) => Number(v) || 0;

export default function Enrollment() {
  const toast = useToast();
  const [students, setStudents] = useState<Row[]>([]);
  const [classes, setClasses] = useState<Row[]>([]);
  const [invoices, setInvoices] = useState<Row[]>([]);
  const [sessions, setSessions] = useState<Row[]>([]);
  const [sourceClass, setSourceClass] = useState("");
  const [targetClass, setTargetClass] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [stu, cls, inv, ses] = await Promise.all([
        lmsApi.getStudents().catch(() => ({ students: [] })),
        lmsApi.getClasses().catch(() => ({ classes: [] })),
        lmsApi.getInvoices().catch(() => ({ invoices: [] })),
        lmsApi.getSessions().catch(() => ({ sessions: [] })),
      ]);
      setStudents(stu.students ?? []);
      setClasses(cls.classes ?? []);
      setInvoices(inv.invoices ?? []);
      setSessions(ses.sessions ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const owedByStudent = useMemo(() => {
    const m = new Map<string, number>();
    for (const i of invoices) {
      const sid = String(i.student_id ?? "");
      if (!sid) continue;
      const amt = num(i.total_amount ?? i.amount);
      const paid = num(i.amount_paid ?? (String(i.status).toLowerCase() === "paid" ? amt : 0));
      m.set(sid, (m.get(sid) ?? 0) + Math.max(0, amt - paid));
    }
    return m;
  }, [invoices]);

  const rows = useMemo(
    () => students.filter((s) => !sourceClass || String(s.current_class_id ?? "") === sourceClass),
    [students, sourceClass]
  );

  const activeSession = sessions.find((s) => s.is_current) ?? sessions[0];

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Enrollment & Promotion" }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">Enrollment & Class Promotion</h1>
          <p className="text-xs text-slate-500">
            Session: {activeSession ? `${String(activeSession.name)} ${String(activeSession.active_term ?? "")}` : "None set"}
          </p>
        </div>
        <Link to="/enroll" className="btn btn-primary">Enroll Student</Link>
      </div>

      <div className="card flex flex-wrap gap-3">
        <select className="input" value={sourceClass} onChange={(e) => setSourceClass(e.target.value)}>
          <option value="">All source classes</option>
          {classes.map((c) => <option key={String(c.id)} value={String(c.id)}>{String(c.name)}</option>)}
        </select>
        <select className="input" value={targetClass} onChange={(e) => setTargetClass(e.target.value)}>
          <option value="">Select target class</option>
          {classes.map((c) => <option key={String(c.id)} value={String(c.id)}>{String(c.name)}</option>)}
        </select>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50">
              <th className="border p-2 text-left">Select</th>
              <th className="border p-2 text-left">Student</th>
              <th className="border p-2 text-left">Admission No</th>
              <th className="border p-2 text-left">Balance</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="p-6 text-center text-slate-500">Loading…</td></tr>
            ) : rows.length === 0 ? (
              <tr><td colSpan={4} className="p-6 text-center text-slate-500">No students in selected class.</td></tr>
            ) : rows.map((s) => {
              const id = String(s.id ?? "");
              const owed = owedByStudent.get(id) ?? 0;
              return (
                <tr key={id} className="border-t">
                  <td className="p-2">
                    <input
                      type="checkbox"
                      checked={selected.has(id)}
                      onChange={() => setSelected((prev) => {
                        const next = new Set(prev);
                        next.has(id) ? next.delete(id) : next.add(id);
                        return next;
                      })}
                    />
                  </td>
                  <td className="p-2 font-medium">{String(s.full_name ?? s.name ?? "")}</td>
                  <td className="p-2 font-mono text-xs">{String(s.admission_no ?? id)}</td>
                  <td className={`p-2 ${owed > 0 ? "text-red-600" : "text-green-600"}`}>{owed > 0 ? `₦${owed.toLocaleString("en-NG")}` : "Cleared"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="card flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-xs">
          <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
          Confirm promotion of {selected.size} selected students
        </label>
        <button
          className="btn btn-primary disabled:opacity-50"
          disabled={!confirmed || !selected.size || !targetClass}
          onClick={() => toast("Add POST /api/promotions to persist batch promotion")}
        >
          Commit Promotion
        </button>
      </div>
    </div>
  );
}