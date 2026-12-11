import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Clock, Users, Award, BookOpen, Printer, RefreshCw, Download,
  ChevronLeft, ChevronRight, ChevronDown, ArrowRight, CalendarDays,
  Coffee, Bell, FileText, Info,
} from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";

const TIMETABLE_ROWS = [
  {
    period: "Period 1",
    time: "08:00 – 08:45",
    slots: [
      { tag: "FORM DUTY", room: "Rm B12", title: "Morning Roll Call & Form Time", cls: "SSS 2B", foot: "42 Students", type: "duty", highlight: true },
      { tag: "ASSEMBLY", room: "Auditorium", title: "School Devotion & Assembly", cls: "General Faculty Duty", foot: "All Staff Attendance", type: "duty" },
      { tag: "FORM DUTY", room: "Rm B12", title: "Uniform & Hygiene Inspection", cls: "SSS 2A", foot: "Weekly Pastoral Audit", type: "duty" },
      { tag: "FORM DUTY", room: "Rm B12", title: "Morning Roll Call", cls: "SSS 2B", foot: "Daily Attendance Log", type: "duty" },
      { tag: "PASTORAL", room: "Rm B12", title: "Character & Leadership Hour", cls: "SSS 2B", foot: "Module: Integrity in STEM", type: "duty" },
    ],
  },
  {
    period: "Period 2",
    time: "08:45 – 09:30",
    slots: [
      {
        tag: "DOUBLE PERIOD",
        room: "Rm A04",
        title: "Mathematics",
        cls: "JSS 3A (34 Stud.)",
        noteBox: { head: "Topic: Indices & Logarithms", sub: "Lesson Note #4 Attached" },
        foot: "90 mins total",
        footRight: "Ready",
        type: "teaching",
        highlight: true,
      },
      { tag: "PREP / FREE", room: "Staff Rm B", title: "Assessment Grading", cls: "SSS 2 Test Script Scoring", foot: "Free Period", type: "prep" },
      { tag: "TEACHING", room: "Rm A04", title: "Mathematics", cls: "JSS 3A", foot: "Standard Form Exercise", type: "teaching" },
      {
        tag: "DOUBLE PERIOD",
        room: "Rm B12",
        title: "Mathematics",
        cls: "SSS 2A (42 Stud.)",
        noteBox: { head: "Simultaneous Equations", sub: "WAEC Past Exam Drills" },
        foot: "Core Curriculum",
        type: "teaching",
        highlight: true,
      },
      { tag: "TEACHING", room: "Rm A04", title: "Mathematics", cls: "JSS 3A", foot: "Weekly Quiz Session", type: "teaching" },
    ],
  },
  {
    period: "Period 3",
    time: "09:30 – 10:15",
    slots: [
      { tag: "TEACHING", room: "Rm B12", title: "Mathematics", cls: "SSS 2B", foot: "Algebraic Fractions", type: "teaching" },
      { tag: "PREP SLOT", room: "Staff Rm B", title: "Free / Workload Study", cls: "Syllabus Synchronization", foot: "Open Period", type: "prep" },
      { tag: "TEACHING", room: "Rm B12", title: "Physics", cls: "SSS 2B (42 Stud.)", foot: "Wave Motion Review", type: "teaching" },
      null,
      null,
    ],
  },
  {
    isBreak: true,
    label: "SHORT BREAK (RECESS)",
    time: "10:15 – 10:30 AM (15 Minutes)",
    duty: "Playground & Verandah Staff Duty: Mrs. Adeleke & Mr. Nwosu",
  },
  {
    period: "Period 4",
    time: "10:30 – 11:15",
    slots: [
      { tag: "TEACHING", room: "Rm B12", title: "Mathematics", cls: "SSS 2B", foot: "Quadratic Equations & Curves", type: "teaching" },
      {
        tag: "DOUBLE PRACTICAL",
        room: "Physics Lab 2",
        title: "Physics Practical",
        cls: "SSS 2B (42 Stud.)",
        noteBox: { head: "Optical Bench & Lenses", sub: "Lab Tech: Mr. Okon Present" },
        foot: "Apparatus Pre-set",
        type: "lab",
        highlight: true,
      },
      { tag: "TEACHING", room: "Rm B12", title: "Mathematics", cls: "SSS 2B", foot: "Polynomial Expansions", type: "teaching" },
      { tag: "REMEDIAL CLINIC", room: "Rm B12", title: "Maths Support Clinic", cls: "SSS 2 Selected Cohort", foot: "Intervention Session", type: "teaching", highlight: true },
      { tag: "TEACHING", room: "Rm B12", title: "Mathematics", cls: "SSS 2 Gold", foot: "Wrap-up & Homework Assigned", type: "teaching" },
    ],
  },
  {
    period: "Period 5",
    time: "11:15 – 12:00",
    slots: [
      { tag: "PLANNING SLOT", room: "Staff Rm B", title: "Dept. Planning Slot", cls: "Maths Faculty Alignment", foot: "Prep Work", type: "prep" },
      { tag: "TEACHING", room: "Rm B12", title: "Physics", cls: "SSS 2A", foot: "Mechanics & Motion Vectors", type: "teaching" },
      { tag: "TEACHING", room: "Rm A04", title: "Mathematics", cls: "JSS 3A", foot: "Factorization Methods", type: "teaching" },
      { tag: "FREE SLOT", room: "Staff Rm B", title: "Weekly Lesson Log Wrap-up", cls: "Portal Submission", foot: "HOD Due at 04:00 PM", type: "prep" },
      null,
    ],
  },
  {
    isBreak: true,
    label: "LUNCH BREAK & MID-DAY RECESS",
    time: "12:00 – 12:45 PM (45 Minutes)",
    duty: "School Dining Hall Open • Pastoral Teachers on Ground Duty",
  },
  {
    period: "Period 6",
    time: "12:45 – 01:30",
    slots: [
      { tag: "TEACHING", room: "Physics Lab 2", title: "Physics", cls: "SSS 2A (42 Stud.)", foot: "Wave Motion & Resonance", type: "teaching", highlight: true },
      { tag: "TEACHING", room: "Rm A04", title: "Mathematics", cls: "JSS 3 Diamond", foot: "Algebraic Word Problems", type: "teaching", highlight: true },
      { tag: "OBSERVATION", room: "Rm C08", title: "Peer Lesson Observation", cls: "Observe Mrs. Adeleke (Bio)", foot: "Teacher Development", type: "prep" },
      { tag: "FREE SLOT", room: "Science Rm", title: "Planning & Resource Sync", cls: "CBT Question Bank Sync", foot: "Free Period", type: "prep" },
      {
        tag: "EXTRACURRICULAR",
        room: "Makerspace",
        title: "JETS / STEM Club Coaching",
        cls: "Robotics & Coding League",
        noteBox: { head: "Robo-Olympics Regional Prep", sub: "Lead Mentor Duty" },
        foot: "90 Mins Extracurricular",
        type: "lab",
        highlight: true,
      },
    ],
  },
];

const DAYS = [
  { name: "Monday", date: "Oct 05" },
  { name: "Tuesday", date: "Oct 06" },
  { name: "Wednesday", date: "Oct 07" },
  { name: "Thursday", date: "Oct 08" },
  { name: "Friday", date: "Oct 09" },
];

export default function ClassTimetable() {
  const toast = useToast();
  const nav = useNavigate();
  const [viewMode, setViewMode] = useState("My Personal Timetable");
  const [slotFilter, setSlotFilter] = useState("All Periods (24)");

  const matchesFilter = (slot) => {
    if (!slot) return false;
    if (slotFilter.startsWith("All")) return true;
    if (slotFilter.startsWith("Teaching")) return slot.type === "teaching" || slot.type === "lab";
    if (slotFilter.startsWith("Free")) return slot.type === "prep";
    if (slotFilter.startsWith("Form")) return slot.type === "duty";
    return true;
  };

  return (
    <div className="-m-4 sm:-m-6">
      <TeacherBreadcrumb items={[{ label: "Academic & Curriculum Planning" }, { label: "Class Timetable & Subject Allocation" }]} />

      <div className="min-h-screen bg-indigo-50/50 p-4 sm:p-6">
        {/* Header */}
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Class Timetable & Subject Allocation</h1>
            <span className="mt-1 inline-block rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-bold text-brand">
              SENIOR SECONDARY (SSS & JSS)
            </span>
            <p className="mt-1 text-sm text-slate-500">
              View your personalized weekly teaching schedule, room allocations, form teacher duties, and period workload distribution for Senior Secondary & Junior divisions.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button className="btn btn-ghost text-sm" onClick={() => toast("Printing weekly schedule...")}>
              <Printer size={14} /> Print Weekly Schedule
            </button>
            <button className="btn btn-ghost text-sm" onClick={() => toast("Opening swap request modal...")}>
              <RefreshCw size={14} /> Request Reschedule Swap
            </button>
            <button className="btn btn-primary text-sm" onClick={() => toast("Exporting timetable PDF/ICS...")}>
              <Download size={14} /> Export Schedule
            </button>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Today's Teaching Load</span>
              <Clock size={16} className="text-brand" />
            </div>
            <p className="mt-1 text-2xl font-bold">18 Periods / week</p>
            <p className="text-xs text-slate-500">13.5 Total Instructional Hours</p>
            <div className="mt-2.5 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Capacity Utilized</span>
              <span className="font-semibold text-brand">18 / 24 Max (75%)</span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-brand" style={{ width: "75%" }} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Assigned Class Arms</span>
              <Users size={16} className="text-brand" />
            </div>
            <p className="mt-1 text-2xl font-bold">3 Subject Classes</p>
            <p className="text-xs text-slate-500">SSS 2A (Maths/Physics) & JSS 3A (Maths)</p>
            <div className="mt-2.5 flex items-center justify-between">
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                <Users size={14} aria-hidden="true" /> 118 Total Students
              </span>
              <span className="text-[10px] font-bold text-slate-400">CORE STEM STREAM</span>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Pastoral Charge</span>
              <Award size={16} className="text-brand" />
            </div>
            <p className="mt-1 text-2xl font-bold">Form Tutor — SSS 2A</p>
            <p className="text-xs text-slate-500">42 Assigned Students • Room B12 (Block B)</p>
            <span className="mt-2.5 inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-brand">
              • ROLL CALL & PASTORAL CARE
            </span>
          </div>

          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Planning & Office Hours</span>
              <BookOpen size={16} className="text-brand" />
            </div>
            <p className="mt-1 text-2xl font-bold">12 Prep Slots</p>
            <p className="text-xs text-slate-500">4 Office Hours • 8 Grading/Lesson Planning Slots</p>
            <div className="mt-2.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-brand">✓ Balanced Distribution</span>
              <span className="text-slate-500">8.2 Hrs Allocated</span>
            </div>
          </div>
        </div>

        {/* Main Grid + Right Rail */}
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_310px]">
          <div className="min-w-0 space-y-4">
            {/* Switcher & Week Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1 rounded-xl bg-white p-1 shadow-xs">
                {["My Personal Timetable", "Form Class Master (SSS 2 Gold)", "Staff Room Duty Roster"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setViewMode(m)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      viewMode === m ? "bg-indigo-50 text-brand" : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold">
                  <button className="p-1 text-slate-400 hover:text-ink" onClick={() => toast("Previous week")}>
                    <ChevronLeft size={14} />
                  </button>
                  <span className="px-1">Week 5 (05 Oct – 09 Oct 2026)</span>
                  <ChevronDown size={13} className="text-slate-400" />
                  <button className="p-1 text-slate-400 hover:text-ink" onClick={() => toast("Next week")}>
                    <ChevronRight size={14} />
                  </button>
                </div>
                <button className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold hover:bg-slate-50">
                  Current Week
                </button>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wide text-slate-400">VIEW FILTER:</span>
              {["All Periods (24)", "Teaching Slots (18)", "Free & Prep (12)", "Form Duties (4)"].map((f) => (
                <button
                  key={f}
                  onClick={() => setSlotFilter(f)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    slotFilter === f
                      ? "bg-ink text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {f}
                </button>
              ))}
              <span className="ml-auto rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-brand">
                • 0 Timetable Clashes (Verified & Published)
              </span>
            </div>

            {/* Weekly Matrix */}
            <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
              <table className="w-full min-w-205 border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/70">
                    <th className="w-28 py-3.5 pl-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                      PERIOD / TIME
                    </th>
                    {DAYS.map((d) => (
                      <th key={d.name} className="py-3.5 px-2.5 text-left">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-ink">{d.name}</span>
                          <span className="text-xs font-normal text-slate-400">{d.date}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {TIMETABLE_ROWS.map((row, rIdx) => {
                    if (row.isBreak) {
                      return (
                        <tr key={rIdx} className="bg-indigo-50/50">
                          <td colSpan={6} className="px-4 py-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                              <div className="flex items-center gap-2">
                                <span className="flex items-center gap-1 font-bold text-brand"><Coffee size={14} aria-hidden="true" /> {row.label}</span>
                                <span className="text-slate-500">{row.time}</span>
                              </div>
                              <span className="text-slate-500">{row.duty}</span>
                            </div>
                          </td>
                        </tr>
                      );
                    }

                    return (
                      <tr key={rIdx} className="align-top">
                        <td className="py-3.5 pl-4 pr-2">
                          <p className="text-sm font-bold text-ink">{row.period}</p>
                          <p className="text-xs text-slate-400">{row.time}</p>
                        </td>
                        {row.slots?.map((slot, cIdx) => {
                          const visible = matchesFilter(slot);
                          if (!slot || !visible) {
                            return <td key={cIdx} className="p-2" />;
                          }
                          return (
                            <td key={cIdx} className="p-2">
                              <div
                                onClick={() => toast(`Opening ${slot.title} (${slot.cls})...`)}
                                className={`cursor-pointer rounded-xl border p-3 transition-shadow hover:shadow-md ${
                                  slot.highlight
                                    ? "border-indigo-200 bg-indigo-50/70"
                                    : "border-slate-100 bg-slate-50/60"
                                }`}
                              >
                                <div className="mb-1.5 flex items-center justify-between gap-1">
                                  <span
                                    className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                                      slot.type === "prep"
                                        ? "bg-slate-200 text-slate-700"
                                        : "bg-brand text-white"
                                    }`}
                                  >
                                    {slot.tag}
                                  </span>
                                  <span className="text-[10px] font-medium text-slate-400">{slot.room}</span>
                                </div>
                                <p className="text-xs font-bold text-ink">{slot.title}</p>
                                <p className="text-[11px] text-slate-500">{slot.cls}</p>

                                {slot.noteBox && (
                                  <div className="mt-2 rounded-lg border border-indigo-100 bg-white p-2">
                                    <p className="text-[10px] font-semibold text-brand">{slot.noteBox.head}</p>
                                    <p className="text-[10px] text-slate-400">{slot.noteBox.sub}</p>
                                  </div>
                                )}

                                <div className="mt-2.5 flex items-center justify-between text-[10px]">
                                  <span className={slot.highlight ? "font-semibold text-brand" : "text-slate-400"}>
                                    {slot.foot}
                                  </span>
                                  {slot.footRight && (
                                    <span className="font-bold text-brand">{slot.footRight}</span>
                                  )}
                                </div>
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {/* Legend */}
              <div className="border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="font-semibold text-slate-400">LEGEND:</span>
                  {[
                    ["bg-brand", "Teaching Periods (Maths / Physics)"],
                    ["bg-indigo-400", "Form Class & Pastoral Duties"],
                    ["bg-slate-300", "Free / Prep / Meetings"],
                    ["bg-indigo-200", "Lab Practicals / Clubs"],
                  ].map(([dot, lbl]) => (
                    <span key={lbl} className="inline-flex items-center gap-1.5">
                      <span className={`size-2.5 rounded-full ${dot}`} /> {lbl}
                    </span>
                  ))}
                </div>
                <p className="mt-1.5 text-[11px] text-slate-400">
                  <Info size={14} aria-hidden="true" /> Click any period to launch lesson plan notes or record class roll
                </p>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-4">
            {/* Course Allocations */}
            <section className="card">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold">Course Allocations</h2>
                  <p className="text-xs text-slate-400">4 Active Assignments</p>
                </div>
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-brand">
                  22 Periods
                </span>
              </div>

              <div className="space-y-2.5">
                {[
                  { sub: "Mathematics", badge: "5 P/Wk", cls: "SSS 2A", metaLeft: "Room B12", metaRight: "42 Students" },
                  { sub: "Physics", badge: "4 P/Wk", cls: "SSS 2A", metaLeft: "Physics Lab 2", metaRight: "42 Students" },
                  { sub: "Mathematics", badge: "5 P/Wk", cls: "JSS 3A", metaLeft: "Room A04", metaRight: "34 Students" },
                  { sub: "Form Class Tutor", badge: "4 P/Wk", cls: "SSS 2A", metaLeft: "Room B12", metaRight: "Form Tutor" },
                ].map((c, i) => (
                  <div key={i} className="rounded-xl border border-slate-100 bg-slate-50/70 p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-ink">{c.sub}</p>
                      <span className="rounded bg-brand px-2 py-0.5 text-[10px] font-bold text-white">{c.badge}</span>
                    </div>
                    <p className="text-[11px] font-semibold text-brand">{c.cls}</p>
                    <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500">
                      <span>{c.metaLeft}</span>
                      <span>{c.metaRight}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px]">
                <span className="text-slate-400">Teaching (14) + Lab (4) = 18</span>
                <span className="font-bold text-ink">+ 4 Form = 22 Total</span>
              </div>
            </section>

            {/* Relief & Swap Hub */}
            <section className="card">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="flex items-center gap-1.5 text-sm font-bold"><RefreshCw size={14} aria-hidden="true" /> Relief & Swap Hub</h2>
                <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-brand">
                  1 ACTIVE
                </span>
              </div>
              <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-3">
                <div className="flex items-center justify-between text-[10px] font-bold text-brand">
                  <span>CONFIRMED RELIEF</span>
                  <span className="text-slate-400">Thu Oct 8</span>
                </div>
                <p className="mt-1 text-xs font-bold text-ink">Covering Mrs. K. Adeleke</p>
                <p className="text-[11px] text-slate-500">Biology • SSS 1A (Period 4)</p>
                <p className="mt-2 text-[11px] font-semibold text-brand">✓ Approved by Vice Principal (Academic)</p>
              </div>
              <button
                className="btn btn-ghost mt-3 w-full justify-center text-xs"
                onClick={() => toast("Opening timetable relief request...")}
              >
                <CalendarDays size={14} aria-hidden="true" /> Request Timetable Relief
              </button>
            </section>

            {/* Bell Schedule Rules */}
            <section className="card">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="flex items-center gap-1.5 text-sm font-bold"><Bell size={14} aria-hidden="true" /> Bell Schedule Rules</h2>
                <span className="text-[11px] text-slate-400">Term 1 Spec</span>
              </div>
              <div className="space-y-2 text-xs">
                {[
                  ["Period Standard Duration", "45 Minutes"],
                  ["Passing Time Between Blocks", "5 Minutes"],
                  ["Morning Assembly Bell", "07:45 AM"],
                  ["School Closing Bell", "03:00 PM"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between border-b border-slate-50 pb-1.5">
                    <span className="text-slate-500">{k}</span>
                    <span className="font-bold text-ink">{v}</span>
                  </div>
                ))}
              </div>
              <button
                className="mt-3 text-xs font-semibold text-brand hover:underline"
                onClick={() => toast("Downloading official master bell PDF...")}
              >
                <FileText size={14} aria-hidden="true" /> Download Official Master Bell (PDF)
              </button>
            </section>

            {/* Quick Links */}
            <section className="card">
              <h2 className="mb-2.5 text-sm font-bold">Teacher Quick Links</h2>
              <div className="space-y-2">
                {[
                  { label: "Go to Syllabus & Lesson Planner", path: "/teacher/curriculum" },
                  { label: "Take Attendance (Room B12)", path: "/teacher/attendance/take" },
                  { label: "View Master School Timetable", path: null },
                ].map((l) => (
                  <button
                    key={l.label}
                    onClick={() => (l.path ? nav(l.path) : toast("Opening master school timetable..."))}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5 text-left text-xs font-semibold text-ink hover:bg-slate-50"
                  >
                    <span>{l.label}</span>
                    <ArrowRight size={13} className="text-slate-400" />
                  </button>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}