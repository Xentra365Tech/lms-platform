import { useState } from "react";
import { AlertTriangle, CalendarDays, ChevronDown, Info, Search, UserRound } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";

const STUDENTS = [
  { initials:"AT", name:"Adebayo, Temiloluwa", id:"EX-001", status:"Present", note:"" },
  { initials:"AZ", name:"Ahmed, Zainab", id:"EX-002", status:"Absent", note:"Parent reported illness" },
  { initials:"CC", name:"Chukwu, Chidera", id:"EX-003", status:"Present", note:"" },
  { initials:"DM", name:"Danjuma, Musa", id:"EX-004", status:"Late", note:"Arrived at 08:12" },
  { initials:"EA", name:"Eze, Amara", id:"EX-005", status:"Excused", note:"Approved medical appointment" },
  { initials:"IY", name:"Ibrahim, Yusuf", id:"EX-006", status:null, note:"" },
  { initials:"ON", name:"Okafor, Nneka", id:"EX-007", status:"Present", note:"" },
  { initials:"OS", name:"Olawale, Samuel", id:"EX-008", status:null, note:"" },
];

const STATUS_STYLES = {
  Present: "bg-green-50 border-green-400 text-green-700 font-semibold",
  Absent:  "bg-red-50 border-red-400 text-red-700 font-semibold",
  Late:    "bg-yellow-50 border-yellow-400 text-yellow-700 font-semibold",
  Excused: "bg-purple-50 border-purple-400 text-purple-700 font-semibold",
};
const ICON = { Present:"✓ ", Absent:"✗ ", Late:"✓ ", Excused:"✓ " };

export default function TakeClassAttendance() {
  const toast = useToast();
  const [roster, setRoster] = useState(STUDENTS);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");
  const [submitted, setSubmitted] = useState(false);

  const setStatus = (id, status) => {
    setRoster(r => r.map(s => s.id === id ? { ...s, status } : s));
  };
  const setNote = (id, note) => {
    setRoster(r => r.map(s => s.id === id ? { ...s, note } : s));
  };
  const markAllPresent = () => {
    setRoster(r => r.map(s => ({ ...s, status: "Present" })));
    toast("All students marked present");
  };

  const marked = roster.filter(s => s.status !== null).length;
  const unmarked = roster.length - marked;
  const counts = { Present:0, Absent:0, Late:0, Excused:0, Unmarked:0 };
  roster.forEach(s => { if(s.status) counts[s.status]++; else counts.Unmarked++; });

  const filtered = roster.filter(s => {
    if (q && !s.name.toLowerCase().includes(q.toLowerCase()) && !s.id.toLowerCase().includes(q.toLowerCase())) return false;
    if (filter === "Unmarked") return !s.status;
    return true;
  });

  const canSubmit = unmarked === 0 && !submitted;

  return (
    <div className="bg-slate-50 min-h-screen">
      <TeacherBreadcrumb items={[
        { label: "Dashboard & Classroom Daily", to: "/teacher" },
        { label: "Attendance", to: "/teacher/attendance" },
        { label: "Take attendance" },
      ]} />

      <div>
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Take Class Attendance</h1>
            <p className="mt-1 text-sm text-slate-500">Record each student's attendance, add notes where needed, and submit the completed register.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-orange-500"/>
            <span className="text-sm font-semibold text-orange-600">Draft · Not submitted</span>
            <span className="text-xs text-slate-400 ml-1">Unsaved changes</span>
          </div>
        </div>

        {/* class & session details */}
        <section className="mb-5 rounded-2xl bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Class & session details</h2>
            <span className="text-xs text-slate-400">2026/2027 · Term 3</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="grid gap-1.5 text-sm font-medium">
              Class
              <div className="relative">
                <select className="input h-11 w-full appearance-none pr-8">
                  <option>SSS 2</option><option>JSS 3</option>
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-3 top-3.5 text-slate-400"/>
              </div>
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Arm
              <div className="relative">
                <select className="input h-11 w-full appearance-none pr-8">
                  <option>A</option><option>B</option><option>Gold</option>
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-3 top-3.5 text-slate-400"/>
              </div>
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Attendance date
              <div className="relative">
                <input type="date" className="input h-11 w-full" defaultValue="2026-10-13"/>
                <CalendarDays className="pointer-events-none absolute left-3 top-3 text-slate-400" size={16} aria-hidden="true" />
              </div>
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Session / period
              <div className="relative">
                <select className="input h-11 w-full appearance-none pr-8">
                  <option>Morning roll call</option><option>Period 1</option><option>Period 2</option>
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-3 top-3.5 text-slate-400"/>
              </div>
            </label>
          </div>
          <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <UserRound size={14} aria-hidden="true" /> Form teacher: Ms. Ada Okafor · SSS 2A · 08:00–08:20 <span className="text-slate-400">(example context)</span>
          </p>
        </section>

        {/* student roster */}
        <section className="rounded-2xl bg-white shadow-sm overflow-hidden">
          <div className="flex flex-wrap items-center gap-3 p-4 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold">Student roster</h2>
              <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-semibold text-orange-700">EXAMPLE DATA</span>
            </div>
            <span className="ml-auto text-sm text-slate-500">{marked} of {roster.length} students marked</span>
          </div>
          <div className="p-4 border-b border-slate-100">
            <p className="mb-3 flex items-center gap-1.5 text-xs text-slate-400">
              <Info size={14} aria-hidden="true" /> Illustrative names, IDs and attendance only. No actual student records are shown.
            </p>
            <div className="flex flex-wrap gap-2">
              <label className="flex flex-1 min-w-48 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-500">
                <Search size={15}/><input className="flex-1 bg-transparent text-sm text-ink outline-none" placeholder="Search student name or ID" value={q} onChange={e=>setQ(e.target.value)}/>
              </label>
              <select className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none" value={filter} onChange={e=>setFilter(e.target.value)}>
                <option value="All">All statuses ({roster.length})</option><option value="Unmarked">Unmarked ({unmarked})</option>
              </select>
              {unmarked > 0 && <span className="rounded-xl border border-orange-200 bg-orange-50 px-3 py-2.5 text-sm font-semibold text-orange-700">Unmarked ({unmarked})</span>}
              <button className="btn btn-ghost text-sm ml-auto" onClick={markAllPresent}><UserRound size={14} /> Mark all present</button>
            </div>
          </div>

          {/* summary counts */}
          <div className="grid grid-cols-2 gap-3 border-b border-slate-100 p-4 text-center text-sm sm:grid-cols-3 sm:gap-4 xl:grid-cols-6">
            {[["Total students",roster.length,"text-ink"],["Present",counts.Present,"text-green-600"],["Absent",counts.Absent,"text-red-600"],["Late",counts.Late,"text-orange-500"],["Excused",counts.Excused,"text-purple-600"],["Unmarked",counts.Unmarked,"text-slate-400"]].slice(0,6).map(([l,v,c])=>(
              <div key={l}><p className="text-xs text-slate-500">{l}</p><p className={`text-2xl font-bold ${c}`}>{v}</p></div>
            ))}
          </div>

          {/* header */}
          <div className="hidden grid-cols-[auto_minmax(0,1fr)_auto_auto] gap-4 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500 xl:grid">
            <span>STUDENT / ID</span>
            <span className="ml-10">ATTENDANCE STATUS</span>
            <span className="w-20">ENTRY</span>
            <span className="w-48">NOTE (OPTIONAL)</span>
          </div>

          {/* rows */}
          <div className="divide-y divide-slate-100">
            {filtered.map((s) => (
              <div key={s.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                <span className="grid size-9 flex-none place-items-center rounded-full bg-indigo-100 text-xs font-bold text-brand">{s.initials}</span>
                <div className="w-36 flex-none">
                  <p className="font-semibold text-sm">{s.name}</p>
                  <p className="text-xs text-slate-500">{s.id}</p>
                </div>
                <div className="flex gap-1.5">
                  {["Present","Absent","Late","Excused"].map(st=>(
                    <button key={st} onClick={()=>setStatus(s.id,st)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${s.status===st?STATUS_STYLES[st]:"border-slate-200 text-slate-500 hover:bg-slate-50"}`}>
                      {s.status===st&&ICON[st]}{st}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1 text-xs ml-auto">
                  <span className={`size-2 rounded-full ${s.status?"bg-green-500":"bg-slate-300"}`}/>
                  {s.status ? "Marked" : "Unmarked"}
                </div>
                <input type="text" className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs outline-none focus:border-brand w-48"
                  placeholder="Add a note…" value={s.note} onChange={e=>setNote(s.id,e.target.value)}/>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
            <span>Showing all {roster.length} example students</span>
            <span>Unmarked means no status selected — not absent.</span>
          </div>
        </section>

        {/* warning */}
        {unmarked > 0 && (
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3">
            <AlertTriangle className="mt-0.5 text-orange-500" size={14} aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-orange-700">{unmarked} students still need an attendance status</p>
              <p className="text-xs text-orange-600">Complete the unmarked entries before submitting. You can save a draft at any time; drafts do not update the official attendance register.</p>
            </div>
          </div>
        )}
      </div>

      {/* sticky footer */}
      <div className="sticky bottom-0 flex items-center justify-between border-t border-slate-200 bg-white px-6 py-4 shadow-lg">
        <div>
          <p className="text-sm font-semibold">Draft attendance · SSS 2A</p>
          <p className="text-xs text-slate-500">Submitting records attendance for 13 October 2026 · Morning roll call.</p>
        </div>
        <div className="flex gap-2.5">
          <button className="btn btn-ghost text-sm" onClick={()=>toast("Draft saved!")}>Save draft</button>
          <button className={`btn text-sm ${canSubmit?"btn-primary":"bg-slate-300 text-slate-500 cursor-not-allowed"}`}
            disabled={!canSubmit}
            onClick={()=>{ if(canSubmit){ setSubmitted(true); toast("Attendance submitted!"); } }}>
            {submitted?"✓ Submitted":"Submit attendance"}
          </button>
        </div>
      </div>
      {!canSubmit && <p className="bg-white px-6 pb-3 text-right text-xs text-slate-400">Submit is unavailable until all 8 students are marked.</p>}
    </div>
  );
}