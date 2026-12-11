import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search, HeartPulse, Download, Award,
  Users, AlertCircle, ShieldCheck, AlertTriangle, Phone, MessageSquare, FileText,
  Mail, MousePointerClick, Star,
} from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";

const ROSTER_ROWS = [
  {
    roll: "01",
    initials: "AS",
    name: "Adebayo Samuel",
    gender: "M",
    id: "MIS/2024/0142",
    house: "Red House (Moremi)",
    standing: "On Track",
    standingDetail: "— Grade A Mean (91% Avg)",
    standingTone: "bg-indigo-50 text-brand",
    behavior: "+4 Merits (Class Prefect & Science Quiz)",
    net: "Net Standing: +4 Pts",
    netTone: "text-brand",
    medical: "None Reported",
    medicalTone: "text-slate-400",
    guardian: "Dr. Kunle Adebayo (Father)",
    phone: "0803 123 4567",
  },
  {
    roll: "02",
    initials: "AI",
    name: "Abubakar Ibrahim",
    gender: "M",
    id: "MIS/2024/0091",
    house: "Blue House (Danfodio)",
    standing: "Academic Intervention (Math CA: 42% – E8)",
    standingTone: "bg-red-50 text-red-600 border border-red-200",
    behavior: "-1 Demerit (Tardiness - 2 Days)",
    net: "Net Standing: -1 Pt",
    netTone: "text-red-500",
    medical: "Asthmatic (Sick Bay Inhaler)",
    medicalTone: "text-red-600 font-semibold",
    guardian: "Mallam Yusuf Abubakar",
    phone: "0805 444 1122",
  },
  {
    roll: "03",
    initials: "OC",
    name: "Okonkwo Chidimma",
    gender: "F",
    id: "MIS/2024/0188",
    house: "Yellow House (Awolowo)",
    standing: "On Track",
    standingDetail: "— Grade B Mean (72% Avg)",
    standingTone: "bg-indigo-50 text-brand",
    behavior: "+2 Merits (Art Exhibition Award)",
    net: "Net Standing: +2 Pts",
    netTone: "text-brand",
    medical: "Front Row Seating (Myopia)",
    medicalTone: "text-brand font-semibold",
    guardian: "Mrs. Grace Okonkwo (Mother)",
    phone: "0802 888 3344",
  },
  {
    roll: "04",
    initials: "DM",
    name: "Danjuma Mary",
    gender: "F",
    id: "MIS/2024/0204",
    house: "Green House (Azikiwe)",
    standing: "Academic Watchlist (Algebra Remedial)",
    standingTone: "bg-indigo-50 text-brand",
    behavior: "+1 Merit (Peer Tutoring Volunteer)",
    net: "Net Standing: +1 Pt",
    netTone: "text-brand",
    medical: "Peanut Allergy (EpiPen Verified)",
    medicalTone: "text-red-600 font-semibold",
    guardian: "Col. Danjuma Bello (Guardian)",
    phone: "0809 777 5566",
  },
  {
    roll: "05",
    initials: "OC",
    name: "Okafor Chinedu",
    gender: "M",
    id: "MIS/2024/0165",
    house: "Red House (Moremi)",
    standing: "Strong Standing",
    standingDetail: "(Math CA: 81% – B2)",
    standingTone: "bg-indigo-100 text-brand",
    behavior: "+3 Merits (JETS Club Researcher)",
    net: "Net Standing: +3 Pts",
    netTone: "text-brand",
    medical: "None Reported",
    medicalTone: "text-slate-400",
    guardian: "Engr. Nnamdi Okafor",
    phone: "0803 555 7890",
  },
  {
    roll: "06",
    initials: "BF",
    name: "Bello Fatima",
    gender: "F",
    id: "MIS/2024/0112",
    house: "Yellow House (Awolowo)",
    standing: "Incomplete CA (Sick Leave – Retake Oct 08)",
    standingTone: "bg-slate-100 text-slate-600",
    behavior: "0 Net (Library Conduct Exemplary)",
    net: "Net Standing: 0 Pts",
    netTone: "text-slate-400",
    medical: "PE Waiver (Post-Malaria)",
    medicalTone: "text-brand font-semibold",
    guardian: "Hajia Aisha Bello",
    phone: "0814 222 9988",
  },
];

export default function StudentRosterBehavioral() {
  const toast = useToast();
  const nav = useNavigate();
  const [tab, setTab] = useState("Form Class Roster (SSS 2A)");
  const [pillFilter, setPillFilter] = useState("All Students (42)");
  const [cohortMode, setCohortMode] = useState("Active Cohort");
  const [q, setQ] = useState("");

  const filtered = ROSTER_ROWS.filter((r) => {
    if (
      q &&
      !r.name.toLowerCase().includes(q.toLowerCase()) &&
      !r.id.toLowerCase().includes(q.toLowerCase()) &&
      !r.house.toLowerCase().includes(q.toLowerCase()) &&
      !r.guardian.toLowerCase().includes(q.toLowerCase())
    ) {
      return false;
    }
    if (pillFilter.startsWith("Academic Risk")) return r.standing.toLowerCase().includes("intervention");
    if (pillFilter.startsWith("Disciplinary")) return r.behavior.includes("-");
    if (pillFilter.startsWith("Medical")) return r.medical !== "None Reported";
    return true;
  });

  return (
    <div className="-m-4 sm:-m-6">
      <TeacherBreadcrumb items={[{ label: "Student Engagement & Behavioral" }, { label: "Student Roster & Behavioral" }]} />

      <div className="min-h-screen bg-indigo-50/50 p-4 sm:p-6">
        {/* Header */}
        <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Student Roster & Behavioral</h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage class rosters, monitor academic risk indicators, record disciplinary logs, issue commendations, and access medical/special needs alerts.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button className="btn btn-ghost text-sm" onClick={() => setPillFilter("Medical / Special Needs (4)")}>
              <HeartPulse size={14} /> View Medical & Special Needs
            </button>
            <button className="btn btn-ghost text-sm" onClick={() => toast("Exporting SSS 2A class roster...")}>
              <Download size={14} /> Export Class Roster
            </button>
            <button className="btn btn-primary text-sm" onClick={() => nav("/teacher/issue-commendation")}>
              <Award size={14} /> + Commendation
            </button>
          </div>
        </div>

        {/* Sub-navigation Tabs & Filter Bar */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {[
            { label: "Form Class Roster (SSS 2A)", count: "42", active: true },
            { label: "Subject Roster (Physics)", count: "84" },
            { label: "Incident Audit Log", count: "14" },
          ].map((t) => (
            <button
              key={t.label}
              onClick={() => setTab(t.label)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${
                tab === t.label
                  ? "bg-white text-brand shadow-xs"
                  : "bg-white/70 text-slate-600 hover:bg-white"
              }`}
            >
              <span>{t.label}</span>
              <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-brand">
                {t.count}
              </span>
            </button>
          ))}
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-2.5">
          <select className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold outline-none">
            <option>2026/2027 Session • Term 1</option>
          </select>
          <button
            className="rounded-xl bg-ink px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
            onClick={() => toast("Opening bulk pastoral notice composer...")}
          >
            <Mail size={14} aria-hidden="true" /> Bulk Pastoral Notice ▾
          </button>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-2">
          {[
            "All Students (42)",
            "Academic Risk Flags (3)",
            "Disciplinary Alerts (2)",
            "Medical / Special Needs (4)",
          ].map((p) => (
            <button
              key={p}
              onClick={() => setPillFilter(p)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                pillFilter === p
                  ? "bg-indigo-100 text-brand"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {p}
            </button>
          ))}
          <label className="ml-auto flex min-w-64 flex-1 max-w-sm items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-400">
            <Search size={14} />
            <input
              className="flex-1 bg-transparent text-xs text-ink outline-none"
              placeholder="Search student by name, admission ID, house, or guardian..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
        </div>

        {/* 4 KPI Cards */}
        <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Total Class Roster</span>
              <Users size={16} className="text-brand" />
            </div>
            <p className="mt-1 text-2xl font-bold">42 Students</p>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-slate-500">22 Male • 20 Female</span>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-brand">
                100% Enrolled
              </span>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Academic Health Flags</span>
              <AlertCircle size={16} className="text-red-500" />
            </div>
            <p className="mt-1 text-2xl font-bold text-red-600">3 At-Risk Students</p>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-slate-500">Math/Physics CA &lt; 50%</span>
              <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[10px] font-bold text-red-600">
                Remedial Due
              </span>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Term Discipline & Merits</span>
              <Award size={16} className="text-brand" />
            </div>
            <p className="mt-1 text-2xl font-bold">12 Merits / 2 Demerits</p>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-slate-500">8 Commendations • 2 Infractions</span>
              <span className="font-bold text-brand">+10 Net Pts</span>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Active Medical/Exemption Alerts</span>
              <AlertTriangle size={16} className="text-orange-500" />
            </div>
            <p className="mt-1 text-2xl font-bold text-orange-500">4 Special Care Alerts</p>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-slate-500">2 Asthma • 1 Allergy • 1 Seating</span>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-brand">
                Sick Bay Briefed
              </span>
            </div>
          </div>
        </div>

        {/* Cohort Strip & Roster Table */}
        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-ink">Showing 42 of 42 Registered Students in SSS 2A</span>
              {["Active Cohort", "Boarders (18)", "Day Students (24)"].map((c) => (
                <button
                  key={c}
                  onClick={() => setCohortMode(c)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                    cohortMode === c ? "bg-indigo-100 text-brand" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <span className="flex items-center gap-1 text-slate-400"><MousePointerClick size={13} aria-hidden="true" /> Click student row to expand full 360° pastoral dossier</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-245 border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  <th className="py-3 pl-5 text-left">ROLL</th>
                  <th className="py-3 text-left">STUDENT DETAILS & IDENTITY</th>
                  <th className="py-3 text-left">ACADEMIC STANDING & RISK FLAG</th>
                  <th className="py-3 text-left">BEHAVIORAL & INCIDENT LOG</th>
                  <th className="py-3 text-left">MEDICAL / SPECIAL CARE PROTOCOL</th>
                  <th className="py-3 text-left">PRIMARY GUARDIAN CONTACT</th>
                  <th className="py-3 pr-5 text-right">QUICK PASTORAL ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((r) => (
                  <tr
                    key={r.id}
                    onClick={() => toast(`Opened 360° pastoral dossier for ${r.name}`)}
                    className="cursor-pointer hover:bg-indigo-50/30"
                  >
                    <td className="py-4 pl-5 text-xs font-semibold text-slate-400">{r.roll}</td>
                    <td className="py-4">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-9 flex-none place-items-center rounded-full bg-indigo-100 text-xs font-bold text-brand">
                          {r.initials}
                        </span>
                        <div>
                          <p className="font-semibold text-ink">
                            {r.name}{" "}
                            <span className="ml-1 text-[11px] font-bold text-brand">{r.gender}</span>
                          </p>
                          <p className="text-[11px] text-slate-400">{r.id}</p>
                          <p className="text-[11px] text-slate-500">{r.house}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${r.standingTone}`}>
                        • {r.standing}
                      </span>
                      {r.standingDetail && (
                        <p className="mt-1 text-[11px] text-slate-500">{r.standingDetail}</p>
                      )}
                    </td>
                    <td className="py-4 text-xs">
                      <p className="flex items-center gap-1 font-semibold text-ink"><Star size={13} aria-hidden="true" /> {r.behavior}</p>
                      <p className={`mt-0.5 text-[11px] font-semibold ${r.netTone}`}>{r.net}</p>
                    </td>
                    <td className="py-4 text-xs">
                      <span className={r.medicalTone}>{r.medical}</span>
                    </td>
                    <td className="py-4 text-xs">
                      <p className="font-semibold text-ink">{r.guardian}</p>
                      <p className="text-[11px] text-slate-500">{r.phone}</p>
                      <div className="mt-1 flex gap-2 text-slate-400">
                        <Phone size={12} />
                        <MessageSquare size={12} />
                      </div>
                    </td>
                    <td className="py-4 pr-5 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center gap-1.5 text-slate-500">
                        <button
                          className="icon-btn"
                          title="Issue Commendation"
                          onClick={() => nav("/teacher/issue-commendation")}
                        >
                          <Award size={14} />
                        </button>
                        <button
                          className="icon-btn"
                          title="View Pastoral Note"
                          onClick={() => toast(`Viewing pastoral note for ${r.name}`)}
                        >
                          <FileText size={14} />
                        </button>
                        <button
                          className="icon-btn"
                          title="Compliance Status"
                          onClick={() => toast(`${r.name} record verified`)}
                        >
                          <ShieldCheck size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3.5 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-bold text-ink">42 Students Enrolled</span>
              <span>•</span>
              <span className="font-semibold text-red-600">3 Active Interventions</span>
              <span>•</span>
              <span className="font-semibold text-brand">4 Special Care Protocols Signed</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-semibold text-brand">
                ✓ FORM TUTOR SIGN-OFF: TERM 1 WEEK 8 VERIFIED
              </span>
              <div className="flex items-center gap-1">
                <button className="icon-btn">‹</button>
                <span className="rounded-lg bg-indigo-50 px-2.5 py-1 font-semibold text-brand">Page 1 of 1</span>
                <button className="icon-btn">›</button>
              </div>
              <button
                className="rounded-xl bg-ink px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90"
                onClick={() => toast("Exporting official behavioral register...")}
              >
                <Download size={14} aria-hidden="true" /> Export Official Register
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}