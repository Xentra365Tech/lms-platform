import { useState } from "react";
import { AlertTriangle, CalendarDays, Download, Expand, Filter, Megaphone, Phone, Smartphone, ChevronDown, X } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";

const STUDENTS = [
  { n:"01", initials:"AS", name:"Adebayo Samuel", id:"MIS/2024/0142", gender:"Male", status:"P", arrival:"07:45 AM", note:"Regular attendance", avg:"98.2%", dot:"bg-green-500" },
  { n:"02", initials:"AI", name:"Abubakar Ibrahim", id:"MIS/2024/0091", gender:"Male", status:"A", arrival:"—", note:"No prior note (2nd day absent)", avg:"86.4%", dot:"bg-red-500", alert:true },
  { n:"03", initials:"OC", name:"Okonkwo Chidimma", id:"MIS/2024/0188", gender:"Female", status:"L", arrival:"08:25 AM", note:"Traffic on 3rd Mainland Bridge", avg:"94.1%", dot:"bg-yellow-400" },
  { n:"04", initials:"DM", name:"Danjuma Mary", id:"MIS/2024/0204", gender:"Female", status:"E", arrival:"Exempt\nSanctioned", note:"Medical: Sick Bay Note #SB…", avg:"92.0%", dot:"bg-purple-500" },
  { n:"05", initials:"OC2", name:"Okafor Chinedu", id:"MIS/2024/0155", gender:"Male", status:"P", arrival:"08:02 AM", note:"Assembly Prefect duty", avg:"96.8%", dot:"bg-green-500" },
];

type AttendanceStatus = "P" | "A" | "L" | "E";
type StudentId = (typeof STUDENTS)[number]["id"];
type AttendanceStatuses = Partial<Record<StudentId, AttendanceStatus>>;

const STATUS_COLOR = { P:"bg-green-500", A:"bg-red-500", L:"bg-yellow-400", E:"bg-purple-500" };
const STATUS_CODES: AttendanceStatus[] = ["P", "L", "A", "E"];
const statusColor = (status?: AttendanceStatus) => status ? STATUS_COLOR[status] : "bg-slate-400";

const AUDIT_LOG = [
  { time:"Today • 08:15 AM (Morning Roll Call)", event:"Unexcused Absence Recorded", detail:"Roll call missed. SMS dispatch initiated to Mallam Yusuf Abubakar (0805 444 1122).", dot:"bg-brand" },
  { time:"Yesterday • 09:30 AM (Inquiry Log)", event:"Guardian Call Attempted", detail:"Phone rang without response. Automated SMS notification dispatched.", dot:"bg-slate-500" },
  { time:"28 Sept 2026 • 08:30 AM", event:"Late Check-in (+15m)", detail:"School bus breakdown along Maryland interchange. Excusal waived.", dot:"bg-slate-400" },
];

const WEEKLY = [
  { day:"Mon", pct:95 }, { day:"Tue", pct:95 }, { day:"Wed", pct:93 }, { day:"Thu", pct:60 }, { day:"Fri", pct:60 },
];

export default function DailyAttendanceTracker() {
  const toast = useToast();
  const [tab, setTab] = useState("roll");
  const [filter, setFilter] = useState("All");
  const [statuses, setStatuses] = useState<AttendanceStatuses>({ "MIS/2024/0142":"P", "MIS/2024/0091":"A", "MIS/2024/0188":"L", "MIS/2024/0204":"E", "MIS/2024/0155":"P" });
  const [autoSms, setAutoSms] = useState(true);
  const [alertOpen, setAlertOpen] = useState(true);

  const counts = { P: Object.values(statuses).filter(s=>s==="P").length, A: Object.values(statuses).filter(s=>s==="A").length, L: Object.values(statuses).filter(s=>s==="L").length, E: Object.values(statuses).filter(s=>s==="E").length };
  const total = STUDENTS.length;
  const attendanceRate = Math.round((counts.P / total) * 100);
  const filterOptions = [
    { label: "All", count: total },
    { label: "Present", count: counts.P },
    { label: "Absent", count: counts.A },
    { label: "Late", count: counts.L },
    { label: "Excused", count: counts.E },
  ];

  const markAll = () => {
    const all: AttendanceStatuses = {};
    STUDENTS.forEach(s => { all[s.id] = "P"; });
    setStatuses(all);
    toast("All students marked Present");
  };

  return (
    <div className="-m-4 sm:-m-6">
      <div className="bg-white px-6 py-4 border-b border-slate-100">
        <div>
          <h1 className="text-xl font-bold">Daily Attendance Register</h1>
          <p className="mt-1 text-sm text-slate-500">Mark morning roll call and period-by-period class attendance, log tardiness reasons, view history trends, and trigger automated parent SMS alerts.</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-2.5">
          <button className="btn btn-ghost text-sm" onClick={() => toast("Exporting PDF/Excel...")}><Download size={14}/> Export (PDF/Excel)</button>
          <button className="btn btn-ghost text-sm" onClick={() => toast("Broadcasting absence alerts...")}><Megaphone size={15} /> Broadcast Absence Alerts</button>
          <button className="btn btn-primary text-sm" onClick={() => toast("Saving & submitting register...")}>✓ Save & Submit Register</button>
        </div>
      </div>

      <div className="min-h-screen bg-indigo-50/70 p-4 sm:p-6">
        <div className="mb-5 grid gap-5 xl:grid-cols-[1fr_340px]">
          <div className="flex flex-col gap-5">
            {/* tabs + controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="min-w-0 max-w-full overflow-x-auto rounded-xl bg-white p-1 shadow-sm">
                <div className="flex w-max gap-1">
                {[["roll","Form Morning Roll Call (SSS 2A)"],["period","Period Subject Attendance"],["history","Term History & Analytics"]].map(([k,l])=>(
                  <button key={k} onClick={()=>setTab(k)}
                    className={`flex-none rounded-lg px-3.5 py-2 text-sm font-medium ${tab===k?"bg-brand text-white":"text-slate-600 hover:bg-slate-50"}`}>{l}</button>
                ))}
                </div>
              </div>
              <div className="ml-auto flex w-full flex-wrap gap-2 sm:w-auto">
                <select className="max-w-full min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none">
                  <option>SSS 2 Gold (42 Students)</option><option>SSS 2A</option>
                </select>
                <button className="flex min-w-0 flex-1 flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left text-sm">
                  <CalendarDays size={15} aria-hidden="true" /> Wednesday, 07 October 2026 (Today, Term 1 Wk 5) <ChevronDown size={13}/>
                </button>
              </div>
            </div>

            {/* filter pills */}
            <div className="flex flex-wrap gap-2">
              {filterOptions.map(({ label, count })=>(
                <button key={label} onClick={()=>setFilter(label)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium ${filter===label?"bg-brand text-white":"bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"}`}>
                  {label} ({count})
                </button>
              ))}
            </div>

            {/* stat cards */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="card">
                <p className="text-xs text-slate-500">Attendance Rate Today</p>
                <div className="flex items-end gap-2 mt-1">
                  <p className="text-2xl font-bold">{attendanceRate}%</p>
                  <span className="text-xs text-green-600 font-semibold mb-0.5">↑+1.4%</span>
                </div>
                <p className="text-xs text-slate-500">{counts.P} of {total} Students Marked Present</p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full rounded-full bg-green-500" style={{width:`${attendanceRate}%`}}/>
                </div>
              </div>
              <div className="card">
                <p className="text-xs text-slate-500">Unexcused Absences</p>
                <p className="text-2xl font-bold mt-1 text-red-600">{counts.A} Student Absent</p>
                <div className="mt-1">
                  {STUDENTS.filter(s=>statuses[s.id]==="A").map(s=>(
                    <div key={s.id} className="flex items-center gap-2 text-xs"><p className="font-semibold">{s.name}</p><span className="rounded-full bg-red-100 px-2 py-0.5 font-semibold text-red-600">Day 2</span></div>
                  ))}
                  {counts.A > 0 && <p className="text-[11px] text-red-500 mt-0.5">● SMS Alert Queued</p>}
                </div>
                <button className="mt-1 text-xs text-brand hover:underline" onClick={()=>toast("Opening file...")}>View File</button>
              </div>
              <div className="card">
                <p className="text-xs text-slate-500">Late Arrivals / Tardy</p>
                <p className="text-2xl font-bold mt-1 text-orange-600">{counts.L} Students Logged Late</p>
                <p className="text-xs text-slate-500">Arrived after 08:15 AM Gate Cutoff</p>
                {STUDENTS.filter(s=>statuses[s.id]==="L").map(s=>(
                  <span key={s.id} className="text-xs text-brand mr-2">{s.initials} (+10m)</span>
                ))}
              </div>
              <div className="card">
                <p className="text-xs text-slate-500">Term 1 Cumulative</p>
                <p className="text-2xl font-bold mt-1 text-green-600">95.4% <span className="text-sm font-normal text-slate-500">Class Avg</span></p>
                <p className="text-xs text-slate-500">Ranked #2 of 12 Secondary Streams</p>
                <p className="text-xs text-green-600 font-semibold">Target Benchmark: 92.0% +3.4% Surplus</p>
              </div>
            </div>

            {/* batch actions */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Batch Actions:</span>
              <button className="btn btn-ghost btn-sm" onClick={markAll}>✓ Mark All Present</button>
              <button className="btn btn-ghost btn-sm" onClick={()=>{setStatuses({});toast("Markings cleared");}}>Clear Markings</button>
              <button className="btn btn-ghost btn-sm" onClick={()=>setFilter("Absent")}><Filter size={14} /> Filter Defaulters Only</button>
              <label className="ml-auto flex cursor-pointer items-center gap-2 text-xs text-slate-600">
                <div className={`relative h-5 w-9 rounded-full transition-colors ${autoSms?"bg-brand":"bg-slate-300"}`} onClick={()=>setAutoSms(!autoSms)}>
                  <span className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-transform ${autoSms?"translate-x-4":"translate-x-0.5"}`}/>
                </div>
                Auto-dispatch parent SMS on save
              </label>
            </div>

            {/* table */}
            <section className="card overflow-hidden p-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-175 border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      {["Roll & Student","Daily Status Marking","Check-in / Arrival","Tardiness / Absence Note","Term Avg"].map(h=>(
                        <th key={h} className="py-3 pl-3 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {STUDENTS.filter(s=>filter==="All"||(filter==="Present"&&statuses[s.id]==="P")||(filter==="Absent"&&statuses[s.id]==="A")||(filter==="Late"&&statuses[s.id]==="L")||(filter==="Excused"&&statuses[s.id]==="E")).map((s)=>(
                      <tr key={s.id} className={`border-t border-slate-100 ${s.alert?"bg-red-50/40":""}`}>
                      <td className="py-3 pl-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xs font-semibold text-slate-400 w-5">{s.n}</span>
                          <span className={`grid size-9 flex-none place-items-center rounded-full text-xs font-bold text-white ${statusColor(statuses[s.id])}`}>{s.initials.slice(0,2)}</span>
                          <div>
                            <p className={`font-semibold ${s.alert?"text-red-600":""}`}>{s.name} {s.alert&&<span className="size-2 inline-block rounded-full bg-red-500 ml-1"/>}</p>
                            <p className="text-[11px] text-slate-500">{s.gender} • {s.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 pl-3">
                        <div className="flex gap-1">
                          {STATUS_CODES.map(st=>(
                            <button key={st} onClick={()=>setStatuses(current=>({...current,[s.id]:st}))}
                              className={`w-7 rounded py-1 text-[11px] font-bold border ${statuses[s.id]===st?`${STATUS_COLOR[st]} text-white border-transparent`:"border-slate-200 text-slate-500 hover:bg-slate-50"}`}>
                              {st}
                            </button>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 pl-3">
                        {statuses[s.id]==="A"
                          ? <span className="text-xs text-red-500 font-semibold">— (Unaccounted)<br/>Roll Call Missed</span>
                          : statuses[s.id]==="E"
                          ? <span className="text-xs text-purple-600 font-semibold">Exempt<br/>Sanctioned</span>
                          : <span className="text-xs text-green-600 font-semibold">✓ {s.arrival} On Time</span>
                        }
                      </td>
                      <td className="py-3 pl-3">
                        {statuses[s.id]==="A"
                          ? <span className="flex items-center gap-1 text-xs text-orange-500"><AlertTriangle size={13} aria-hidden="true" />No prior note (2nd day absent)</span>
                          : <p className="text-xs text-slate-600">{s.note}</p>
                        }
                      </td>
                      <td className="py-3 pl-3">
                        <span className={`font-semibold ${parseFloat(s.avg)>=95?"text-green-600":parseFloat(s.avg)>=90?"text-blue-600":"text-orange-500"}`}>{s.avg}</span>
                      </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 p-3 text-xs text-slate-500">
                <span>Showing 1–5 of 42 student records in SSS 2A</span>
                <span>Last Saved: Today at 08:15 AM by Mrs. Chioma Okafor</span>
                <div className="flex gap-1">
                  {["1","2","3","…","9"].map(p=><button key={p} className={`rounded-md px-2.5 py-1 ${p==="1"?"bg-brand text-white":"bg-slate-100"}`}>{p}</button>)}
                </div>
              </div>
            </section>

            {/* period breakdown */}
            <section className="card">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="font-semibold">Today's Subject Period Breakdown (SSS 2 Gold)</h2>
                  <p className="text-xs text-slate-500">Cross-subject headcount tracking across timetable schedule</p>
                </div>
                <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-brand">Term 1 • Week 5 Schedule</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {period:"Period 1 (08:30)", sub:"Mathematics", teacher:"Mrs. Chioma Okafor", count:"41/42", status:"Completed", sc:"text-green-600"},
                  {period:"Period 2 (09:20)", sub:"Physics", teacher:"Mrs. Chioma Okafor", count:"41/42", status:"Completed", sc:"text-green-600"},
                  {period:"Period 3 (10:10)", sub:"Chemistry", teacher:"Mr. Babatunde K.", count:"41/42", status:"In Progress", sc:"text-orange-500"},
                  {period:"Period 4 (11:30)", sub:"English Language", teacher:"Mrs. Veronica Ade", count:"Scheduled", status:"Upcoming", sc:"text-slate-400"},
                ].map((p,i)=>(
                  <div key={i} className="rounded-xl border border-slate-200 p-3">
                    <p className="text-[11px] text-slate-500 mb-0.5">{p.period}</p>
                    <p className={`text-[11px] font-semibold ${p.sc}`}>{p.status}</p>
                    <p className="font-bold mt-0.5">{p.sub}</p>
                    <p className="text-xs text-slate-500">{p.teacher} • {p.count}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* right panel */}
          {alertOpen && (
            <aside className="flex flex-col gap-4">
              <section className="card">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-red-500"/>
                    <h2 className="text-sm font-semibold text-red-600">Active Attention Required</h2>
                  </div>
                  <div className="flex gap-1">
                    <button className="icon-btn" aria-label="Expand attendance details" onClick={()=>toast("Expanding...")}><Expand size={14} /></button>
                    <button className="icon-btn" onClick={()=>setAlertOpen(false)}><X size={15}/></button>
                  </div>
                </div>

                <div className="rounded-xl bg-indigo-50 p-3 mb-4">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="grid size-11 flex-none place-items-center rounded-full bg-red-100 text-sm font-bold text-red-600">AI</span>
                    <div>
                      <p className="font-bold">Abubakar Ibrahim</p>
                      <p className="text-xs text-slate-500">MIS/2024/0091 • SSS 2 Gold</p>
                      <p className="text-xs text-brand">House: Blue Nile • Desk #14</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-1 text-center text-xs mb-3">
                    {[["DAYS","25","text-slate-700"],["PRESENT","21","text-green-600"],["ABSENT","3","text-red-600"],["LATE","1","text-orange-500"]].map(([l,v,c])=>(
                      <div key={l}><p className="text-slate-400">{l}</p><p className={`font-bold text-lg ${c}`}>{v}</p></div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-red-200 bg-red-50 p-2.5 mb-3">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-red-600"><AlertTriangle size={14} aria-hidden="true" />Critical Alert: 2 Consecutive Days Absent</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">Automated compliance threshold: 3 unexcused days triggers Dean of Students referral.</p>
                  </div>

                  <p className="text-[11px] font-semibold text-slate-500 mb-2">Attendance Log (October 2026) Mon – Fri Cycle</p>
                  <div className="rounded-xl bg-white border border-slate-200 p-2 text-[10px] font-mono mb-3">
                    <div className="grid grid-cols-5 gap-1 text-center text-slate-400 mb-1">
                      {["Mon","Tue","Wed","Thu","Fri"].map(d=><span key={d}>{d}</span>)}
                    </div>
                    {[[28,29,30,1,2],[5,6,7,8,9]].map((week,wi)=>(
                      <div key={wi} className="grid grid-cols-5 gap-1 text-center mb-1">
                        {week.map((day,di)=>{
                          const isAbsent = (wi===1&&di===0)||(wi===1&&di===1);
                          const isLate = wi===0&&di===4;
                          const isToday = wi===1&&di===2;
                          return (
                            <span key={day} className={`rounded py-1 font-bold ${isAbsent?"bg-red-100 text-red-600":isLate?"bg-yellow-100 text-yellow-700":isToday?"bg-brand text-white":day>7?"text-slate-200":"text-slate-700"}`}>{day}<br/><span className="font-normal text-[8px]">{isAbsent?"●":isLate?"●":"●"}</span></span>
                          );
                        })}
                      </div>
                    ))}
                    <div className="flex gap-3 justify-center mt-1 text-[9px]">
                      {[["bg-green-500","Present"],["bg-yellow-400","Late"],["bg-red-500","Absent"],["bg-purple-400","Excused"]].map(([c,l])=>(
                        <span key={l} className="flex items-center gap-1"><i className={`size-2 rounded-full ${c}`}/>{l}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-2">Incident Audit Trail</p>
                    <ul className="relative pl-4 space-y-3 before:absolute before:left-1.5 before:top-1 before:bottom-1 before:w-0.5 before:bg-slate-200">
                      {AUDIT_LOG.map((a,i)=>(
                        <li key={i} className="relative">
                          <span className={`absolute -left-4 top-1 size-2.5 rounded-full ring-2 ring-white ${a.dot}`}/>
                          <p className="text-[11px] text-slate-500">{a.time}</p>
                          <p className="text-xs font-bold">{a.event}</p>
                          <p className="text-[11px] text-slate-600 leading-snug">{a.detail}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-200 p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-2">Guardian Outreach</p>
                    <p className="font-semibold text-sm">Mallam Yusuf Abubakar</p>
                    <p className="text-xs text-brand font-mono">0805 444 1122</p>
                    <div className="flex gap-2 mt-2">
                      <button className="btn btn-ghost btn-sm flex-1 justify-center text-xs" onClick={()=>toast("Calling parent...")}><Phone size={14} /> Call Parent</button>
                      <button className="btn btn-primary btn-sm flex-1 justify-center text-xs" onClick={()=>toast("Resending SMS...")}><Smartphone size={14} /> Resend SMS</button>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <span className="text-slate-500">Escalation path:</span>
                      <button className="font-semibold text-brand hover:underline" onClick={()=>toast("Referring to VP Pastoral...")}>Refer to VP Pastoral →</button>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold mb-2 flex justify-between"><span>Weekly Attendance Rhythm</span><span className="text-brand">Class Avg 95.4%</span></h3>
                  <div className="flex items-end gap-1.5 h-16">
                    {WEEKLY.map((w,i)=>(
                      <div key={i} className="flex flex-1 flex-col items-center gap-1">
                        <div className={`w-full rounded-t-md ${i===2?"bg-brand":"bg-purple-300"}`} style={{height:`${w.pct/100*52}px`}}/>
                        <span className={`text-[10px] font-medium ${i===2?"text-brand font-bold":"text-slate-500"}`}>{w.day}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}