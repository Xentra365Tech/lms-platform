import { useCallback, useEffect, useState, type FormEvent } from "react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;
type SetupTab = "sessions" | "classes" | "subjects";

export default function AcademicSetup() {
  const toast = useToast();
  const [tab, setTab] = useState<SetupTab>("sessions");
  const [sessions, setSessions] = useState<Row[]>([]);
  const [classes, setClasses] = useState<Row[]>([]);
  const [subjects, setSubjects] = useState<Row[]>([]);

  const [sessionName, setSessionName] = useState("");
  const [activeTerm, setActiveTerm] = useState("First Term");
  const [className, setClassName] = useState("");
  const [wing, setWing] = useState("Senior");
  const [subjectCode, setSubjectCode] = useState("");
  const [subjectName, setSubjectName] = useState("");

  const refresh = useCallback(async () => {
    const [s, c] = await Promise.all([
      lmsApi.getSessions().catch(() => ({ sessions: [] })),
      lmsApi.getClasses().catch(() => ({ classes: [] })),
    ]);
    setSessions(s.sessions ?? []);
    setClasses(c.classes ?? []);
    const api = lmsApi as typeof lmsApi & { getSubjects?: () => Promise<{ subjects?: Row[] }> };
    if (typeof api.getSubjects === "function") {
      const sub = await api.getSubjects().catch(() => ({ subjects: [] }));
      setSubjects(sub.subjects ?? []);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  const onCreateSession = async (e: FormEvent) => {
    e.preventDefault();
    const api = lmsApi as typeof lmsApi & { createSession?: (p: Record<string, unknown>) => Promise<unknown> };
    if (!sessionName.trim()) return toast("Enter a session name");
    if (typeof api.createSession !== "function") return toast("Add createSession to lmsApi");
    await api.createSession({ name: sessionName.trim(), active_term: activeTerm, is_current: true });
    setSessionName("");
    toast("Session created");
    await refresh();
  };

  const onCreateClass = async (e: FormEvent) => {
    e.preventDefault();
    const api = lmsApi as typeof lmsApi & { createClass?: (p: Record<string, unknown>) => Promise<unknown> };
    if (!className.trim()) return toast("Enter a class name");
    if (typeof api.createClass !== "function") return toast("Add createClass to lmsApi");
    await api.createClass({ name: className.trim(), wing });
    setClassName("");
    toast("Class created");
    await refresh();
  };

  const onCreateSubject = async (e: FormEvent) => {
    e.preventDefault();
    const api = lmsApi as typeof lmsApi & { createSubject?: (p: Record<string, unknown>) => Promise<unknown> };
    if (!subjectCode.trim() || !subjectName.trim()) return toast("Enter code and subject name");
    if (typeof api.createSubject !== "function") return toast("Add createSubject to lmsApi");
    await api.createSubject({ code: subjectCode.trim().toUpperCase(), name: subjectName.trim(), wing });
    setSubjectCode("");
    setSubjectName("");
    toast("Subject created");
    await refresh();
  };

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Academic Setup" }]} />
      <h1 className="text-xl font-bold">Academic Essentials Setup</h1>

      <div className="flex gap-2">
        {(["sessions", "classes", "subjects"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${tab === t ? "bg-brand text-white" : "bg-slate-100 text-slate-700"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "sessions" && (
        <form onSubmit={(e) => void onCreateSession(e)} className="card flex flex-wrap gap-3">
          <input className="input flex-1 min-w-48" placeholder="Session (e.g. 2026/2027)" value={sessionName} onChange={(e) => setSessionName(e.target.value)} />
          <select className="input" value={activeTerm} onChange={(e) => setActiveTerm(e.target.value)}>
            <option>First Term</option>
            <option>Second Term</option>
            <option>Third Term</option>
          </select>
          <button className="btn btn-primary" type="submit">Add Session</button>
        </form>
      )}

      {tab === "classes" && (
        <form onSubmit={(e) => void onCreateClass(e)} className="card flex flex-wrap gap-3">
          <input className="input flex-1 min-w-48" placeholder="Class & arm (e.g. SSS 2A)" value={className} onChange={(e) => setClassName(e.target.value)} />
          <select className="input" value={wing} onChange={(e) => setWing(e.target.value)}>
            <option>Junior</option>
            <option>Senior</option>
          </select>
          <button className="btn btn-primary" type="submit">Add Class</button>
        </form>
      )}

      {tab === "subjects" && (
        <form onSubmit={(e) => void onCreateSubject(e)} className="card flex flex-wrap gap-3">
          <input className="input w-32" placeholder="Code (PHY)" value={subjectCode} onChange={(e) => setSubjectCode(e.target.value)} />
          <input className="input flex-1 min-w-48" placeholder="Subject name" value={subjectName} onChange={(e) => setSubjectName(e.target.value)} />
          <button className="btn btn-primary" type="submit">Add Subject</button>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="card space-y-1 text-sm">
          <p className="font-semibold">Sessions ({sessions.length})</p>
          {sessions.map((s) => <p key={String(s.id)} className="text-xs text-slate-600">{String(s.name)} — {String(s.active_term ?? "")}</p>)}
        </div>
        <div className="card space-y-1 text-sm">
          <p className="font-semibold">Classes ({classes.length})</p>
          {classes.map((c) => <p key={String(c.id)} className="text-xs text-slate-600">{String(c.name)}</p>)}
        </div>
        <div className="card space-y-1 text-sm">
          <p className="font-semibold">Subjects ({subjects.length})</p>
          {subjects.map((sub) => <p key={String(sub.id)} className="text-xs text-slate-600">{String(sub.code ?? "")} {String(sub.name)}</p>)}
        </div>
      </div>
    </div>
  );
}