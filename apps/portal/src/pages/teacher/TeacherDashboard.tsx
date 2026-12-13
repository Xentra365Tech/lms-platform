import { useNavigate } from "react-router-dom";
import {
  Clock, Users, ClipboardCheck, BookOpen, Bell, CalendarDays, ClipboardList, FileText, Phone, CakeSlice,
} from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";

const SCHEDULE = [
  { start:"08:00", end:"08:45 AM", label:"Morning Roll Call & Form Time", cls:"SSS 2 Gold", room:"Homeroom 14 • 39/42 students synchronized", status:"Completed", sc:"bg-green-100 text-green-700", dot:"text-green-600" },
  { start:"08:45", end:"09:30 AM", label:"Mathematics", cls:"JSS 3 Diamond", room:"Room A04 • Quadratic Factorization Module", status:"Completed", sc:"bg-green-100 text-green-700", dot:"text-green-600" },
  { start:"09:30", end:"10:30", label:"Break & Departmental Prep / Grading Slot", cls:"", room:"Staff Lounge", status:"", sc:"", dot:"text-slate-400", isBreak:true },
  { start:"10:30", end:"11:15 AM", label:"Mathematics", cls:"SSS 2 Gold", cls2:"bg-brand text-white", room:"Room B12 • Topic: Differential Calculus Limits & First Principles", status:"Starting in 12 mins", sc:"bg-orange-100 text-orange-700", dot:"text-brand", current:true },
  { start:"11:15", end:"12:00 PM", label:"Physics Practical", cls:"SSS 2 Gold", room:"Physics Lab 2 • Topic: Optics & Convex Lens Focal Lengths", status:"Scheduled", sc:"bg-slate-100 text-slate-600", dot:"text-slate-400" },
  { start:"01:30", end:"02:15 PM", label:"Office Hours & Mentorship", cls:"Staff Slot", room:"Science Staff Room • Pastoral Check-ins & Scheme Review", status:"Scheduled", sc:"bg-slate-100 text-slate-600", dot:"text-slate-400" },
];

const CLASSES = [
  { level:"Senior Secondary", pupils:42, name:"SSS 2A", subject:"Mathematics", ungraded:14, ca:"78% (B2)", att:"94%", unit:"Calculus & Derivatives Intro", color:"bg-purple-100 text-purple-700" },
  { level:"Senior Secondary", pupils:42, name:"SSS 2A", subject:"Physics Practical & Theory", ungraded:14, ca:"72% (B3)", att:"91%", unit:"Wave Motion & Optics Lab", color:"bg-blue-100 text-blue-700" },
  { level:"Junior Secondary", pupils:38, name:"JSS 3A", subject:"Mathematics (BECE Prep)", ungraded:0, ca:"81% (A1)", att:"96%", unit:"Simultaneous Linear Eqns", color:"bg-green-100 text-green-700" },
];

export default function TeacherDashboard() {
  const toast = useToast();
  const nav = useNavigate();

  return (
    <div className="min-w-0">
      <TeacherBreadcrumb items={[{ label: "Dashboard & Classroom Daily" }, { label: "Overview" }]} />

      <div className="bg-indigo-50/50">
        {/* header */}
        <div className="mb-5">
          <h1 className="text-xl font-bold">Dashboard Overview</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              <span className="size-2 rounded-full bg-green-500" /> On Duty
            </span>
            <div>
              <p className="font-semibold text-sm text-brand">Form Teacher — SSS 2A</p>
              <p className="text-xs text-slate-500">Senior Mathematics & Physics Department</p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1"><CalendarDays size={14} aria-hidden="true" /> Wednesday, 07 October 2026</span>
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-semibold text-brand">Term 1, Week 5 (Mid-Term Prep Phase)</span>
              </div>
            </div>
          </div>
          {/* quick actions */}
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button className="btn btn-primary text-sm" onClick={() => nav("/teacher/attendance/take")}>
              <ClipboardList size={16} aria-hidden="true" /> Take Class Attendance
            </button>
            <button className="btn btn-ghost text-sm" onClick={() => nav("/teacher/gradebook/entry")}>
              <ClipboardCheck size={16} aria-hidden="true" /> Enter CA / Exam Marks
            </button>
            <button className="btn btn-ghost text-sm" onClick={() => nav("/teacher/assignments/create")}>
              <FileText size={16} aria-hidden="true" /> Post New Assignment
            </button>
          </div>
        </div>

        {/* stat cards */}
        <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="card">
            <div className="mb-2 flex justify-between text-slate-500 text-xs"><span>Today's Teaching Load</span><Clock size={16} className="text-brand"/></div>
            <p className="text-3xl font-medium">4 Periods Today</p>
            <p className="mt-1 text-xs text-slate-500">Next: Period 3  <span className="font-semibold text-brand">10:30 AM</span></p>
            <p className="text-xs text-slate-400">SSS 2 Gold Mathematics (10:30 – 11:15 AM in Room B12)</p>
          </div>
          <div className="card">
            <div className="mb-2 flex justify-between text-slate-500 text-xs"><span>Form Class Roll (SS 2A)</span><Users size={16} className="text-brand"/></div>
            <p className="text-3xl font-medium">39/42 Present</p>
            <div className="mt-1 flex gap-2">
              <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-semibold text-orange-700">2 Late</span>
              <span className="rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-semibold text-red-600">1 Unexcused</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">Morning Roll Call synchronized at 08:15 AM</p>
          </div>
          <div className="card">
            <div className="mb-2 flex justify-between text-slate-500 text-xs"><span>Assessment Queue</span><ClipboardCheck size={16} className="text-brand"/></div>
            <p className="text-3xl font-medium">28 Ungraded</p>
            <span className="inline-block rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-semibold text-red-600">Action Required</span>
            <span className="ml-1 inline-block text-[11px] text-slate-400">Overdue</span>
            <p className="mt-1 text-xs text-slate-400">Term 1 Physics Quiz #2 (Closed yesterday 11:59 PM)</p>
          </div>
          <div className="card">
            <div className="mb-2 flex justify-between text-slate-500 text-xs"><span>Curriculum Scheme</span><BookOpen size={16} className="text-brand"/></div>
            <p className="text-3xl font-medium">82% Covered</p>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-brand" style={{width:"82%"}}/>
            </div>
            <p className="mt-1 text-xs text-slate-400">Term 1 Scheme (On Track for Mid-Term Exams)</p>
          </div>
        </div>

        <div className="grid gap-5 2xl:grid-cols-[minmax(0,7fr)_minmax(320px,5fr)]">
          <div className="flex flex-col gap-5">
            {/* timetable grid */}
            <section className="card">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-semibold">Today's Timetable Grid</h2>
                  <p className="flex items-center gap-1.5 text-xs text-slate-500">
                    <span className="size-2 rounded-full bg-green-500"/>Live Status: 10:18 AM — Period 2 Passing Time
                  </p>
                </div>
                <button className="link text-xs" onClick={() => toast("Opening full week schedule...")}>View Full Week Schedule →</button>
              </div>
              <div className="flex flex-col gap-2.5">
                {SCHEDULE.map((s, i) => (
                  <div key={i} className={`flex flex-wrap items-center gap-3 rounded-xl border p-3 ${s.current?"border-brand bg-indigo-50/80":s.isBreak?"border-dashed border-slate-200 bg-slate-50":"border-slate-100 bg-white"}`}>
                    <div className="w-16 flex-none text-left">
                      <p className="font-bold text-sm text-brand">{s.start}</p>
                      <p className="text-[11px] text-slate-400">{s.end}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold">{s.label}</p>
                        {s.cls && !s.cls2 && <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-semibold text-brand">{s.cls}</span>}
                        {s.cls2 && <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${s.cls2}`}>{s.cls}</span>}
                      </div>
                      <p className="text-xs text-slate-500">{s.room}</p>
                      {s.current && <p className="mt-0.5 text-[11px] font-semibold text-orange-600">● {s.status}</p>}
                    </div>
                    {s.current && (
                      <div className="flex min-w-0 flex-wrap gap-2">
                        <button className="btn btn-ghost btn-sm text-xs" onClick={() => toast("Opening lesson plan...")}>View Lesson Plan</button>
                        <button className="btn btn-primary btn-sm text-xs" onClick={() => nav("/teacher/attendance/take")}>Start Class & Roll →</button>
                      </div>
                    )}
                    {s.status && !s.current && <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${s.sc}`}>{s.status}</span>}
                  </div>
                ))}
              </div>
            </section>

            {/* assigned classes */}
            <section className="card">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-semibold">My Assigned Classes & Academic Health</h2>
                  <p className="text-xs text-slate-500">Real-time performance, attendance averages, and grading backlog per cohort.</p>
                </div>
                <button className="link text-xs" onClick={() => nav("/teacher/gradebook")}>Open Continuous Assessment →</button>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {CLASSES.map((c, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-xs text-slate-500">{c.level} ({c.pupils} Pupils)</p>
                        <p className="font-bold">{c.name}</p>
                        <p className="text-sm text-slate-600">{c.subject}</p>
                      </div>
                      {c.ungraded > 0
                        ? <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-semibold text-orange-700">{c.ungraded} Ungraded</span>
                        : <span className="rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-semibold text-green-700">Up to Date</span>}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                      <div><p className="text-slate-400">Avg CA</p><p className="text-lg font-bold">{c.ca}</p></div>
                      <div><p className="text-slate-400">Attendance</p><p className="text-lg font-bold">{c.att}</p></div>
                    </div>
                    <p className="text-[11px] text-slate-400 mb-3">CURRENT UNIT: {c.unit}</p>
                    <div className="flex gap-2">
                      <button className="btn btn-primary btn-sm flex-1 justify-center text-xs" onClick={() => nav("/teacher/gradebook")}>Gradebook →</button>
                      <button className="btn btn-ghost btn-sm text-xs" onClick={() => nav("/teacher/roster")}>Roster</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* right panel */}
          <aside className="flex flex-col gap-4">
            {/* pastoral alerts */}
            <section className="card">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold">Form Class Pastoral Alerts</h2>
                <span className="size-2 rounded-full bg-red-500"/>
              </div>
              <p className="mb-3 text-xs text-slate-500">SSS 2A • 42 Total Students</p>

              <div className="rounded-xl bg-red-50 border border-red-200 p-3 mb-3">
                <span className="rounded-md bg-red-100 px-2 py-0.5 text-[11px] font-bold text-red-600">Unexcused Absence</span>
                <span className="ml-2 text-[11px] text-slate-500">2 Consecutive Days</span>
                <p className="mt-1 font-semibold">Abubakar Ibrahim</p>
                <p className="text-xs text-slate-500">Last present Mon. 05 Oct. Guardian not reached.</p>
                <button className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline" onClick={() => toast("Calling/messaging guardian...")}>
                  <Phone size={14} aria-hidden="true" /> Call / Message Guardian
                </button>
              </div>

              <div className="rounded-xl bg-orange-50 border border-orange-200 p-3">
                <span className="rounded-md bg-orange-100 px-2 py-0.5 text-[11px] font-bold text-orange-700">Bursar Clearance Hold</span>
                <span className="ml-2 text-[11px] text-slate-500">Exam Docket</span>
                <p className="mt-1 font-semibold">4 Students Pending Mid-Term Clearance</p>
                <p className="text-xs text-slate-500">Requires clearance confirmation before Friday tests.</p>
                <button className="mt-2 text-xs font-semibold text-brand hover:underline" onClick={() => toast("Viewing students list...")}>View 4 Students List →</button>
              </div>

              <div className="mt-3 rounded-xl bg-indigo-50 border border-indigo-100 p-3">
                <div className="flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-full bg-brand text-white text-xs font-bold">AS</span>
                  <div>
                    <p className="font-semibold text-sm">Adebayo Samuel</p>
                    <p className="text-xs text-slate-500">Turns 16 today • SSS 2 Gold</p>
                  </div>
                  <CakeSlice className="ml-auto h-5 w-5 text-brand" aria-label="Birthday" />
                </div>
              </div>
            </section>

            {/* submissions needing review */}
            <section className="card">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold">Submissions Needing Review</h2>
                <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-brand">2 Queues Active</span>
              </div>
              <p className="mb-3 text-xs text-slate-500">Assignment & Quiz Workflows</p>

              <div className="rounded-xl border border-red-200 bg-red-50 p-3 mb-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm">Physics Lab Report #1: Focal Lengths</p>
                    <p className="text-xs text-slate-500">SSS 2A • 28 of 42 Submitted</p>
                    <p className="text-xs text-slate-400">Due: Yesterday</p>
                  </div>
                  <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-600 whitespace-nowrap">OVERDUE REVIEW</span>
                </div>
                <button className="btn btn-primary btn-sm mt-2 w-full justify-center text-xs" onClick={() => toast("Opening grade view for Physics Lab Report...")}>Grade Now (28)</button>
              </div>

              <div className="rounded-xl border border-green-200 bg-green-50 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-sm">Algebra Practice Set 4</p>
                    <p className="text-xs text-slate-500">JSS 3A • 38 of 38 (100%)</p>
                    <p className="text-xs text-slate-400">Due: Today 08:00 AM</p>
                  </div>
                  <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-700">100% IN</span>
                </div>
                <button className="btn btn-ghost btn-sm mt-2 w-full justify-center text-xs" onClick={() => toast("Opening grade view for Algebra Practice Set 4...")}>Grade Now (38)</button>
              </div>
            </section>

            {/* staff announcements */}
            <section className="card">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold">Staff Announcements</h2>
                <button className="icon-btn text-brand"><Bell size={15}/></button>
              </div>
              {[
                { tag:"Academic Deadline", tagColor:"bg-indigo-100 text-indigo-700", from:"VP Academic (Dr. Femi Alabi)", time:"2 hrs ago", text:"Reminder: Submission deadline for Term 1 Mid-Term Exam Question Papers to the Question Bank is Friday by 4:00 PM prompt." },
                { tag:"Administrative", tagColor:"bg-slate-100 text-slate-700", from:"Bursar's Office (Mr. Babatunde Alabi)", time:"Yesterday", text:"Staff monthly welfare and institutional cooperative clearance forms for November are ready at the Bursary desk." },
              ].map((a, i) => (
                <div key={i} className={`${i > 0 ? "mt-3 border-t border-slate-100 pt-3" : ""}`}>
                  <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${a.tagColor}`}>{a.tag}</span>
                  <p className="mt-1 text-[11px] font-semibold text-brand">{a.from}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{a.time}</p>
                  <p className="mt-1 text-xs text-slate-700 leading-relaxed">{a.text}</p>
                </div>
              ))}
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}