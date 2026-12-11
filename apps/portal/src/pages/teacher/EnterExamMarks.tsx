import { useState } from "react";
import { Info, Search, Filter, ChevronDown, UserRound, AlertTriangle } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";

const INITIAL_STUDENTS = [
  { initials: "AT", name: "Adebayo, Temiloluwa", id: "EX-001", ca1: "18", ca2: "17", exam: "52" },
  { initials: "AZ", name: "Ahmed, Zainab", id: "EX-002", ca1: "16", ca2: "18", exam: "48" },
  { initials: "CC", name: "Chukwu, Chidera", id: "EX-003", ca1: "20", ca2: "19", exam: "56" },
  { initials: "DM", name: "Danjuma, Musa", id: "EX-004", ca1: "14", ca2: "15", exam: "42" },
  { initials: "EA", name: "Eze, Amara", id: "EX-005", ca1: "17", ca2: "16", exam: "50" },
  { initials: "IY", name: "Ibrahim, Yusuf", id: "EX-006", ca1: "15", ca2: "", exam: "" },
  { initials: "ON", name: "Okafor, Nneka", id: "EX-007", ca1: "19", ca2: "18", exam: "" },
  { initials: "OS", name: "Olawale, Samuel", id: "EX-008", ca1: "", ca2: "", exam: "" },
];

export default function EnterExamMarks() {
  const toast = useToast();
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [q, setQ] = useState("");
  const [onlyMissing, setOnlyMissing] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [meta, setMeta] = useState({
    session: "2026/2027",
    term: "Term 3",
    cls: "SSS 2",
    arm: "A",
    subject: "Mathematics",
  });

  const handleScoreChange = (id, field, raw, max) => {
    if (raw === "") {
      setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: "" } : s)));
      return;
    }
    const num = Number(raw);
    if (Number.isNaN(num) || num < 0 || num > max) return;
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: String(num) } : s)));
  };

  const getRowStats = (s) => {
    const filled = [s.ca1, s.ca2, s.exam].filter((v) => v !== "").length;
    const isComplete = filled === 3;
    const total = isComplete ? Number(s.ca1) + Number(s.ca2) + Number(s.exam) : null;
    return { filled, isComplete, total };
  };

  const completeCount = students.filter((s) => getRowStats(s).isComplete).length;
  const incompleteStudents = students.length - completeCount;
  const totalScoresEntered = students.reduce((acc, s) => acc + getRowStats(s).filled, 0);
  const totalScoresPossible = students.length * 3;
  const missingScoresCount = totalScoresPossible - totalScoresEntered;
  const progressPct = Math.round((totalScoresEntered / totalScoresPossible) * 100);

  const filtered = students.filter((s) => {
    const matchesSearch =
      !q ||
      s.name.toLowerCase().includes(q.toLowerCase()) ||
      s.id.toLowerCase().includes(q.toLowerCase());
    const matchesMissing = !onlyMissing || !getRowStats(s).isComplete;
    return matchesSearch && matchesMissing;
  });

  const canSubmit = missingScoresCount === 0 && !submitted;

  return (
    <div className="min-h-screen bg-slate-50">
      <TeacherBreadcrumb items={[
        { label: "Dashboard & Classroom Daily", to: "/teacher" },
        { label: "Assessments", to: "/teacher/gradebook" },
        { label: "Enter marks" },
      ]} />

      <div>
        {/* Title Row */}
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Enter CA / Exam Marks</h1>
            <p className="mt-1 text-sm text-slate-500">
              Record continuous assessment and exam scores, save your progress, and submit when complete.
            </p>
          </div>
          <div className="text-right">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-brand">
              <span className="size-2 rounded-full bg-brand" />
              {submitted ? "Submitted" : "Draft · Not submitted"}
            </div>
            <p className="mt-1 text-xs text-slate-400">Unsaved changes · Example only</p>
          </div>
        </div>

        {/* Class & assessment details */}
        <section className="mb-5 rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Class & assessment details</h2>
            <span className="text-xs text-slate-400">Example teaching context</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: "Academic session", key: "session", opts: ["2026/2027", "2025/2026"] },
              { label: "Term", key: "term", opts: ["Term 1", "Term 2", "Term 3"] },
              { label: "Class", key: "cls", opts: ["SSS 2", "SSS 1", "JSS 3"] },
              { label: "Arm", key: "arm", opts: ["A", "B", "Gold"] },
              { label: "Subject", key: "subject", opts: ["Mathematics", "Physics", "Chemistry"] },
            ].map((f) => (
              <label key={f.key} className="grid gap-1.5 text-sm font-medium">
                {f.label}
                <div className="relative">
                  <select
                    className="input h-11 w-full appearance-none pr-8"
                    value={meta[f.key]}
                    onChange={(e) => setMeta({ ...meta, [f.key]: e.target.value })}
                  >
                    {f.opts.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="pointer-events-none absolute right-3 top-3.5 text-slate-400" />
                </div>
              </label>
            ))}
          </div>

          <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <UserRound size={14} aria-hidden="true" /> Subject teacher: Ms. Ada Okafor · Senior Mathematics Department · {meta.cls}{meta.arm}
          </p>

          <div className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/80 px-4 py-2.5 text-xs text-indigo-700">
            <Info size={14} aria-hidden="true" /> School-configured scheme (example): CA 1 / 20 + CA 2 / 20 + Exam / 60 = 100. Actual assessment limits are set by your school.
          </div>
        </section>

        {/* Student marks */}
        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 p-5">
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="font-semibold">Student marks</h2>
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-bold text-brand">
                  EXAMPLE DATA
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">
                Illustrative names, IDs and scores only. No live student records or actual assessment rules are shown.
              </p>
            </div>
            <span className="text-sm font-medium text-slate-600">
              {completeCount} of {students.length} students complete
            </span>
          </div>

          {/* Search & filter bar */}
          <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 px-5 py-3.5">
            <label className="flex min-w-60 flex-1 max-w-xs items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500">
              <Search size={15} />
              <input
                className="flex-1 bg-transparent text-sm text-ink outline-none"
                placeholder="Search student name or ID"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </label>
            <button
              onClick={() => setOnlyMissing(!onlyMissing)}
              className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                onlyMissing
                  ? "border-brand bg-indigo-50 text-brand"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Filter size={13} /> Missing scores ({incompleteStudents})
            </button>
            <span className="ml-auto text-xs text-slate-400">
              {onlyMissing ? `Showing ${filtered.length} incomplete` : "Showing all students"}
            </span>
          </div>

          {/* Summary KPI strip */}
          <div className="grid gap-4 border-b border-slate-100 px-5 py-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs text-slate-500">Students</p>
              <p className="mt-0.5 text-2xl font-bold">
                {students.length} <span className="text-xs font-normal text-slate-400">in this roster</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Complete entries</p>
              <p className="mt-0.5 text-2xl font-bold">
                {completeCount} <span className="text-xs font-normal text-slate-400">of {students.length} students</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Missing scores</p>
              <p className="mt-0.5 text-2xl font-bold">
                {missingScoresCount}{" "}
                <span className="text-xs font-normal text-slate-400">across {incompleteStudents} students</span>
              </p>
            </div>
            <div className="flex flex-col justify-center">
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="text-slate-500">
                  {totalScoresEntered} of {totalScoresPossible} scores entered
                </span>
                <span className="font-semibold text-brand">{progressPct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          </div>

          <div className="border-b border-slate-100 bg-slate-50/70 px-5 py-2 text-xs text-slate-500">
            <Info size={14} aria-hidden="true" /> Allowed ranges: CA 1 and CA 2: 0–20 each · Exam: 0–60. Out-of-range scores must be corrected before submission.
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-190 border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  <th className="py-3 pl-5 text-left">STUDENT / ID</th>
                  <th className="py-3 text-center">CA 1 / 20</th>
                  <th className="py-3 text-center">CA 2 / 20</th>
                  <th className="py-3 text-center">Exam / 60</th>
                  <th className="py-3 text-center">Total / 100</th>
                  <th className="py-3 pr-5 text-left">ENTRY STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((s) => {
                  const { filled, isComplete, total } = getRowStats(s);
                  return (
                    <tr key={s.id} className="hover:bg-slate-50/60">
                      <td className="py-3.5 pl-5">
                        <div className="flex items-center gap-3">
                          <span className="grid size-9 flex-none place-items-center rounded-full bg-indigo-100 text-xs font-bold text-brand">
                            {s.initials}
                          </span>
                          <div>
                            <p className="font-semibold text-ink">{s.name}</p>
                            <p className="text-xs text-slate-400">{s.id}</p>
                          </div>
                        </div>
                      </td>
                      {[
                        { key: "ca1", max: 20 },
                        { key: "ca2", max: 20 },
                        { key: "exam", max: 60 },
                      ].map((col) => (
                        <td key={col.key} className="py-3.5 text-center">
                          <input
                            type="number"
                            min={0}
                            max={col.max}
                            value={s[col.key]}
                            onChange={(e) => handleScoreChange(s.id, col.key, e.target.value, col.max)}
                            className="h-9 w-20 rounded-lg border border-slate-200 bg-slate-50 text-center font-semibold text-ink outline-none focus:border-brand focus:bg-white"
                          />
                        </td>
                      ))}
                      <td className="py-3.5 text-center">
                        {isComplete ? (
                          <span className="font-bold text-ink">{total} / 100</span>
                        ) : (
                          <div className="leading-tight">
                            <p className="font-bold text-slate-400">—</p>
                            <p className="text-[11px] text-slate-400">Incomplete</p>
                          </div>
                        )}
                      </td>
                      <td className="py-3.5 pr-5">
                        {isComplete ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-600">
                            <span className="size-1.5 rounded-full bg-green-500" /> Complete
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-500">
                            <span className="size-1.5 rounded-full bg-orange-500" /> {filled} of 3 entered
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-5 py-3 text-xs text-slate-400">
            <span>Showing all {students.length} example students</span>
            <span>Blank = unentered, not zero. Totals appear only when all 3 scores are entered.</span>
          </div>
        </section>

        {/* Warning */}
        {missingScoresCount > 0 && (
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3">
            <AlertTriangle className="mt-0.5 text-orange-500" size={14} aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-orange-800">
                {missingScoresCount} required scores are missing across {incompleteStudents} students
              </p>
              <p className="text-xs text-orange-600">
                Complete all CA 1, CA 2 and Exam entries before submitting. Use the missing-scores filter to find incomplete students.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 border-t border-slate-200 bg-white px-6 py-4 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">
              {meta.subject} · {meta.cls}{meta.arm} · {meta.term}
            </p>
            <p className="text-xs text-slate-500">
              Save draft preserves entered scores and blank fields. Drafts are not submitted marks.
            </p>
          </div>
          <div className="flex gap-2.5">
            <button className="btn btn-primary text-sm" onClick={() => toast("Draft marks saved!")}>
              Save draft
            </button>
            <button
              disabled={!canSubmit}
              onClick={() => {
                setSubmitted(true);
                toast("Marks submitted successfully!");
              }}
              className={`btn text-sm ${
                canSubmit ? "btn-primary" : "cursor-not-allowed bg-slate-200 text-slate-400"
              }`}
            >
              {submitted ? "✓ Marks submitted" : "Submit marks"}
            </button>
          </div>
        </div>
        {!canSubmit && (
          <p className="mt-1.5 text-right text-xs text-slate-400">
            Submit marks is unavailable while required scores are missing.
          </p>
        )}
      </div>
    </div>
  );
}