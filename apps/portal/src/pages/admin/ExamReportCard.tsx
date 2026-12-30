import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, Printer, RefreshCw, Search } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";
import { downloadCSV } from "../../utils.ts";

type Row = Record<string, unknown>;

export default function ExamReportCard() {
  const toast = useToast();
  const [classes, setClasses] = useState<Row[]>([]);
  const [students, setStudents] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [classId, setClassId] = useState("");
  const [q, setQ] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [cRes, sRes] = await Promise.all([
        lmsApi.getClasses().catch(() => ({ classes: [] })),
        lmsApi.getStudents().catch(() => ({ students: [] })),
      ]);
      setClasses(cRes.classes ?? []);
      setStudents(sRes.students ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load gradebook data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const filtered = useMemo(
    () =>
      students.filter((s) => {
        if (classId && String(s.current_class_id ?? s.class_id ?? "") !== classId) return false;
        if (q && !`${s.full_name ?? s.name ?? ""} ${s.admission_no ?? s.id ?? ""}`.toLowerCase().includes(q.toLowerCase())) return false;
        return true;
      }),
    [students, classId, q]
  );

  const selected = filtered.find((s) => String(s.id ?? "") === selectedStudentId) ?? filtered[0] ?? null;

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Exam & Report Card Generator" }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Exam & Report Card Generator</h1>
        <div className="flex gap-2">
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
              <button
  className="btn btn-ghost"
  disabled={!filtered.length}
  onClick={() =>
    downloadCSV(
      "gradebook-roster.csv",
      filtered.map((s) => ({
        id: String(s.id ?? ""),
        admission_no: String(s.admission_no ?? s.admission_number ?? ""),
        name: String(s.full_name ?? s.name ?? ""),
        class: String(s.class_name ?? ""),
      }))
    )
  }
>
  <Download size={14} /> Export CSV
</button>
          <button className="btn btn-primary" disabled={!selected} onClick={() => window.print()}>
            <Printer size={14} /> Print
          </button>
        </div>
      </div>

      {error && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      <div className="card grid gap-3 sm:grid-cols-2">
        <select className="input h-11" value={classId} onChange={(e) => { setClassId(e.target.value); setSelectedStudentId(""); }}>
          <option value="">All classes</option>
          {classes.map((c) => <option key={String(c.id)} value={String(c.id)}>{String(c.name)}</option>)}
        </select>
        <label className="flex items-center gap-2 rounded-lg border px-3">
          <Search size={14} className="text-slate-400" />
          <input className="flex-1 bg-transparent text-sm outline-none" placeholder="Search student…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <section className="card overflow-x-auto p-0">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-left text-[11px] uppercase text-slate-500">
                <th className="p-3">Student</th>
                <th className="p-3">ID</th>
                <th className="p-3">Class</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={3} className="p-6 text-center text-slate-500">Loading…</td></tr>
              ) : !filtered.length ? (
                <tr><td colSpan={3} className="p-6 text-center text-slate-500">No students found.</td></tr>
              ) : filtered.map((s) => {
                const id = String(s.id ?? "");
                return (
                  <tr key={id} onClick={() => setSelectedStudentId(id)} className={`cursor-pointer border-t hover:bg-slate-50 ${selected && String(selected.id) === id ? "bg-indigo-50" : ""}`}>
                    <td className="p-3 font-medium">{String(s.full_name ?? s.name ?? "")}</td>
                    <td className="p-3 font-mono text-xs">{String(s.admission_no ?? s.id ?? "")}</td>
                    <td className="p-3 text-xs">{String(s.class_name ?? "—")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <aside className="card space-y-3">
          <h2 className="font-semibold">Report Card Preview</h2>
          {!selected ? (
            <p className="text-sm text-slate-500">Select a student to preview.</p>
          ) : (
            <div className="space-y-2 text-sm">
              <p className="font-bold">{String(selected.full_name ?? selected.name ?? "")}</p>
              <p className="text-xs text-slate-500">ID: {String(selected.admission_no ?? selected.id ?? "")}</p>
              <p className="text-xs text-slate-500">Class: {String(selected.class_name ?? "—")}</p>
              <p className="rounded-lg bg-slate-50 p-3 text-xs text-slate-500">Connect GET /api/assessments/report-card/:studentId to populate live subject scores and remarks.</p>
              <button className="btn btn-primary w-full justify-center" onClick={() => toast("Connect POST /api/report-cards/publish to publish")}>
                Publish Report Card
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}