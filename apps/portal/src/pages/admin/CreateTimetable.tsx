import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, RefreshCw, Trash2 } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;

interface SlotDraft {
  id: string;
  day: string;
  period: number;
  subjectId: string;
  teacherId: string;
  room: string;
}

export default function CreateTimetable() {
  const nav = useNavigate();
  const toast = useToast();

  const [classes, setClasses] = useState<Row[]>([]);
  const [subjects, setSubjects] = useState<Row[]>([]);
  const [staff, setStaff] = useState<Row[]>([]);
  const [sessions, setSessions] = useState<Row[]>([]);

  const [name, setName] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [classId, setClassId] = useState("");
  const [days, setDays] = useState<string[]>([]);
  const [newDay, setNewDay] = useState("");
  const [periods, setPeriods] = useState<number[]>([]);
  const [newPeriod, setNewPeriod] = useState("");

  const [day, setDay] = useState("");
  const [period, setPeriod] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [teacherId, setTeacherId] = useState("");
  const [room, setRoom] = useState("");
  const [slots, setSlots] = useState<SlotDraft[]>([]);

  const load = useCallback(async () => {
    const [cls, sub, stf, ses] = await Promise.all([
      lmsApi.getClasses().catch(() => ({ classes: [] })),
      lmsApi.getSubjects().catch(() => ({ subjects: [] })),
      lmsApi.getStaff().catch(() => ({ staff: [] })),
      lmsApi.getSessions().catch(() => ({ sessions: [] })),
    ]);
    setClasses(cls.classes ?? []);
    setSubjects(sub.subjects ?? []);
    setStaff(stf.staff ?? []);
    setSessions(ses.sessions ?? []);
  }, []);

  useEffect(() => { void load(); }, [load]);

  const subjectMap = useMemo(() => new Map(subjects.map((s) => [String(s.id ?? ""), String(s.name ?? "")])), [subjects]);
  const staffMap = useMemo(() => new Map(staff.map((t) => [String(t.id ?? ""), String(t.full_name ?? t.name ?? "")])), [staff]);

  const addDay = () => {
    const d = newDay.trim().toUpperCase();
    if (!d || days.includes(d)) return;
    setDays((p) => [...p, d]);
    if (!day) setDay(d);
    setNewDay("");
  };

  const addPeriod = () => {
    const n = Number(newPeriod);
    if (!n || periods.includes(n)) return;
    setPeriods((p) => [...p, n].sort((a, b) => a - b));
    if (!period) setPeriod(String(n));
    setNewPeriod("");
  };

  const addSlot = (e: FormEvent) => {
    e.preventDefault();
    if (!day || !Number(period) || !subjectId) return toast("Select day, period, and subject");
    setSlots((prev) => [
      ...prev,
      { id: crypto.randomUUID(), day, period: Number(period), subjectId, teacherId, room: room.trim() },
    ]);
    setRoom("");
  };

  return (
    <div className="space-y-5">
      <Breadcrumb trail={[{ label: "Timetable", to: "/timetable" }, { label: "Create" }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Create Timetable</h1>
        <div className="flex gap-2">
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
          <Link to="/timetable" className="btn btn-ghost">Cancel</Link>
        </div>
      </div>

      <section className="card grid gap-3 sm:grid-cols-3">
        <input className="input h-11" placeholder="Timetable name" value={name} onChange={(e) => setName(e.target.value)} />
        <select className="input h-11" value={sessionId} onChange={(e) => setSessionId(e.target.value)}>
          <option value="">Select session</option>
          {sessions.map((s) => <option key={String(s.id)} value={String(s.id)}>{String(s.name)} {String(s.active_term ?? "")}</option>)}
        </select>
        <select className="input h-11" value={classId} onChange={(e) => setClassId(e.target.value)}>
          <option value="">Select class</option>
          {classes.map((c) => <option key={String(c.id)} value={String(c.id)}>{String(c.name)}</option>)}
        </select>

        <div className="flex gap-2">
          <input className="input h-11 flex-1" placeholder="Add day (e.g. MON)" value={newDay} onChange={(e) => setNewDay(e.target.value)} />
          <button type="button" className="btn btn-ghost" onClick={addDay}>+ Day</button>
        </div>
        <div className="flex gap-2">
          <input type="number" min={1} className="input h-11 flex-1" placeholder="Period #" value={newPeriod} onChange={(e) => setNewPeriod(e.target.value)} />
          <button type="button" className="btn btn-ghost" onClick={addPeriod}>+ Period</button>
        </div>
      </section>

      <form className="card grid gap-3 sm:grid-cols-5" onSubmit={addSlot}>
        <select className="input h-11" value={day} onChange={(e) => setDay(e.target.value)}>
          <option value="">Day</option>
          {days.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <select className="input h-11" value={period} onChange={(e) => setPeriod(e.target.value)}>
          <option value="">Period</option>
          {periods.map((p) => <option key={p} value={String(p)}>P{p}</option>)}
        </select>
        <select className="input h-11" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
          <option value="">Subject</option>
          {subjects.map((s) => <option key={String(s.id)} value={String(s.id)}>{String(s.name)}</option>)}
        </select>
        <select className="input h-11" value={teacherId} onChange={(e) => setTeacherId(e.target.value)}>
          <option value="">Teacher</option>
          {staff.map((t) => <option key={String(t.id)} value={String(t.id)}>{String(t.full_name ?? t.name)}</option>)}
        </select>
        <div className="flex gap-2">
          <input className="input h-11 flex-1" placeholder="Room" value={room} onChange={(e) => setRoom(e.target.value)} />
          <button type="submit" className="btn btn-primary"><Plus size={15} /></button>
        </div>
      </form>

      <section className="card overflow-x-auto p-0">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-[11px] uppercase text-slate-500">
              <th className="p-3">Day</th>
              <th className="p-3">Period</th>
              <th className="p-3">Subject</th>
              <th className="p-3">Teacher</th>
              <th className="p-3">Room</th>
              <th className="p-3" />
            </tr>
          </thead>
          <tbody>
            {!slots.length ? (
              <tr><td colSpan={6} className="p-6 text-center text-slate-500">No slots added yet.</td></tr>
            ) : slots.map((s) => (
              <tr key={s.id} className="border-t">
                <td className="p-3">{s.day}</td>
                <td className="p-3">P{s.period}</td>
                <td className="p-3 font-medium">{subjectMap.get(s.subjectId) || s.subjectId}</td>
                <td className="p-3">{staffMap.get(s.teacherId) || "—"}</td>
                <td className="p-3">{s.room || "—"}</td>
                <td className="p-3 text-right">
                  <button className="icon-btn text-red-600" onClick={() => setSlots((p) => p.filter((x) => x.id !== s.id))}>
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="flex justify-end gap-2">
        <button
          className="btn btn-primary"
          disabled={!classId || !sessionId || !slots.length}
          onClick={() => {
            toast("Connect POST /api/timetables to save slots");
            nav("/timetable");
          }}
        >
          Save Timetable ({slots.length})
        </button>
      </div>
    </div>
  );
}