import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Layers, Plus, RefreshCw, Search, Trash2 } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;

export default function ClassAllocation() {
  const toast = useToast();
  const [classes, setClasses] = useState<Row[]>([]);
  const [subjects, setSubjects] = useState<Row[]>([]);
  const [staff, setStaff] = useState<Row[]>([]);
  const [selectedClassId, setSelectedClassId] = useState("");
  const [loading, setLoading] = useState(true);

  const [className, setClassName] = useState("");
  const [arm, setArm] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [teacherSearch, setTeacherSearch] = useState("");
  const [assignments, setAssignments] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [cls, sub, stf] = await Promise.all([
        lmsApi.getClasses().catch(() => ({ classes: [] })),
        lmsApi.getSubjects().catch(() => ({ subjects: [] })),
        lmsApi.getStaff().catch(() => ({ staff: [] })),
      ]);
      const cRows = cls.classes ?? [];
      setClasses(cRows);
      setSubjects(sub.subjects ?? []);
      setStaff(stf.staff ?? []);
      if (!selectedClassId && cRows[0]?.id) setSelectedClassId(String(cRows[0].id));
    } finally {
      setLoading(false);
    }
  }, [selectedClassId]);

  useEffect(() => { void load(); }, [load]);

  const filteredTeachers = useMemo(() => {
    const q = teacherSearch.trim().toLowerCase();
    return staff.filter((t) => `${t.full_name ?? t.name ?? ""} ${t.email ?? ""}`.toLowerCase().includes(q));
  }, [staff, teacherSearch]);

  const createClass = (e: FormEvent) => {
    e.preventDefault();
    if (!className.trim()) return toast("Enter class name");
    toast("Connect POST /api/classes to persist classes");
    setClassName("");
    setArm("");
  };

  const createSubject = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedClassId || !subjectName.trim()) return toast("Select a class and enter subject name");
    toast("Connect POST /api/subjects to persist subjects");
    setSubjectName("");
  };

  return (
    <div className="space-y-5">
      <Breadcrumb trail={[{ label: "Class & Subject Allocation" }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Class & Subject Allocation</h1>
        <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
      </div>

      <form className="card grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end" onSubmit={createClass}>
        <input className="input h-11" placeholder="Class name (admin input)" value={className} onChange={(e) => setClassName(e.target.value)} />
        <input className="input h-11" placeholder="Arm (optional)" value={arm} onChange={(e) => setArm(e.target.value)} />
        <button className="btn btn-primary h-11" type="submit"><Plus size={15} /> Add Class</button>
      </form>

      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Layers size={16} className="text-brand" />
          <h2 className="font-semibold">Classes ({classes.length})</h2>
        </div>
        {loading ? (
          <div className="card text-sm text-slate-500">Loading…</div>
        ) : !classes.length ? (
          <div className="card text-sm text-slate-500">No classes configured yet.</div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {classes.map((c) => {
              const id = String(c.id ?? "");
              const active = id === selectedClassId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedClassId(id)}
                  className={`card text-left ${active ? "ring-2 ring-brand" : ""}`}
                >
                  <p className="font-semibold">{String(c.name ?? id)}</p>
                  {Boolean(c.arm) && <p className="text-xs text-slate-500">{String(c.arm)}</p>}
                </button>
              );
            })}
          </div>
        )}
      </section>

      <section className="card space-y-4">
        <h2 className="font-semibold">Subjects ({subjects.length})</h2>
        <form className="flex gap-2" onSubmit={createSubject}>
          <input className="input h-11 flex-1" placeholder="New subject name" value={subjectName} onChange={(e) => setSubjectName(e.target.value)} />
          <button className="btn btn-primary h-11" type="submit"><Plus size={15} /> Add</button>
        </form>

        <div className="divide-y">
          {subjects.map((s) => {
            const sid = String(s.id ?? "");
            return (
              <div key={sid} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
                <div>
                  <p className="font-medium">{String(s.name ?? sid)}</p>
                  {Boolean(s.code) && <p className="text-xs text-slate-400">{String(s.code)}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <select
                    className="input py-1.5 text-xs"
                    value={assignments[sid] ?? ""}
                    onChange={(e) => setAssignments((prev) => ({ ...prev, [sid]: e.target.value }))}
                  >
                    <option value="">Unassigned</option>
                    {filteredTeachers.map((t) => (
                      <option key={String(t.id)} value={String(t.id)}>{String(t.full_name ?? t.name ?? t.email)}</option>
                    ))}
                  </select>
                  <button className="icon-btn text-red-600" onClick={() => toast("Connect DELETE /api/subjects/:id")}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <label className="flex items-center gap-2 rounded-lg border px-3 py-2">
          <Search size={14} className="text-slate-400" />
          <input className="flex-1 bg-transparent text-xs outline-none" placeholder="Filter teachers…" value={teacherSearch} onChange={(e) => setTeacherSearch(e.target.value)} />
        </label>
      </section>
    </div>
  );
}