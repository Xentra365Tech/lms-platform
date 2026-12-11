import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, ChevronDown, ClipboardList, Info, Link2, Paperclip, Plus, Trash2, Upload } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";

export default function CreateLessonNote() {
  const toast = useToast();
  const nav = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    title: "",
    week: "Week 5 — Current week",
    teacher: "Jenny Wilson",
    topic: "Quadratic Equations: Factorization & Completing Square",
    subTopic: "",
    date: "",
    periods: "3 periods",
    duration: "135 minutes",
    prevKnowledge: "",
    aids: "",
    content: "",
    evaluation: "",
    homework: "",
    differentiation: "",
  });

  const [objectives, setObjectives] = useState([""]);
  const [files, setFiles] = useState<File[]>([]);
  const [urlInput, setUrlInput] = useState("");
  const [links, setLinks] = useState<string[]>([]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const wordCount = form.content.trim() ? form.content.trim().split(/\s+/).length : 0;
  const hasObjective = objectives.some((o) => o.trim().length > 0);
  const canSubmit =
    form.title.trim() &&
    form.date &&
    hasObjective &&
    form.content.trim() &&
    form.evaluation.trim();

  const addLink = () => {
    if (!urlInput.trim()) return;
    setLinks([...links, urlInput.trim()]);
    setUrlInput("");
    toast("External link added");
  };

  const handleSubmit = () => {
    if (!canSubmit) {
      toast("Please complete all required (*) sections before submitting");
      return;
    }
    toast("Lesson note submitted to HOD for approval!");
    nav("/teacher/curriculum");
  };

  return (
    <div className="-m-4 sm:-m-6">
      <TeacherBreadcrumb items={[
        { label: "Academic & Curriculum Planning", to: "/teacher/curriculum" },
        { label: "Curriculum Planner", to: "/teacher/curriculum" },
        { label: "Create Lesson Note" },
      ]} />

      <div className="min-h-screen bg-slate-50 p-4 sm:p-6">
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl font-bold">Create Lesson Note</h1>
              <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[10px] font-bold text-orange-700">
                NEW DRAFT
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-500">
              Plan your lesson, add learning materials, and send it to your HOD for review.
            </p>
          </div>
          <div className="flex gap-2.5">
            <button className="btn btn-ghost text-sm" onClick={() => toast("Draft saved!")}>
              Save Draft
            </button>
            <button className="btn btn-primary text-sm" onClick={handleSubmit}>
              Submit for Approval
            </button>
          </div>
        </div>

        {/* Context strip */}
        <div className="mb-4 grid gap-3 sm:grid-cols-3">
          {[
            ["SESSION / TERM", "2026/2027 Session – Term 1"],
            ["SUBJECT & CLASS", "Mathematics — SSS 2 (A & B)"],
            ["MODULE FOCUS", "Module 4: Quadratic Equations & Parabolas"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">{k}</p>
              <p className="text-xs font-semibold text-ink">{v}</p>
            </div>
          ))}
        </div>

        <div className="mb-5 rounded-xl border border-indigo-100 bg-indigo-50/80 px-4 py-2.5 text-xs text-slate-600">
          <Info className="mr-1 inline" size={14} aria-hidden="true" /> New, unsaved draft. Week 5 is preselected from your planner. No content or resources have been added yet.
        </div>

        {/* Main 2-column form */}
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-5">
            {/* Lesson Details */}
            <section id="sec-details" className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="flex items-center gap-1.5 font-semibold"><ClipboardList size={16} aria-hidden="true" /> Lesson Details</h2>
                  <p className="text-xs text-slate-400">
                    Review the preselected curriculum context and complete your lesson information. * Required fields
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 mb-4">
                <label className="grid gap-1.5 text-sm font-medium">
                  Lesson title <span className="text-brand">*</span>
                  <input
                    className="input h-11"
                    placeholder="Enter a title for this lesson note"
                    value={form.title}
                    onChange={set("title")}
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Week <span className="text-brand">*</span>
                  <div className="relative">
                    <select className="input h-11 w-full appearance-none pr-8" value={form.week} onChange={set("week")}>
                      <option>Week 5 — Current week</option>
                      <option>Week 6 — Upcoming</option>
                      <option>Week 7 — Upcoming</option>
                    </select>
                    <ChevronDown size={14} className="pointer-events-none absolute right-3 top-3.5 text-slate-400" />
                  </div>
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Teacher
                  <input className="input h-11 bg-slate-50" value={form.teacher} onChange={set("teacher")} />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 mb-4">
                <label className="grid gap-1.5 text-sm font-medium">
                  Scheme of work topic <span className="text-brand">*</span>
                  <div className="relative">
                    <select className="input h-11 w-full appearance-none pr-8" value={form.topic} onChange={set("topic")}>
                      <option>Quadratic Equations: Factorization & Completing Square</option>
                      <option>The Quadratic Formula & Discriminants</option>
                    </select>
                    <ChevronDown size={14} className="pointer-events-none absolute right-3 top-3.5 text-slate-400" />
                  </div>
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Sub-topic
                  <input className="input h-11" placeholder="Enter lesson focus" value={form.subTopic} onChange={set("subTopic")} />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Lesson date <span className="text-brand">*</span>
                  <input type="date" className="input h-11" value={form.date} onChange={set("date")} />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="grid gap-1.5 text-sm font-medium">
                  Number of periods
                  <div className="relative">
                    <select className="input h-11 w-full appearance-none pr-8" value={form.periods} onChange={set("periods")}>
                      <option>1 period</option>
                      <option>2 periods</option>
                      <option>3 periods</option>
                    </select>
                    <ChevronDown size={14} className="pointer-events-none absolute right-3 top-3.5 text-slate-400" />
                  </div>
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Duration
                  <div className="relative">
                    <select className="input h-11 w-full appearance-none pr-8" value={form.duration} onChange={set("duration")}>
                      <option>45 minutes</option>
                      <option>90 minutes</option>
                      <option>135 minutes</option>
                    </select>
                    <ChevronDown size={14} className="pointer-events-none absolute right-3 top-3.5 text-slate-400" />
                  </div>
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Previous knowledge
                  <input
                    className="input h-11"
                    placeholder="What should students already know?"
                    value={form.prevKnowledge}
                    onChange={set("prevKnowledge")}
                  />
                </label>
              </div>
              <p className="mt-3 text-xs text-slate-400">
                Week, topic, and duration are starting values from your scheme of work and can be changed.
              </p>
            </section>

            {/* 1. Behavioral Learning Objectives */}
            <section id="sec-objectives" className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="font-semibold">1. Behavioral Learning Objectives</h2>
              <p className="mb-4 text-xs text-slate-400">What should students be able to do by the end of the lesson? *</p>

              <div className="space-y-2.5">
                {objectives.map((obj, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    <span className="grid size-7 flex-none place-items-center rounded-full bg-indigo-50 text-xs font-bold text-brand">
                      {idx + 1}
                    </span>
                    <input
                      className="input h-11 flex-1"
                      placeholder="Start with an action verb, e.g. identify, solve, or apply..."
                      value={obj}
                      onChange={(e) => {
                        const next = [...objectives];
                        next[idx] = e.target.value;
                        setObjectives(next);
                      }}
                    />
                    {objectives.length > 1 && (
                      <button
                        className="icon-btn text-slate-400 hover:text-red-500"
                        onClick={() => setObjectives(objectives.filter((_, i) => i !== idx))}
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setObjectives([...objectives, ""])}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline"
              >
                <Plus size={14} /> Add Learning Objective
              </button>
              <p className="mt-2 text-xs text-slate-400">
                Use measurable outcomes and include how you will check understanding.
              </p>
            </section>

            {/* 2. Instructional Materials & Teaching Aids */}
            <section id="sec-aids" className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-1.5 font-semibold"><BookOpen size={16} aria-hidden="true" /> 2. Instructional Materials & Teaching Aids</h2>
                <span className="text-xs text-slate-400">Optional</span>
              </div>
              <p className="mb-3 text-xs text-slate-400">List the materials you will use to support teaching and learning.</p>
              <label className="grid gap-1.5 text-sm font-medium">
                Materials and aids
                <textarea
                  rows={3}
                  className="input resize-none py-2.5"
                  placeholder="Add teaching aids, e.g. graphing board, square tiles, or a calculator..."
                  value={form.aids}
                  onChange={set("aids")}
                />
              </label>
              <p className="mt-2 text-xs text-slate-400">
                You can upload worksheets, slides, and other materials in Learning Resources below.
              </p>
            </section>

            {/* 3. Lesson Content & Methodology */}
            <section id="sec-content" className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-1.5 font-semibold"><BookOpen size={16} aria-hidden="true" /> 3. Lesson Content & Methodology</h2>
              <p className="mb-3 text-xs text-slate-400">
                Outline your teaching sequence, teacher activities, and student activities. *
              </p>

              <div className="overflow-hidden rounded-xl border border-slate-200">
                <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-2.5 py-1.5">
                  <select className="bg-transparent pr-2 text-xs text-slate-600 outline-none">
                    <option>Normal text</option>
                    <option>Heading</option>
                  </select>
                  {["B", "I", "U", "☰", "≡", "f(x) Math", "↩", "↪"].map((btnLabel) => (
                    <button
                      key={btnLabel}
                      type="button"
                      className={`rounded px-2 py-0.5 text-xs ${
                        btnLabel === "f(x) Math" ? "font-semibold text-brand" : "hover:bg-slate-200"
                      }`}
                    >
                      {btnLabel}
                    </button>
                  ))}
                  <button type="button" aria-label="Insert link" className="rounded px-2 py-0.5 text-xs hover:bg-slate-200"><Link2 size={14} /></button>
                </div>
                <textarea
                  rows={7}
                  className="w-full resize-none p-3.5 text-sm outline-none"
                  placeholder={"Start writing your lesson content here...\n\nInclude an introduction, worked examples, guided practice, and a conclusion. Describe what you and your students will do at each stage."}
                  value={form.content}
                  onChange={set("content")}
                />
                <div className="flex items-center justify-between border-t border-slate-100 px-3.5 py-1.5 text-xs text-slate-400">
                  <span>{wordCount} words</span>
                  <span>{wordCount > 0 ? "Content added" : "No content added"}</span>
                </div>
              </div>
              <p className="mt-2 text-xs text-slate-400">
                Suggested structure: Introduction → Teacher modeling → Guided practice → Summary
              </p>
            </section>

            {/* 4. Learning Resources & Attachments */}
            <section id="sec-resources" className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-1.5 font-semibold"><Paperclip size={16} aria-hidden="true" /> 4. Learning Resources & Attachments</h2>
                <span className="text-xs text-slate-400">Optional</span>
              </div>
              <p className="mb-3 text-xs text-slate-400">
                Add supporting files or links for this lesson. {files.length === 0 ? "Nothing is attached yet." : `${files.length} file(s) attached.`}
              </p>

              <input
                ref={fileRef}
                type="file"
                multiple
                hidden
                onChange={(e) => setFiles([...files, ...Array.from(e.target.files ?? [])])}
              />
              <div
                onClick={() => fileRef.current?.click()}
                className="cursor-pointer rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/40 p-6 text-center hover:bg-indigo-50/70"
              >
                <Upload size={20} className="mx-auto mb-2 text-brand" />
                <p className="text-xs font-semibold text-ink">Drag and drop files here, or browse files</p>
                <p className="mt-0.5 text-[11px] text-slate-400">PDF, DOCX, PPTX, or images • Up to 10 MB per file</p>
              </div>

              <div className="mt-4">
                <label className="text-xs font-semibold text-slate-700">External resource URL</label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    className="input h-10 flex-1"
                    placeholder="https://"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                  />
                  <button type="button" className="btn btn-ghost text-xs" onClick={addLink}>
                    Add Link
                  </button>
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  {files.length} files attached • {links.length} links added
                </p>
              </div>
            </section>

            {/* 5. Evaluation, Assessment & Homework */}
            <section id="sec-evaluation" className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="font-semibold">5. Evaluation, Assessment & Homework</h2>
              <p className="mb-4 text-xs text-slate-400">
                Plan how you will check understanding and reinforce learning.
              </p>

              <label className="mb-4 grid gap-1.5 text-sm font-medium">
                Evaluation / formative assessment *
                <textarea
                  rows={3}
                  className="input resize-none py-2.5"
                  placeholder="Write the questions or activities you will use to assess learning..."
                  value={form.evaluation}
                  onChange={set("evaluation")}
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm font-medium">
                  Homework / assignment
                  <textarea
                    rows={3}
                    className="input resize-none py-2.5"
                    placeholder="Add practice questions, textbook references, or a follow-up task..."
                    value={form.homework}
                    onChange={set("homework")}
                  />
                </label>
                <label className="grid gap-1.5 text-sm font-medium">
                  Differentiation / learner support
                  <textarea
                    rows={3}
                    className="input resize-none py-2.5"
                    placeholder="Describe support for learners or extension activities..."
                    value={form.differentiation}
                    onChange={set("differentiation")}
                  />
                </label>
              </div>
              <p className="mt-2 text-xs text-slate-400">
                Keep assessment aligned with the behavioral learning objectives above.
              </p>
            </section>
          </div>

          {/* Right Outline Rail */}
          <aside className="space-y-4">
            <section className="card">
              <h2 className="mb-3 text-sm font-bold">In this lesson note</h2>
              <div className="space-y-1 text-xs">
                {([
                  ["1", "Lesson Details", "#sec-details", true],
                  ["2", "Learning Objectives", "#sec-objectives", false],
                  ["3", "Teaching Aids", "#sec-aids", false],
                  ["4", "Content & Methodology", "#sec-content", false],
                  ["5", "Learning Resources", "#sec-resources", false],
                  ["6", "Assessment & Homework", "#sec-evaluation", false],
                ] as const).map(([num, label, href, active]) => (
                  <a
                    key={num}
                    href={href}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2 font-medium ${
                      active ? "bg-indigo-50 font-semibold text-brand" : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <span className="grid size-5 place-items-center rounded-full bg-white text-[11px] font-bold">
                      {num}
                    </span>
                    {label}
                  </a>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-indigo-100 bg-indigo-50/80 p-4">
              <p className="text-[10px] font-bold uppercase tracking-wide text-brand">WEEK 5 • CURRENT WEEK</p>
              <p className="mt-1 text-sm font-bold text-ink">
                Quadratic Equations: Factorization & Completing Square
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                General forms, leading coefficient reduction, geometrical squares derivation, and homework drill #4.
              </p>
              <p className="mt-2 text-xs font-bold text-ink">3 periods • 135 minutes</p>
              <p className="mt-1 text-[11px] text-slate-400">
                Use the scheme as a guide. This new lesson note has no content yet.
              </p>
            </section>

            <section className="card">
              <h2 className="flex items-center gap-1 text-sm font-bold"><Info size={14} aria-hidden="true" /> Before you submit</h2>
              <p className="mt-1 text-xs text-slate-500">
                Add a title, lesson date, learning objectives, lesson content, and an assessment plan.
              </p>
              <div className="mt-3 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-700">
                • Not submitted for approval
              </div>
              <p className="mt-2.5 text-[11px] text-slate-400">
                You can save a draft at any time and return to complete it later.
              </p>
            </section>
          </aside>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-white px-6 py-4 shadow-lg">
        <div>
          <p className="text-sm font-semibold">Unsaved draft</p>
          <p className="text-xs text-slate-400">
            Save your work before leaving this page. Complete required fields before submitting.
          </p>
        </div>
        <div className="flex gap-2.5">
          <button className="btn btn-ghost text-sm" onClick={() => toast("Draft saved!")}>
            Save Draft
          </button>
          <button className="btn btn-primary text-sm" onClick={handleSubmit}>
            Submit for Approval
          </button>
        </div>
      </div>
    </div>
  );
}