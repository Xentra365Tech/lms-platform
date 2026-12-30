import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, RefreshCw } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;

export default function TimetableManager() {
  const nav = useNavigate();
  const toast = useToast();

  const [classes, setClasses] = useState<Row[]>([]);
  const [subjects, setSubjects] = useState<Row[]>([]);
  const [sessions, setSessions] = useState<Row[]>([]);
  const [slots, setSlots] = useState<Row[]>([]);
  const [classId, setClassId] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [days, setDays] = useState<string[]>([]);
  const [periods, setPeriods] = useState<number[]>([]);
  const [newDay, setNewDay] = useState("");
  const [newPeriod, setNewPeriod] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [cls, sub, ses, tt] = await Promise.all([
        lmsApi.getClasses().catch(() => ({ classes: [] })),
        lmsApi.getSubjects().catch(() => ({ subjects: [] })),
        lmsApi.getSessions().catch(() => ({ sessions: [] })),
        lmsApi.getTimetables({ class_id: classId || undefined, session_id: sessionId || undefined }).catch(() => ({ timetables: [] })),
      ]);
      const cRows = cls.classes ?? [];
      const sRows = ses.sessions ?? [];
      const tRows = tt.timetables ?? [];
      setClasses(cRows);
      setSubjects(sub.subjects ?? []);
      setSessions(sRows);
      setSlots(tRows);
      if (!classId && cRows[0]?.id) setClassId(String(cRows[0].id));
      if (!sessionId && sRows[0]?.id) setSessionId(String(sRows[0].id));

      const dbDays = Array.from(new Set(tRows.map((r) => String(r.day_of_week ?? r.day ?? "").toUpperCase()).filter(Boolean)));
      const dbPeriods = Array.from(new Set(tRows.map((r) => Number(r.period_number ?? r.period ?? 0)).filter((n) => n > 0))).sort((a, b) => a - b);
      if (dbDays.length) setDays(dbDays);
      if (dbPeriods.length) setPeriods(dbPeriods);
    } finally {
      setLoading(false);
    }
  }, [classId, sessionId]);

  useEffect(() => { void load(); }, [load]);

  const slotMap = useMemo(() => {
    const m = new Map<string, Row>();
    for (const r of slots) {
      const d = String(r.day_of_week ?? r.day ?? "").toUpperCase();
      const p = Number(r.period_number ?? r.period ?? 0);
      if (d && p) m.set(`${d}:${p}`, r);
    }
    return m;
  }, [slots]);

  const addDay = () => {
    const d = newDay.trim().toUpperCase();
    if (!d || days.includes(d)) return;
    setDays((prev) => [...prev, d]);
    setNewDay("");
  };

  const addPeriod = () => {
    const p = Number(newPeriod);
    if (!p || periods.includes(p)) return;
    setPeriods((prev) => [...prev, p].sort((a, b) => a - b));
    setNewPeriod("");
  };

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Timetable Manager" }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Timetable Manager</h1>
        <div className="flex gap-2">
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
          <button className="btn btn-primary" onClick={() => nav("/create-timetable")}><Plus size={14} /> Add Slot</button>
        </div>
      </div>

      <div className="card flex flex-wrap gap-3">
        <select className="input" value={sessionId} onChange={(e) => setSessionId(e.target.value)}>
          <option value="">Select session</option>
          {sessions.map((s) => <option key={String(s.id)} value={String(s.id)}>{String(s.name)} {String(s.active_term ?? "")}</option>)}
        </select>
        <select className="input" value={classId} onChange={(e) => setClassId(e.target.value)}>
          <option value="">Select class</option>
          {classes.map((c) => <option key={String(c.id)} value={String(c.id)}>{String(c.name)}</option>)}
        </select>
        <div className="flex gap-2">
          <input className="input" placeholder="Add day (e.g. MON)" value={newDay} onChange={(e) => setNewDay(e.target.value)} />
          <button className="btn btn-ghost" onClick={addDay}>+ Day</button>
        </div>
        <div className="flex gap-2">
          <input className="input w-28" type="number" min={1} placeholder="Period #" value={newPeriod} onChange={(e) => setNewPeriod(e.target.value)} />
          <button className="btn btn-ghost" onClick={addPeriod}>+ Period</button>
        </div>
      </div>

      {loading ? (
        <div className="card py-8 text-center text-slate-500">Loading…</div>
      ) : !days.length || !periods.length ? (
        <div className="card py-8 text-center text-slate-500">No days or periods configured yet. Add a day and period above or create a timetable slot.</div>
      ) : (
        <div className="card overflow-x-auto p-0">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="border p-2 text-left">Period</th>
                {days.map((d) => <th key={d} className="border p-2 text-left">{d}</th>)}
              </tr>
            </thead>
            <tbody>
              {periods.map((p) => (
                <tr key={p}>
                  <td className="border p-2 font-semibold">P{p}</td>
                  {days.map((d) => {
                    const r = slotMap.get(`${d}:${p}`);
                    return (
                      <td key={d} className="border p-2">
                        {r ? (
                          <div>
                            <p className="font-semibold">{String(r.subject_name ?? r.subject_id ?? "")}</p>
                            <p className="text-xs text-slate-500">{String(r.teacher_name ?? "")}</p>
                          </div>
                        ) : (
                          <button className="text-xs text-brand" onClick={() => toast(`Assign ${d} P${p}`)}>+ Assign</button>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="card">
        <h2 className="mb-2 text-sm font-semibold">Subjects ({subjects.length})</h2>
        <div className="flex flex-wrap gap-2">
          {subjects.map((s) => <span key={String(s.id)} className="rounded bg-slate-100 px-2.5 py-1 text-xs">{String(s.name)}</span>)}
        </div>
      </div>
    </div>
  );
}