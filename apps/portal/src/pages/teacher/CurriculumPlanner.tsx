import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search, Upload, BookOpen, ShieldCheck, Paperclip, FileText, Presentation, Globe2,
  ClipboardCheck, Printer, Copy, Maximize, UsersRound, CalendarDays, Timer,
  Target, Wrench, FolderOpen, ClipboardList, Cloud, type LucideIcon,
} from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";

const WEEKS = [
  { n: "WEEK 01", status: "APPROVED", statusDate: "12 SEP", name: "Number Bases & Modular Arithmetic", desc: "Base conversion techniques, modulo..." },
  { n: "WEEK 02", status: "APPROVED", statusDate: "19 SEP", name: "Indices, Logarithms & Exponentials", desc: "Laws of indices, change of base in logarithms." },
  { n: "WEEK 03", status: "APPROVED", statusDate: "26 SEP", name: "Polynomials: Remainder & Factors", desc: "Synthetic division, remainder theorem, factor…" },
  { n: "WEEK 04", status: "APPROVED", statusDate: "03 OCT", name: "Simultaneous Linear & Quadratic", desc: "Substitution methods for mixed…" },
  {
    n: "WEEK 05 • CURRENT",
    status: "CURRENT",
    name: "Quadratic Equations: Factorization & Completing Square",
    desc: "General forms, leading coefficient reduction, geometrical squares derivation, and homework drill #4.",
    extra: "3 Periods  •  135 Mins  •  3 Attachments",
  },
  { n: "WEEK 06", status: "AWAITING REVIEW", name: "The Quadratic Formula & Discriminants", desc: "Derivation of formula from completing square." },
  { n: "WEEK 07", status: "DRAFT", name: "Graphing Parabolic Functions & Roots", desc: "Vertex coordinates, line of symmetry, x-…" },
];

const INITIAL_AIDS = [
  "Graphing Boards & Metric Rulers",
  "GeoGebra Interactive Parabola Simulation",
  "Printable Practice Worksheet #4 (Quadratic Drill)",
  "Smart Board Overhead Projector",
];

const PHASES = [
  {
    label: "Phase 1: Set Induction & Prior Knowledge",
    color: "text-brand",
    time: "15 MINS",
    content: "Begin with a recall drill on expanding linear binomials ",
    formula: "(x + p)(x + q)",
    rest: ". Display high-definition architectural imagery of parabolic cable suspensions and launch arc physics to contextualize why parabolas emerge in physical modeling.",
  },
  {
    label: "Phase 2: Teacher Modeling & Derivation",
    color: "text-brand",
    time: "35 MINS",
    content: "Walk the class through transforming general form to vertex form by completing the square. Emphasize dividing through by leading coefficient ",
    formula: "a",
    rest: " :",
    subNote: "Illustrate geometrically on the whiteboard using square tiles and split rectangles to ground algebraic manipulation in physical spatial area.",
  },
  {
    label: "Phase 3: Guided Practice & Paired Activity",
    color: "text-brand",
    time: "45 MINS",
    content: "Distribute quadratic challenge cards. Students work in paired sets at graphing boards. Teacher circulates systematically between desks to diagnose recurring errors: sign flipping on the constant term, and failure to square the denominator when balancing.",
  },
  {
    label: "Phase 4: Summary & Plenary Synthesis",
    color: "text-brand",
    time: "20 MINS",
    content: "Call on selected student representatives from Diamond and Gold arms to write their solutions to ",
    formula: "2x² + 5x − 3 = 0",
    rest: ". Consolidate when completing the square provides exact radical solutions versus when simple factoring stalls.",
  },
];

const FILES: { icon: LucideIcon; name: string; size: string; tag: string; action: string }[] = [
  { icon: FileText, name: "SSS2_Maths_Quadratic_Wo…", size: "1.2 MB • Uploaded 04 Oct", tag: "CLASS DRILL", action: "Download ↓" },
  { icon: Presentation, name: "Quadratic_Equations_Comp…", size: "4.5 MB • Slides Deck", tag: "INTERACTIVE DECK", action: "Preview" },
  { icon: Globe2, name: "GeoGebra: Parabola Parameter Ex…", size: "Web Interactive Applet", tag: "SIMULATION", action: "Open Link ↗" },
];

export default function CurriculumPlanning() {
  const toast = useToast();
  const nav = useNavigate();
  const [activeWeek, setActiveWeek] = useState(4);
  const [weekFilter, setWeekFilter] = useState("All Weeks (1–12)");
  const [q, setQ] = useState("");
  const [aids, setAids] = useState(INITIAL_AIDS);

  return (
    <div className="-m-4 sm:-m-6">
      <TeacherBreadcrumb items={[{ label: "Academic & Curriculum Planning" }, { label: "Curriculum Planner" }]} />

      {/* Title Row */}
      <div className="bg-white px-6 py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-xl font-bold">Syllabus, Scheme of Work & Lesson Planner</h1>
              <span className="rounded-full bg-indigo-100 px-3 py-0.5 text-[11px] font-bold text-brand">
                SENIOR SECONDARY (SSS)
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Draft weekly lesson notes, map topics against term schemes of work, attach learning resources, and track syllabus coverage progress.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button className="btn btn-ghost text-sm" onClick={() => toast("Submitting lesson note for HOD approval...")}>
              <ClipboardCheck size={14} aria-hidden="true" /> Submit for Approval
            </button>
            <button className="btn btn-ghost text-sm" onClick={() => toast("Opening scheme uploader...")}>
              <Upload size={14} /> Upload Scheme
            </button>
            <button className="btn btn-primary text-sm" onClick={() => nav("/teacher/create-lesson-note")}>
              + Create Lesson Note
            </button>
          </div>
        </div>
      </div>

      {/* Lavender Filter Strip + KPI Row */}
      <div className="bg-indigo-50/70 px-6 pt-4 pb-5">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          {[
            ["SESSION / TERM", "2026/2027 Session – Term 1"],
            ["SUBJECT & CLASS", "Mathematics — SSS 2 (A & B)"],
            ["MODULE FOCUS", "Module 4: Quadratic Equations & Parabolas"],
          ].map(([l, v]) => (
            <div key={l} className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 shadow-xs">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{l}</p>
              <p className="text-xs font-semibold text-ink">{v}</p>
            </div>
          ))}
          <div className="ml-auto flex flex-wrap gap-1 rounded-xl bg-white p-1 shadow-xs">
            {["All Weeks (1–12)", "Approved Notes", "Pending Review", "Drafts"].map((t) => (
              <button
                key={t}
                onClick={() => setWeekFilter(t)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  weekFilter === t ? "bg-indigo-50 font-semibold text-brand" : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Stat Cards */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">CURRICULUM PACE</p>
                <p className="mt-1 text-2xl font-bold">68% Syllabus Covered</p>
              </div>
              <span className="grid size-8 place-items-center rounded-lg bg-indigo-50 text-brand">
                <BookOpen size={16} />
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-slate-500">8 of 12 Topics Completed</span>
              <span className="font-semibold text-brand">On Track (Mid-Term)</span>
            </div>
            {/* 12-segment progress bar */}
            <div className="mt-2 grid grid-cols-12 gap-1">
              {Array.from({ length: 12 }).map((_, idx) => (
                <span key={idx} className={`h-1.5 rounded-full ${idx < 8 ? "bg-brand" : "bg-slate-200"}`} />
              ))}
            </div>
          </div>

          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">QUALITY ASSURANCE</p>
                <p className="mt-1 text-2xl font-bold">Week 6 & 7 Approved</p>
              </div>
              <span className="grid size-8 place-items-center rounded-lg bg-indigo-50 text-brand">
                <ShieldCheck size={16} />
              </span>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>Reviewed by Dr. Femi Alabi (HOD) • Verified 04 Oct</span>
              <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-bold text-brand">
                HOD VERIFIED
              </span>
            </div>
          </div>

          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">REPOSITORY SYNC</p>
                <p className="mt-1 text-2xl font-bold">14 Digital Resources</p>
              </div>
              <span className="grid size-8 place-items-center rounded-lg bg-indigo-50 text-brand">
                <Paperclip size={16} />
              </span>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-500">PDF Worksheets, GeoGebra, Slides</span>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-700">
                2.4 GB SYNCED
              </span>
            </div>
          </div>
        </div>

        {/* Main 2-column content */}
        <div className="mt-5 grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
          {/* Left: Term Scheme */}
          <aside className="rounded-2xl bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Term Scheme (12 Weeks)</h2>
              <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white">
                WK 5 OF 12 ACTIVE
              </span>
            </div>

            <label className="mb-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500">
              <Search size={14} />
              <input
                className="flex-1 bg-transparent text-xs outline-none"
                placeholder="Search week, topic, or sub-theme…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </label>

            <div className="space-y-2">
              {WEEKS.filter((w) => !q || w.name.toLowerCase().includes(q.toLowerCase())).map((w, i) => (
                <button
                  key={i}
                  onClick={() => setActiveWeek(i)}
                  className={`w-full rounded-xl p-3 text-left transition-all ${
                    i === activeWeek
                      ? "border-2 border-brand bg-indigo-50/70"
                      : "border border-slate-100 hover:bg-slate-50"
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between gap-1">
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{w.n}</span>
                    {w.status === "APPROVED" && (
                      <span className="text-[10px] font-semibold text-brand">✓ APPROVED {w.statusDate}</span>
                    )}
                    {w.status === "CURRENT" && (
                      <span className="rounded-full bg-brand px-2 py-0.5 text-[9px] font-bold text-white">
                        ACTIVE THIS WEEK
                      </span>
                    )}
                    {w.status === "AWAITING REVIEW" && (
                      <span className="text-[10px] font-semibold text-slate-500">⟳ AWAITING REVIEW</span>
                    )}
                    {w.status === "DRAFT" && (
                      <span className="text-[10px] font-semibold text-slate-400">DRAFT</span>
                    )}
                  </div>
                  <p className={`text-xs font-bold ${i === activeWeek ? "text-ink" : "text-slate-800"}`}>{w.name}</p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-400">{w.desc}</p>
                  {w.extra && <p className="mt-1.5 text-[10px] font-semibold text-brand">{w.extra}</p>}
                </button>
              ))}

              <div className="mt-2 flex items-center justify-between rounded-xl border border-slate-200 p-3">
                <span className="text-xs font-semibold text-slate-600">Future Term Modules (Weeks 8–12)</span>
                <span className="text-[10px] font-bold text-slate-400">5 TOPICS</span>
              </div>
            </div>
          </aside>

          {/* Right: Lesson Plan Details */}
          <div className="min-w-0 space-y-5">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-semibold text-brand">MAT-SSS2-WK05</span>
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-semibold text-brand">✓ HOD APPROVED</span>
                <span>Stamp: #NELAP-ED-9428-OK</span>
                <div className="ml-auto flex gap-1.5">
                  {[Printer, Copy, ClipboardList, Maximize].map((Icon, idx) => (
                    <button key={idx} className="icon-btn" aria-label={["Print lesson plan", "Copy lesson plan", "Copy lesson details", "Expand lesson plan"][idx]} onClick={() => toast("Action triggered")}>
                      <Icon size={15} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>

              <h2 className="text-2xl font-bold">Lesson Plan Details — Week 5: Quadratic Equations</h2>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1"><UsersRound size={13} aria-hidden="true" /> Class: SSS 2 A & B</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1"><CalendarDays size={13} aria-hidden="true" /> Wed 08:00 – 10:15 AM</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1"><Timer size={13} aria-hidden="true" /> Duration: 3 Periods (135 Mins)</span>
              </div>
            </div>

            {/* 1. Behavioral Objectives */}
            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-semibold">
                  <span className="grid size-7 place-items-center rounded-full bg-brand text-white"><Target size={15} aria-hidden="true" /></span>
                  1. Behavioral Learning Objectives (Bloom's Taxonomy)
                </h3>
                <button
                  className="text-xs font-semibold text-brand hover:underline"
                  onClick={() => toast("Adding specific objective...")}
                >
                  + Add Specific Objective
                </button>
              </div>
              <div className="space-y-2.5">
                {[
                  {
                    n: 1,
                    type: "Identify",
                    rest: " coefficients a, b, and c in general quadratic forms ",
                    formula: "ax² + bx + c = 0",
                    end: " under various non-standard arrangements.",
                  },
                  {
                    n: 2,
                    type: "Solve",
                    rest: " quadratic equations using algebraic factorization and the completing the square method with a minimum 90% benchmark accuracy.",
                  },
                  {
                    n: 3,
                    type: "Apply",
                    rest: " quadratic principles to real-world projectile trajectories, structural arches, and profit maximization functions.",
                  },
                ].map((o) => (
                  <div key={o.n} className="flex items-start gap-3 rounded-xl bg-slate-50/70 p-3">
                    <span className="grid size-6 flex-none place-items-center rounded-full bg-indigo-100 text-xs font-bold text-brand">
                      {o.n}
                    </span>
                    <p className="text-sm text-slate-700">
                      <b className="text-ink">{o.type}</b>
                      {o.rest}
                      {o.formula && (
                        <code className="mx-1 rounded bg-indigo-50 px-2 py-0.5 font-mono text-xs text-brand">
                          {o.formula}
                        </code>
                      )}
                      {o.end}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 2. Instructional Materials */}
            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-semibold">
                  <Wrench size={15} aria-hidden="true" /> 2. Instructional Materials & Teaching Aids
                </h3>
                <button
                  className="text-xs font-semibold text-brand hover:underline"
                  onClick={() => toast("Adding teaching aid...")}
                >
                  + Add Teaching Aid
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {aids.map((a) => (
                  <span
                    key={a}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium"
                  >
                    {a}
                    <button
                      className="text-slate-400 hover:text-red-500"
                      onClick={() => setAids(aids.filter((x) => x !== a))}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </section>

            {/* 3. Lesson Content */}
            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-semibold">
                  <BookOpen size={15} aria-hidden="true" /> 3. Lesson Content, Methodology & Teacher Walkthrough
                </h3>
                <span className="text-xs text-slate-400">Structured Pedagogical Delivery</span>
              </div>

              <div className="mb-4 flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2 py-1.5">
                {["B", "I", "S", "H2", "☰", "≡", "f(x) Math", "</>", "↩", "↪"].map((f) => (
                  <button
                    key={f}
                    className={`rounded px-2 py-0.5 text-xs ${
                      f === "f(x) Math" ? "bg-indigo-100 font-semibold text-brand" : "hover:bg-slate-200"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="space-y-4">
                {PHASES.map((p, i) => (
                  <div key={i} className="rounded-xl border border-slate-100 bg-slate-50/40 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <p className={`text-sm font-semibold ${p.color}`}>{p.label}</p>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
                        {p.time}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700">
                      {p.content}
                      {p.formula && (
                        <code className="mx-1 rounded bg-indigo-50 px-2 py-0.5 font-mono text-xs text-brand">
                          {p.formula}
                        </code>
                      )}
                      {p.rest}
                    </p>
                    {i === 1 && (
                      <>
                        <div className="mt-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3 text-center font-mono text-xs text-ink">
                          x² + (b/a)x = -(c/a) ⟹ [x + (b/2a)]² = (b² – 4ac) / 4a²
                        </div>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{p.subNote}</p>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Attached Files */}
            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-semibold">
                  <FolderOpen size={15} aria-hidden="true" /> 4. Attached Files & Digital Learning Materials
                </h3>
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                  3 ITEMS ATTACHED
                </span>
              </div>
              <div className="mb-3 grid gap-3 sm:grid-cols-3">
                {FILES.map((f, i) => (
                  <div key={i} className="min-w-0 rounded-xl border border-slate-200 p-3">
                    <div className="mb-2 flex items-start gap-2">
                      <f.icon className="flex-none text-brand" size={20} aria-hidden="true" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold">{f.name}</p>
                        <p className="truncate text-[10px] text-slate-400">{f.size}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-slate-500">{f.tag}</span>
                      <button
                        className="text-[11px] font-semibold text-brand hover:underline"
                        onClick={() => toast(`${f.action} ${f.name}`)}
                      >
                        {f.action}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                onClick={() => toast("Attach file or URL...")}
              >
                ⊕ + Attach File or External URL Link
              </button>
            </section>

            {/* 5. Evaluation */}
            <section className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 font-semibold">
                <ClipboardCheck size={15} aria-hidden="true" /> 5. Student Evaluation, Formative Assessment & Homework
              </h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  {
                    tag: "IMMEDIATE CHECK",
                    text: "End-of-class 10-minute formative quiz comprising 5 quick-fire short-answer questions on identifying square terms and constant offsets.",
                  },
                  {
                    tag: "HOMEWORK TASK",
                    text: "Assignment #4 (Questions 1–12 on page 148 of New General Mathematics for SSS 2) posted to Student LMS Portal due next Monday 8:00 AM.",
                  },
                  {
                    tag: "DIFFERENTIATION",
                    text: "Extra guided hint sheet provided for Tier 2 learners; extension projectile challenge questions assigned for advanced math set.",
                  },
                ].map((e, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                    <span className="mb-2 inline-block rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-bold text-brand">
                      {e.tag}
                    </span>
                    <p className="text-xs leading-relaxed text-slate-600">{e.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-6 py-3.5 shadow-lg">
        <p className="flex items-center gap-1 text-xs text-slate-400"><Cloud size={13} aria-hidden="true" /> Last auto-saved 2 minutes ago • Version 2.4</p>
        <div className="flex flex-wrap gap-2.5">
          <button className="btn btn-ghost text-sm" onClick={() => toast("Draft saved!")}>
            Save Draft
          </button>
          <button className="btn btn-ghost text-sm" onClick={() => toast("Opening student preview...")}>
            Preview Student View
          </button>
          <button className="btn btn-primary text-sm" onClick={() => toast("Lesson note updated & students notified!")}>
            Update Note & Notify
          </button>
        </div>
      </div>
    </div>
  );
}