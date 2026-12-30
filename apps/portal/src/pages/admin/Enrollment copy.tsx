import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { RefreshCw, Search, UserPlus } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;

export default function Enrollment() {
  const toast = useToast();
  const [students, setStudents] = useState<Row[]>([]);
  const [classes, setClasses] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [sourceClassId, setSourceClassId] = useState("");
  const [targetClassId, setTargetClassId] = useState("");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmed, setConfirmed] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [sRes, cRes] = await Promise.all([
        lmsApi.getStudents().catch(() => ({ students: [] })),
        lmsApi.getClasses().catch(() => ({ classes: [] })),
      ]);
      setStudents(sRes.students ?? []);
      setClasses(cRes.classes ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load enrollment data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const classMap = useMemo(() => new Map(classes.map((c) => [String(c.id ?? ""), String(c.name ?? "")])), [classes]);

  const rows = useMemo(
    () =>
      students.filter((s) => {
        if (sourceClassId && String(s.current_class_id ?? s.class_id ?? "") !== sourceClassId) return false;
        if (q && !`${s.full_name ?? s.name ?? ""} ${s.admission_no ?? s.id ?? ""}`.toLowerCase().includes(q.toLowerCase())) return false;
        return true;
      }),
    [students, sourceClassId, q]
  );

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Enrollment & Promotion" }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Enrollment & Class Promotion</h1>
        <div className="flex gap-2">
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
          <Link to="/enroll" className="btn btn-primary"><UserPlus size={14} /> New Student</Link>
        </div>
      </div>

      {error && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      <div className="card grid gap-3 sm:grid-cols-3">
        <select className="input h-11" value={sourceClassId} onChange={(e) => { setSourceClassId(e.target.value); setSelected(new Set()); }}>
          <option value="">All source classes</option>
          {classes.map((c) => <option key={String(c.id)} value={String(c.id)}>{String(c.name)}</option>)}
        </select>
        <select className="input h-11" value={targetClassId} onChange={(e) => setTargetClassId(e.target.value)}>
          <option value="">Select target class</option>
          {classes.map((c) => <option key={String(c.id)} value={String(c.id)}>{String(c.name)}</option>)}
        </select>
        <label className="flex items-center gap-2 rounded-lg border px-3">
          <Search size={14} className="text-slate-400" />
          <input className="flex-1 bg-transparent text-sm outline-none" placeholder="Search student…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-[11px] uppercase text-slate-500">
              <th className="p-3">
                <input
                  type="checkbox"
                  checked={rows.length > 0 && rows.every((r) => selected.has(String(r.id)))}
                  onChange={() =>
                    setSelected(
                      rows.length > 0 && rows.every((r) => selected.has(String(r.id)))
                        ? new Set()
                        : new Set(rows.map((r) => String(r.id)))
                    )
                  }
                />
              </th>
              <th className="p-3">Student</th>
              <th className="p-3">Current Class</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="p-6 text-center text-slate-500">Loading…</td></tr>
            ) : !rows.length ? (
              <tr><td colSpan={4} className="p-6 text-center text-slate-500">No students found.</td></tr>
            ) : rows.map((r) => {
              const id = String(r.id ?? "");
              return (
                <tr key={id} className="border-t hover:bg-slate-50">
                  <td className="p-3"><input type="checkbox" checked={selected.has(id)} onChange={() => toggle(id)} /></td>
                  <td className="p-3 font-medium">{String(r.full_name ?? r.name ?? "")}</td>
                  <td className="p-3 text-xs">{classMap.get(String(r.current_class_id ?? r.class_id ?? "")) || String(r.class_name ?? "—")}</td>
                  <td className="p-3 text-xs">{String(r.status ?? (r.is_active === false ? "Inactive" : "Active"))}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="card flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-xs text-slate-600">
          <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
          Confirm promotion of {selected.size} selected student(s)
        </label>
        <button
          className="btn btn-primary"
          disabled={!confirmed || !selected.size || !targetClassId}
          onClick={() => toast("Connect POST /api/enrollments/promote to commit promotion")}
        >
          Promote Selected ({selected.size})
        </button>
      </div>
    </div>
  );
}