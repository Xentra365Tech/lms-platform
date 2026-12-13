import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronRight, Search, Sparkles, Download, Plus, ChevronLeft,
  ZoomIn, ZoomOut, RotateCw, CheckCircle2, FileText, TrendingUp, Clock3,
  Globe2, ShieldCheck, MessageSquare, Scale, Calculator, Cloud, Undo2,
} from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";

const ASSIGNMENTS = [
  {
    id: "q-set-3",
    badge: "ACTIVE WINDOW",
    badgeTone: "bg-indigo-100 text-brand",
    maxLabel: "MAX 20 MARKS",
    title: "Quadratic Equations Problem Set #3",
    sub: "Mathematics • SSS 2 A–D",
    due: "Due: Friday, 09 Oct 2026 at 11:59 PM (In 2 Days)",
    progressText: "32 / 80 Turned In (40%)",
    progressPct: 40,
    rightStat: "14 Graded",
  },
  {
    id: "phys-lab-1",
    badge: "GRADING REQUIRED",
    badgeTone: "bg-indigo-600 text-white",
    activeTag: "ACTIVE WORKSPACE",
    maxLabel: "MAX 30 MARKS",
    title: "Physics Lab Report #1: Projectile Motion",
    sub: "Physics • SSS 2A",
    due: "Deadline Passed: Yesterday, 06 Oct 2026",
    progressText: "38 / 42 Turned In (90.4%)",
    progressPct: 90.4,
    rightStat: "28 Ungraded",
    rightWarn: true,
    footLeft: "10 GRADED",
    footRight: "4 ABSENT / UNCOMMITTED",
    selected: true,
  },
  {
    id: "alg-ineq",
    badge: "ALL GRADED & PUBLISHED",
    badgeTone: "bg-slate-100 text-slate-600",
    maxLabel: "MAX 15 MARKS",
    title: "Algebraic Inequalities Practice Work",
    sub: "Mathematics • JSS 3A",
    due: "Closed 28 Sep 2026 • Scores Synced to CA Register",
    progressText: "34 / 34 Turned In",
    progressPct: 100,
    rightStat: "100% Evaluated",
  },
  {
    id: "sim-eq-2",
    badge: "SCHEDULED DRAFT",
    badgeTone: "bg-slate-100 text-slate-600",
    maxLabel: "MAX 25 MARKS",
    title: "Simultaneous Equations Worksheet #2",
    sub: "Mathematics • SSS 2A",
    due: "Publishes Automatically: Mon 12 Oct, 08:00 AM",
    progressText: "",
    progressPct: 0,
    rightStat: "",
  },
];

const SUBMISSIONS = [
  {
    initials: "AS",
    name: "Adebayo Samuel",
    roll: "ROLL #01",
    meta: "SSS 2 Gold • Admission No: MIS/2024/0142",
    submittedAt: "On-Time • 06 Oct, 04:15 PM",
    similarity: "AI: 4% • Similarity: 6% (Safe)",
    file: "Adebayo_Lab1.pdf",
    docTitle: "Physics_LabReport_ProjectileMotion.pdf",
    r1: 9,
    r2: 9,
    r3: 8,
    feedback:
      "Excellent graph plotting and accurate experimental data handling, Samuel. Your trajectory derivations are solid and mathematically defensible. Ensure you explicitly discuss air resistance and aerodynamic drag in your error analysis for future lab reports.",
  },
  {
    initials: "OC",
    name: "Okonkwo Chidimma",
    roll: "ROLL #02",
    meta: "SSS 2 Gold • Admission No: MIS/2024/0188",
    submittedAt: "On-Time • 06 Oct, 03:40 PM",
    similarity: "AI: 2% • Similarity: 4% (Safe)",
    file: "Chidimma_Lab1.pdf",
    docTitle: "Physics_LabReport_Chidimma.pdf",
    r1: 9,
    r2: 8,
    r3: 9,
    feedback:
      "Clear experimental structure and clean tabulation. Work on labeling axis units more prominently on your secondary plots.",
  },
];

export default function AssignmentHomeworkPortal() {
  const toast = useToast();
  const nav = useNavigate();
  const [selectedTask, setSelectedTask] = useState("phys-lab-1");
  const [statusTab, setStatusTab] = useState("Active Assignments");
  const [filterText, setFilterText] = useState("");
  const [studentIdx, setStudentIdx] = useState(0);
  const [zoom, setZoom] = useState(100);

  const currentStudent = SUBMISSIONS[studentIdx % SUBMISSIONS.length];
  const [scores, setScores] = useState({ r1: currentStudent.r1, r2: currentStudent.r2, r3: currentStudent.r3 });
  const [feedback, setFeedback] = useState(currentStudent.feedback);

  const selectStudentByIndex = (nextIdx) => {
    const wrapped = (nextIdx + SUBMISSIONS.length) % SUBMISSIONS.length;
    setStudentIdx(wrapped);
    const s = SUBMISSIONS[wrapped];
    setScores({ r1: s.r1, r2: s.r2, r3: s.r3 });
    setFeedback(s.feedback);
  };

  const totalMarks = Number(scores.r1 || 0) + Number(scores.r2 || 0) + Number(scores.r3 || 0);
  const pct = ((totalMarks / 30) * 100).toFixed(1);

  return (
    <div className="-m-4 sm:-m-6">
      <TeacherBreadcrumb items={[{ label: "Student Engagement & Behavioral" }, { label: "Assignment & Homework Portal" }]} />

      <div className="min-h-screen bg-indigo-50/50 p-4 sm:p-6">
        {/* Top Title & Actions */}
        <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Assignment & Homework Portal</h1>
            <p className="mt-1 text-sm text-slate-500">
              Post homework tasks, attach reference resources, set submission deadlines, and evaluate online student submissions with rich feedback.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button className="btn btn-ghost text-sm" onClick={() => toast("Opening Plagiarism & AI settings...")}>
              <Sparkles size={14} /> Plagiarism & AI Settings
            </button>
            <button className="btn btn-ghost text-sm" onClick={() => toast("Exporting assignment scores...")}>
              <Download size={14} /> Export Scores
            </button>
            <button className="btn btn-primary text-sm" onClick={() => nav("/teacher/assignments/create")}>
              <Plus size={14} /> Create New Assignment
            </button>
          </div>
        </div>

        {/* Context & Status Pills */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <select className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold outline-none">
              <option>Mathematics — SSS 2 (A–D)</option>
              <option>Physics — SSS 2A</option>
            </select>
            <select className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold outline-none">
              <option>2026/2027 Session • Term 1</option>
            </select>
            <span className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
              TOTAL STUDENTS ENROLLED: 83
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl bg-white p-1 shadow-xs">
            {[
              { label: "Active Assignments", count: "6", dot: true },
              { label: "Grading Queue", count: "28" },
              { label: "Archived Tasks", count: "14" },
            ].map((t) => (
              <button
                key={t.label}
                onClick={() => setStatusTab(t.label)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  statusTab === t.label ? "bg-brand text-white" : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {t.label}
                {t.count && (
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                      statusTab === t.label ? "bg-white/20 text-white" : "bg-indigo-50 text-brand"
                    }`}
                  >
                    {t.count}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Summary Stat Cards */}
        <div className="mb-5 grid gap-4 lg:grid-cols-3">
          <div className="card">
            <div className="flex items-center justify-between">
              <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-bold uppercase text-brand">
                • ACTION REQUIRED
              </span>
              <span className="grid size-8 place-items-center rounded-lg bg-indigo-50 text-brand">
                <FileText size={16} />
              </span>
            </div>
            <p className="mt-2 text-2xl font-bold">28 Submissions</p>
            <p className="text-xs text-slate-500">Ready for evaluation & scoring</p>
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs">
              <span className="inline-flex items-center gap-1 text-slate-500"><Clock3 size={13} aria-hidden="true" /> Physics Lab Report #1 (Closed Yesterday)</span>
              <button
                className="font-semibold text-brand hover:underline"
                onClick={() => setSelectedTask("phys-lab-1")}
              >
                Inspect Queue
              </button>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                ON-TIME SUBMISSIONS
              </span>
              <span className="grid size-8 place-items-center rounded-lg bg-indigo-50 text-brand">
                <CheckCircle2 size={16} />
              </span>
            </div>
            <p className="mt-2 text-2xl font-bold">91.4% Turn-in Rate</p>
            <p className="text-xs text-slate-500">76 of 83 active students turned in</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-brand" style={{ width: "91.4%" }} />
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px]">
              <span className="font-semibold text-brand">↗ +3.2% vs Term Average</span>
              <span className="text-slate-400">7 Outstanding</span>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                TERM 1 PERFORMANCE
              </span>
              <span className="grid size-8 place-items-center rounded-lg bg-indigo-50 text-brand">
                <TrendingUp size={17} aria-hidden="true" />
              </span>
            </div>
            <p className="mt-2 text-2xl font-bold">78.2 / 100</p>
            <p className="text-xs text-slate-500">Average across 4 evaluated tasks</p>
            <div className="mt-3 flex items-end gap-1 pt-1">
              {[45, 62, 58, 78, 84, 70, 92, 66, 80, 75].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t bg-indigo-200"
                  style={{ height: `${Math.max(12, Math.round(h / 4))}px` }}
                />
              ))}
            </div>
            <div className="mt-1.5 flex justify-between text-[10px] text-slate-400">
              <span>Distribution:</span>
              <span>
                MAX: <b className="text-ink">96%</b> • MIN: <b className="text-ink">52%</b>
              </span>
            </div>
          </div>
        </div>

        {/* Split Workspace: Left Assignment Queue + Right Grading Canvas */}
        <div className="grid gap-5 xl:grid-cols-[360px_minmax(0,1fr)]">
          {/* Left Queue */}
          <aside className="rounded-2xl bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold">Posted Assignments</h2>
                <p className="text-xs text-slate-400">Class queue • 4 active items</p>
              </div>
              <button
                className="text-xs font-semibold text-brand hover:underline"
                onClick={() => nav("/teacher/assignments/create")}
              >
                + New Task
              </button>
            </div>

            <label className="mb-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500">
              <Search size={14} />
              <input
                className="flex-1 bg-transparent text-xs text-ink outline-none"
                placeholder="Filter assignments by title or class..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
              />
            </label>

            <div className="space-y-2.5">
              {ASSIGNMENTS.filter(
                (a) => !filterText || a.title.toLowerCase().includes(filterText.toLowerCase())
              ).map((a) => {
                const isSel = selectedTask === a.id;
                return (
                  <div
                    key={a.id}
                    onClick={() => setSelectedTask(a.id)}
                    className={`cursor-pointer rounded-xl border p-3.5 transition-all ${
                      isSel
                        ? "border-2 border-brand bg-indigo-50/40"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1">
                      <div className="flex items-center gap-1.5">
                        <span className={`rounded px-2 py-0.5 text-[9px] font-bold uppercase ${a.badgeTone}`}>
                          {a.badge}
                        </span>
                        {a.activeTag && (
                          <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-[9px] font-bold text-brand">
                            {a.activeTag}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-bold text-slate-400">{a.maxLabel}</span>
                    </div>

                    <p className="text-xs font-bold text-ink">{a.title}</p>
                    <p className="text-[11px] text-slate-500">{a.sub}</p>
                    <p className="mt-1.5 text-[11px] text-slate-400">{a.due}</p>

                    {a.progressText && (
                      <>
                        <div className="mt-2.5 flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-ink">{a.progressText}</span>
                          <span className={a.rightWarn ? "font-bold text-brand" : "text-slate-500"}>
                            {a.rightStat}
                          </span>
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                          <div
                            className="h-full rounded-full bg-brand"
                            style={{ width: `${a.progressPct}%` }}
                          />
                        </div>
                      </>
                    )}

                    {(a.footLeft || a.footRight) && (
                      <div className="mt-2 flex items-center justify-between text-[10px] font-bold">
                        <span className="text-slate-500">{a.footLeft}</span>
                        <span className="text-brand">{a.footRight}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[10px] text-slate-400">
              <span className="inline-flex items-center gap-1"><Globe2 size={13} aria-hidden="true" /> WAEC / Cambridge Curriculum Aligned</span>
              <span>SEC-ID: W8-MATH-71</span>
            </div>
          </aside>

          {/* Right Grading Workspace */}
          <div className="min-w-0 space-y-4">
            {/* Student Switcher Bar */}
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-indigo-100 text-xs font-bold text-brand">
                    {currentStudent.initials}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-ink">{currentStudent.name}</p>
                      <span className="rounded bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-brand">
                        {currentStudent.roll}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">{currentStudent.meta}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">Student {studentIdx + 1} of 38</span>
                  <button className="icon-btn" onClick={() => selectStudentByIndex(studentIdx - 1)}>
                    <ChevronLeft size={14} />
                  </button>
                  <button className="icon-btn" onClick={() => selectStudentByIndex(studentIdx + 1)}>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
                <span className="text-slate-600">
                  <Clock3 size={13} aria-hidden="true" /> SUBMISSION AUDIT: <b className="text-brand">{currentStudent.submittedAt}</b>
                </span>
                <span className="rounded-full bg-indigo-50 px-3 py-1 font-semibold text-brand">
                  <ShieldCheck size={13} aria-hidden="true" /> ACADEMIC INTEGRITY: {currentStudent.similarity}
                </span>
                <button
                  className="rounded-lg border border-slate-200 px-2.5 py-1 font-semibold text-brand hover:bg-slate-50"
                  onClick={() => toast(`Opening ${currentStudent.file}...`)}
                >
                  <FileText size={13} aria-hidden="true" /> {currentStudent.file} ↗
                </button>
              </div>
            </div>

            {/* Document Preview Canvas */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-ink">Document Canvas:</span>
                  <span className="text-slate-500">{currentStudent.docTitle}</span>
                  <span className="text-slate-400">Page 1 of 4</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                  <button className="icon-btn" onClick={() => setZoom((z) => Math.max(80, z - 10))}>
                    <ZoomOut size={13} />
                  </button>
                  <span className="font-semibold">{zoom}%</span>
                  <button className="icon-btn" onClick={() => setZoom((z) => Math.min(130, z + 10))}>
                    <ZoomIn size={13} />
                  </button>
                  <button className="icon-btn" onClick={() => toast("Rotated page view")}>
                    <RotateCw size={13} />
                  </button>
                </div>
              </div>

              <div className="bg-slate-100/80 p-5">
                <div
                  className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
                  style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top center" }}
                >
                  <div className="border-b border-slate-200 pb-3 text-center">
                    <p className="text-xs font-extrabold tracking-wide text-ink">
                      EXPERIMENT #1: INVESTIGATION OF PROJECTILE TRAJECTORY AT VARIED LAUNCH ANGLES
                    </p>
                    <p className="mt-1 text-[10px] text-slate-500">
                      Author: {currentStudent.name} • Partner: Okafor Chinedu • Class: SSS 2 Gold • Date: October 06, 2026
                    </p>
                  </div>

                  <h3 className="mt-4 text-xs font-bold text-ink">1. Objective & Theoretical Framework</h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                    The objective was to quantify the horizontal range R of a launched steel sphere at initial velocity v₀ = 4.25 m/s across launch inclinations θ ∈ {"{15°, 30°, 45°, 60°}"} under ideal kinematic assumptions neglecting aerodynamic shear drag.
                  </p>
                  <p className="mt-1.5 text-center font-mono text-[10px] text-brand">
                    R(θ) = (v₀² · sin(2θ)) / g , g = 9.81 m/s²
                  </p>

                  <h3 className="mt-4 text-xs font-bold text-ink">2. Experimental Data Records</h3>
                  <div className="overflow-x-auto">
                    <table className="mt-1.5 w-full min-w-[480px] border-collapse text-[10px]">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-left text-slate-500">
                          <th className="py-1.5 px-2">ANGLE (θ)</th>
                          <th className="py-1.5 px-2">TRIAL 1 (M)</th>
                          <th className="py-1.5 px-2">TRIAL 2 (M)</th>
                          <th className="py-1.5 px-2">TRIAL 3 (M)</th>
                          <th className="py-1.5 px-2">MEAN RANGE (M)</th>
                          <th className="py-1.5 px-2">THEORETICAL R (M)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[
                          ["15°", "0.91", "0.93", "0.92", "0.920", "0.921"],
                          ["30°", "1.57", "1.60", "1.58", "1.583", "1.595"],
                          ["45° (Max)", "1.83", "1.85", "1.84", "1.840", "1.841"],
                          ["60°", "1.56", "1.58", "1.57", "1.570", "1.595"],
                        ].map((row, i) => (
                          <tr key={i}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`py-1.5 px-2 ${ci === 4 ? "font-bold text-brand" : "text-slate-700"}`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/60 p-3">
                    <p className="flex items-center gap-1 text-[10px] font-bold text-brand"><MessageSquare size={12} aria-hidden="true" /> MR. ADEYEMI NOTE:</p>
                    <p className="mt-0.5 text-[11px] italic text-slate-700">
                      “Remarkable precision in photogate alignment. The correlation to theoretical parabola exceeds 98%.”
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Grading Criteria & Rubric */}
            <section className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-1.5 text-sm font-bold"><Scale size={15} aria-hidden="true" /> Grading Criteria & Mark Breakdown</h2>
                <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  STAN-NELAP EVALUATION RUBRIC
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    key: "r1",
                    title: "1. Experimental Setup & Data Tabulation",
                    desc: "Accurate raw trials, unit compliance, photogate alignment records.",
                  },
                  {
                    key: "r2",
                    title: "2. Mathematical Derivations & Trajectory Graphing",
                    desc: "Parabolic regression fitting, slope calculation, vector analysis.",
                  },
                  {
                    key: "r3",
                    title: "3. Conclusion, Scientific Reasoning & Error Bounds",
                    desc: "Evaluation of aerodynamic drag, systematic error identification.",
                  },
                ].map((c) => (
                  <div
                    key={c.key}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
                  >
                    <div>
                      <p className="text-xs font-bold text-ink">{c.title}</p>
                      <p className="text-xs text-slate-500">{c.desc}</p>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="text-[10px] font-bold uppercase text-slate-400">SCORE:</span>
                      <input
                        type="number"
                        min={0}
                        max={10}
                        value={scores[c.key]}
                        onChange={(e) =>
                          setScores({ ...scores, [c.key]: Math.max(0, Math.min(10, Number(e.target.value) || 0)) })
                        }
                        className="h-9 w-14 rounded-lg border border-slate-200 bg-white text-center text-sm font-bold text-ink outline-none focus:border-brand"
                      />
                      <span className="font-semibold text-slate-400">/10</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1.5 text-sm font-bold text-ink"><Calculator size={15} aria-hidden="true" /> Computed Evaluation Sum</span>
                  <span className="rounded bg-brand px-2 py-0.5 text-[10px] font-bold text-white">
                    GRADE: A (EXCELLENT)
                  </span>
                </div>
                <p className="text-base font-extrabold text-brand">
                  {totalMarks} <span className="text-xs font-semibold text-slate-500">/ 30 Marks ({pct}%)</span>
                </p>
              </div>
            </section>

            {/* Constructive Feedback */}
            <section className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="flex items-center gap-1.5 text-sm font-bold"><MessageSquare size={15} aria-hidden="true" /> Constructive Feedback to Student</h2>
                <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  VISIBLE IN STUDENT & PARENT LMS PORTAL
                </span>
              </div>
              <textarea
                rows={3}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="input w-full resize-none py-2.5 text-xs leading-relaxed"
              />
            </section>

            {/* Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-sm">
              <span className="flex items-center gap-1 text-xs text-slate-400"><Cloud size={13} aria-hidden="true" /> Draft auto-saved 1 min ago • Sync verified</span>
              <div className="flex gap-2.5">
                <button
                  className="btn btn-ghost text-xs"
                  onClick={() => toast(`Returned ${currentStudent.name}'s lab report for revision`)}
                >
                  <Undo2 size={14} aria-hidden="true" /> Return for Revision
                </button>
                <button
                  className="btn btn-primary text-xs"
                  onClick={() => toast(`Released ${totalMarks}/30 grade to portal for ${currentStudent.name}!`)}
                >
                  ✓ Release Grade to Portal
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}