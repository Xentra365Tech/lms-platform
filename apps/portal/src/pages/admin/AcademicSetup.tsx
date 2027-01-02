import { useCallback, useEffect, useState, type FormEvent } from "react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;
type SetupTab = "sessions" | "classes" | "subjects";

const SCHOOL_LEVELS = [
  "Creche / Nursery",
  "Primary",
  "Junior (JSS)",
  "Senior (SSS)",
] as const;

export default function AcademicSetup() {
  const toast = useToast();
  const [tab, setTab] = useState<SetupTab>("sessions");
  const [sessions, setSessions] = useState<Row[]>([]);
  const [classes, setClasses] = useState<Row[]>([]);
  const [subjects, setSubjects] = useState<Row[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const [sessionName, setSessionName] = useState("");
  const [currentTerm, setCurrentTerm] = useState("First Term");
  const [className, setClassName] = useState("");
  const [wing, setWing] = useState<string>("Senior (SSS)");
  const [subjectCode, setSubjectCode] = useState("");
  const [subjectName, setSubjectName] = useState("");

  const refresh = useCallback(async () => {
    const [sRes, cRes, subRes] = await Promise.allSettled([
      lmsApi.getSessions(),
      lmsApi.getClasses(),
      lmsApi.getSubjects(),
    ]);

    if (sRes.status === "fulfilled") setSessions(sRes.value.sessions ?? []);
    if (cRes.status === "fulfilled") setClasses(cRes.value.classes ?? []);
    if (subRes.status === "fulfilled") setSubjects(subRes.value.subjects ?? []);

    const firstFailure = [sRes, cRes, subRes].find(
      (r): r is PromiseRejectedResult => r.status === "rejected"
    );
    if (firstFailure) {
      toast(
        firstFailure.reason instanceof Error
          ? firstFailure.reason.message
          : "Failed to refresh academic setup data"
      );
    }
  }, [toast]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const onCreateSession = async (e: FormEvent) => {
    e.preventDefault();
    if (!sessionName.trim()) {
      toast("Enter a session name");
      return;
    }
    setSubmitting(true);
    try {
      await lmsApi.createSession({
        name: sessionName.trim(),
        active_term: currentTerm,
        is_current: true,
      });
      setSessionName("");
      toast("Session created");
      await refresh();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to create session");
    } finally {
      setSubmitting(false);
    }
  };

  const onCreateClass = async (e: FormEvent) => {
    e.preventDefault();
    if (!className.trim()) {
      toast("Enter a class name");
      return;
    }
    setSubmitting(true);
    try {
      await lmsApi.createClass({ name: className.trim(), wing });
      setClassName("");
      toast("Class created");
      await refresh();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to create class");
    } finally {
      setSubmitting(false);
    }
  };

  const onCreateSubject = async (e: FormEvent) => {
    e.preventDefault();
    if (!subjectCode.trim() || !subjectName.trim()) {
      toast("Enter code and subject name");
      return;
    }
    setSubmitting(true);
    try {
      await lmsApi.createSubject({
        code: subjectCode.trim().toUpperCase(),
        name: subjectName.trim(),
      });
      setSubjectCode("");
      setSubjectName("");
      toast("Subject created");
      await refresh();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to create subject");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Academic Setup" }]} />
      <h1 className="text-xl font-bold">Academic Essentials Setup</h1>

      <div className="flex gap-2">
        {(["sessions", "classes", "subjects"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
              tab === t ? "bg-brand text-white" : "bg-slate-100 text-slate-700"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "sessions" && (
        <form onSubmit={(e) => void onCreateSession(e)} className="card flex flex-wrap gap-3">
          <input
            className="input min-w-48 flex-1"
            placeholder="Session (e.g. 2026/2027)"
            value={sessionName}
            onChange={(e) => setSessionName(e.target.value)}
          />
          <select
            className="input"
            value={currentTerm}
            onChange={(e) => setCurrentTerm(e.target.value)}
          >
            <option>First Term</option>
            <option>Second Term</option>
            <option>Third Term</option>
          </select>
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? "Saving…" : "Add Session"}
          </button>
        </form>
      )}

      {tab === "classes" && (
        <form onSubmit={(e) => void onCreateClass(e)} className="card flex flex-wrap gap-3">
          <input
            className="input min-w-48 flex-1"
            placeholder="Class & arm (e.g. Nursery 2, Primary 4, JSS 1A, SS 1A)"
            value={className}
            onChange={(e) => setClassName(e.target.value)}
          />
          <select className="input" value={wing} onChange={(e) => setWing(e.target.value)}>
            {SCHOOL_LEVELS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? "Saving…" : "Add Class"}
          </button>
        </form>
      )}

      {tab === "subjects" && (
        <form onSubmit={(e) => void onCreateSubject(e)} className="card flex flex-wrap gap-3">
          <input
            className="input w-32"
            placeholder="Code (PHY)"
            value={subjectCode}
            onChange={(e) => setSubjectCode(e.target.value)}
          />
          <input
            className="input min-w-48 flex-1"
            placeholder="Subject name"
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
          />
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? "Saving…" : "Add Subject"}
          </button>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="card space-y-1 text-sm">
          <p className="font-semibold">Sessions ({sessions.length})</p>
          {sessions.map((s) => (
            <p key={String(s.id)} className="text-xs text-slate-600">
              {String(s.name)} — {String(s.current_term ?? s.active_term ?? "")}
            </p>
          ))}
        </div>
        <div className="card space-y-1 text-sm">
          <p className="font-semibold">Classes ({classes.length})</p>
          {classes.map((c) => (
            <p key={String(c.id)} className="text-xs text-slate-600">
              {String(c.name)} {c.wing ? `(${String(c.wing)})` : ""}
            </p>
          ))}
        </div>
        <div className="card space-y-1 text-sm">
          <p className="font-semibold">Subjects ({subjects.length})</p>
          {subjects.map((sub) => (
            <p key={String(sub.id)} className="text-xs text-slate-600">
              {String(sub.code ?? "")} {String(sub.name)}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}