import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search, Calculator, ArrowUpDown, Send, MoreVertical,
  TrendingUp, Award, ListChecks, Clock, FileText, Save, Keyboard, AlertTriangle,
} from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";

const INITIAL_GRADEBOOK = [
  {
    roll: "01",
    initials: "AS",
    name: "Adebayo Samuel",
    gender: "M",
    id: "MIS/2024/0142",
    ca1: 14,
    ca2: 15,
    project: 9,
    exam: 53,
    rank: "1st",
    remark: "An outstanding result, demonstrate...",
  },
  {
    roll: "02",
    initials: "OC",
    name: "Okonkwo Chidimma",
    gender: "F",
    id: "MIS/2024/0188",
    ca1: 11,
    ca2: 12,
    project: 8,
    exam: 41,
    rank: "12th",
    remark: "Very good performance with st...",
  },
  {
    roll: "03",
    initials: "OC",
    name: "Okafor Chinedu",
    gender: "M",
    id: "MIS/2024/0165",
    ca1: 13,
    ca2: 14,
    project: 8,
    exam: 46,
    rank: "5th",
    remark: "Commendable effort, consisten...",
  },
  {
    roll: "04",
    initials: "DM",
    name: "Danjuma Mary",
    gender: "F",
    id: "MIS/2024/0204",
    ca1: 9,
    ca2: 8,
    project: 6,
    exam: 32,
    rank: "28th",
    remark: "Satisfactory work, needs to imp...",
  },
  {
    roll: "05",
    initials: "AI",
    name: "Abubakar Ibrahim",
    gender: "M",
    id: "MIS/2024/0091",
    alert: true,
    ca1: 6,
    ca2: 7,
    project: 5,
    exam: 24,
    rank: "40th",
    remark: "Requires urgent remedial interv...",
  },
  {
    roll: "06",
    initials: "BF",
    name: "Bello Fatima",
    gender: "F",
    id: "MIS/2024/0112",
    medExcused: true,
    ca1: 12,
    ca2: "MED-EXC",
    project: 7,
    exam: 45,
    rank: "--",
    remark: "Excused sick leave for CA 2; te...",
  },
];

const getWaecGrade = (score) => {
  if (score >= 75) return { grade: "A1", style: "bg-green-100 text-green-700" };
  if (score >= 70) return { grade: "B2", style: "bg-indigo-100 text-brand" };
  if (score >= 65) return { grade: "B3", style: "bg-indigo-100 text-brand" };
  if (score >= 50) return { grade: "C5", style: "bg-orange-100 text-orange-700" };
  if (score >= 40) return { grade: "E8", style: "bg-red-100 text-red-600" };
  return { grade: "F9", style: "bg-red-100 text-red-700" };
};

export default function GradebookCA() {
  const toast = useToast();
  const nav = useNavigate();
  const [rows, setRows] = useState(INITIAL_GRADEBOOK);
  const [q, setQ] = useState("");
  const [tierFilter, setTierFilter] = useState("All (42)");
  const [jumpRoll, setJumpRoll] = useState("01");

  const updateScore = (id, key, val, max) => {
    const num = Math.max(0, Math.min(max, Number(val) || 0));
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [key]: num } : r)));
  };

  const updateRemark = (id, remark) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, remark } : r)));
  };

  const filtered = rows.filter((r) => {
    if (q && !r.name.toLowerCase().includes(q.toLowerCase()) && !r.id.toLowerCase().includes(q.toLowerCase())) {
      return false;
    }
    const caTotal = (Number(r.ca1) || 0) + (Number(r.ca2) || 0) + (Number(r.project) || 0);
    const overall = caTotal + (Number(r.exam) || 0);
    if (tierFilter.startsWith("Distinction")) return !r.medExcused && overall >= 75;
    if (tierFilter.startsWith("Credit")) return !r.medExcused && overall >= 50 && overall < 75;
    if (tierFilter.startsWith("At-Risk")) return !r.medExcused && overall < 50;
    return true;
  });

  return (
    <div className="-m-4 sm:-m-6">
      <TeacherBreadcrumb items={[{ label: "Student Assessment & Gradebook" }, { label: "Gradebook & Continuous Assessment" }]} />

      <div className="min-h-screen bg-indigo-50/50 p-4 sm:p-6">
        {/* Header */}
        <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Gradebook & Continuous Assessment</h1>
            <p className="mt-1 text-sm text-slate-500">
              Log CA test scores, practicals, projects, and termly examination marks with real-time total score calculation and automatic grade assignment (WAEC A1–F9).
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button className="btn btn-primary text-sm" onClick={() => nav("/teacher/gradebook/entry")}>
              Enter CA / Exam Marks
            </button>
            <button className="btn btn-ghost text-sm" onClick={() => toast("Class ranks recalculated!")}>
              <Calculator size={14} /> Auto-Calculate Ranks
            </button>
            <button className="btn btn-ghost text-sm" onClick={() => toast("Opening CSV/Excel import-export...")}>
              <ArrowUpDown size={14} /> Import/Export
            </button>
            <button className="btn btn-primary text-sm" onClick={() => toast("Submitted marksheet to HOD for approval!")}>
              <Send size={14} /> Submit for Approval
            </button>
          </div>
        </div>

        {/* Selectors & Sync Status */}
        <div className="mb-5 flex flex-wrap items-center gap-2.5">
          <select className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold outline-none">
            <option>2026/2027 Session - Term 1</option>
          </select>
          <select className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold outline-none">
            <option>SSS 2 - Gold (42 Students)</option>
          </select>
          <select className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold outline-none">
            <option>∑ Mathematics</option>
            <option>Physics</option>
          </select>

          <div className="ml-auto flex flex-wrap gap-2">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-[11px] font-semibold text-brand">
              • Last saved: Just now (Auto-sync)
            </span>
            <span className="rounded-full bg-orange-100 px-3 py-1 text-[11px] font-semibold text-orange-700">
              <Clock size={13} aria-hidden="true" /> Draft - Unsubmitted
            </span>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Class Mean Score</span>
              <TrendingUp size={16} className="text-brand" />
            </div>
            <div className="mt-1 flex items-center gap-2">
              <p className="text-2xl font-bold">76.4%</p>
              <span className="rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-bold text-green-700">
                ↗ +4.2%
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between text-xs text-slate-500">
              <span>Highest: <b className="text-ink">96%</b></span>
              <span>Lowest: <b className="text-ink">48%</b></span>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>WAEC Pass Breakdown</span>
              <Award size={16} className="text-brand" />
            </div>
            <div className="mt-1 flex items-center gap-2">
              <p className="text-2xl font-bold">28 Credit+</p>
              <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-bold text-brand">
                92.8% Pass
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] font-semibold">
              <span className="text-green-600">A1: 6</span>
              <span className="text-brand">B2/B3: 22</span>
              <span className="text-orange-500">C4–C6: 11</span>
              <span className="text-red-500">Fail: 3</span>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Score Entry Completion</span>
              <ListChecks size={16} className="text-brand" />
            </div>
            <p className="mt-1 text-2xl font-bold">40/42 Students</p>
            <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-orange-600"><AlertTriangle size={13} aria-hidden="true" /> 2 pending medical test retakes</p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>HOD Lock Deadline</span>
              <Clock size={16} className="text-orange-500" />
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <p className="text-2xl font-bold text-orange-500">2 Days</p>
              <span className="text-xs font-semibold text-orange-500">Urgent</span>
            </div>
            <p className="mt-2 text-xs text-slate-500">Cutoff: Fri, 09 Oct • 04:00 PM</p>
          </div>
        </div>

        {/* Main Gradebook Table Card */}
        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {/* Search & Filter Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
            <div className="space-y-2.5">
              <label className="flex w-72 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500">
                <Search size={14} />
                <input
                  className="flex-1 bg-transparent text-xs text-ink outline-none"
                  placeholder="Search student by name or admission nu"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </label>

              <div className="flex flex-wrap gap-1.5">
                {["All (42)", "Distinction (6)", "Credit (33)", "At-Risk (3)"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTierFilter(t)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      tierFilter === t
                        ? "bg-indigo-100 text-brand"
                        : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="rounded-lg bg-indigo-50 px-3 py-1.5 font-medium text-brand">
                <Keyboard className="mr-1 inline" size={13} aria-hidden="true" /> [Tab] to jump, [Enter] to next row
              </span>
              <span className="text-slate-400">Showing 42 of 42</span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  <th className="py-3 pl-4 text-left"># ROLL</th>
                  <th className="py-3 text-left">STUDENT NAME & ID</th>
                  <th className="py-3 text-center">CA 1 /15</th>
                  <th className="py-3 text-center">CA 2 /15</th>
                  <th className="py-3 text-center">PROJECT /10</th>
                  <th className="py-3 text-center">TOTAL CA /40</th>
                  <th className="py-3 text-center">EXAM /60</th>
                  <th className="bg-indigo-50/80 py-3 text-center text-brand">OVERALL /100</th>
                  <th className="py-3 text-center">GRADE</th>
                  <th className="py-3 text-center">RANK</th>
                  <th className="py-3 text-left">TEACHER REMARK</th>
                  <th className="py-3 pr-4 text-center">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((r) => {
                  const caTotal =
                    (Number(r.ca1) || 0) + (r.medExcused ? 0 : Number(r.ca2) || 0) + (Number(r.project) || 0);
                  const overall = caTotal + (Number(r.exam) || 0);
                  const waec = getWaecGrade(overall);
                  const isAtRisk = !r.medExcused && overall < 50;

                  return (
                    <tr key={r.id} className={isAtRisk ? "bg-red-50/30" : "hover:bg-slate-50/60"}>
                      <td className="py-3.5 pl-4 text-xs font-semibold text-slate-400">{r.roll}</td>
                      <td className="py-3.5">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`grid size-9 flex-none place-items-center rounded-full text-xs font-bold ${
                              r.alert
                                ? "bg-red-100 text-red-600"
                                : r.medExcused
                                ? "bg-orange-100 text-orange-700"
                                : "bg-indigo-100 text-brand"
                            }`}
                          >
                            {r.initials}
                          </span>
                          <div>
                            <p className="font-semibold text-ink">
                              {r.name}
                              {r.alert && <span className="ml-1.5 inline-block size-1.5 rounded-full bg-red-500" />}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              <span className="font-semibold text-brand">{r.gender}</span> {r.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* CA 1 */}
                      <td className="py-3.5 text-center">
                        <input
                          type="number"
                          min={0}
                          max={15}
                          value={r.ca1}
                          onChange={(e) => updateScore(r.id, "ca1", e.target.value, 15)}
                          className={`h-9 w-14 rounded-lg border border-slate-200 text-center font-bold outline-none focus:border-brand ${
                            isAtRisk ? "text-red-600" : "text-ink"
                          }`}
                        />
                      </td>

                      {/* CA 2 */}
                      <td className="py-3.5 text-center">
                        {r.medExcused ? (
                          <span className="inline-block rounded-lg border border-orange-200 bg-orange-50 px-2 py-1.5 text-[10px] font-bold leading-tight text-orange-700">
                            MED-
                            <br />
                            EXC
                          </span>
                        ) : (
                          <input
                            type="number"
                            min={0}
                            max={15}
                            value={r.ca2}
                            onChange={(e) => updateScore(r.id, "ca2", e.target.value, 15)}
                            className={`h-9 w-14 rounded-lg border border-slate-200 text-center font-bold outline-none focus:border-brand ${
                              isAtRisk ? "text-red-600" : "text-ink"
                            }`}
                          />
                        )}
                      </td>

                      {/* Project */}
                      <td className="py-3.5 text-center">
                        <input
                          type="number"
                          min={0}
                          max={10}
                          value={r.project}
                          onChange={(e) => updateScore(r.id, "project", e.target.value, 10)}
                          className={`h-9 w-14 rounded-lg border border-slate-200 text-center font-bold outline-none focus:border-brand ${
                            isAtRisk ? "text-red-600" : "text-ink"
                          }`}
                        />
                      </td>

                      {/* Total CA */}
                      <td className="py-3.5 text-center text-xs font-bold">
                        <span className={isAtRisk ? "text-red-600" : r.medExcused ? "text-orange-600" : "text-ink"}>
                          {caTotal}
                        </span>
                        <span className="text-slate-400"> / 40{r.medExcused ? "*" : ""}</span>
                      </td>

                      {/* Exam */}
                      <td className="py-3.5 text-center">
                        <input
                          type="number"
                          min={0}
                          max={60}
                          value={r.exam}
                          onChange={(e) => updateScore(r.id, "exam", e.target.value, 60)}
                          className={`h-9 w-14 rounded-lg border border-slate-200 text-center font-bold outline-none focus:border-brand ${
                            isAtRisk ? "text-red-600" : "text-ink"
                          }`}
                        />
                      </td>

                      {/* Overall */}
                      <td className="bg-indigo-50/40 py-3.5 text-center text-xs font-bold">
                        {r.medExcused ? (
                          <span className="text-orange-600">-- INC.</span>
                        ) : (
                          <>
                            <span className={isAtRisk ? "text-red-600" : "text-brand"}>{overall}</span>
                            <span className="text-slate-400"> / 100</span>
                          </>
                        )}
                      </td>

                      {/* Grade */}
                      <td className="py-3.5 text-center">
                        {r.medExcused ? (
                          <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-[10px] font-bold text-orange-700">
                            Retake Oct 08
                          </span>
                        ) : (
                          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${waec.style}`}>
                            {waec.grade}
                          </span>
                        )}
                      </td>

                      {/* Rank */}
                      <td className="py-3.5 text-center text-xs font-bold">
                        {r.rank === "1st" ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2 py-0.5 text-orange-700"><Award size={12} aria-hidden="true" /> 1st</span>
                        ) : (
                          <span className="text-slate-600">{r.rank}</span>
                        )}
                      </td>

                      {/* Remark */}
                      <td className="py-3.5">
                        <input
                          value={r.remark}
                          onChange={(e) => updateRemark(r.id, e.target.value)}
                          className={`w-48 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-brand ${
                            isAtRisk
                              ? "bg-red-50/70 text-red-600"
                              : r.medExcused
                              ? "bg-orange-50/70 text-orange-700"
                              : "bg-slate-50 text-slate-700"
                          }`}
                        />
                      </td>

                      <td className="py-3.5 pr-4 text-center">
                        <button className="icon-btn" onClick={() => toast(`Row options for ${r.name}`)}>
                          <MoreVertical size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Pagination Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span>Jump to student index:</span>
              <input
                value={jumpRoll}
                onChange={(e) => setJumpRoll(e.target.value)}
                className="w-12 rounded-lg border border-slate-200 px-2 py-1 text-center font-semibold text-ink outline-none"
              />
              <button
                onClick={() => toast(`Jumped to student #${jumpRoll}`)}
                className="rounded-lg bg-indigo-50 px-2.5 py-1 font-bold text-brand hover:bg-indigo-100"
              >
                Go
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="icon-btn">‹</button>
              <span className="rounded-lg bg-indigo-50 px-3 py-1 font-semibold text-brand">Page 1 of 1</span>
              <button className="icon-btn">›</button>
            </div>
          </div>
        </section>

        {/* Bottom WAEC Scale & Save Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-bold text-brand">WAEC Standard:</span>
            <span className="font-semibold text-slate-700">A1 (75–100)</span>
            <span>•</span>
            <span className="text-slate-600">B2 (70–74)</span>
            <span>•</span>
            <span className="text-slate-600">B3 (65–69)</span>
            <span>•</span>
            <span className="text-slate-600">C4–C6 (50–64)</span>
            <span>•</span>
            <span className="font-bold text-red-600">F9 (0–39)</span>
          </div>

          <div className="flex gap-2.5">
            <button className="btn btn-ghost text-xs" onClick={() => toast("Exporting gazette PDF...")}>
              <FileText size={14} aria-hidden="true" /> Export Gazette
            </button>
            <button
              className="rounded-xl bg-ink px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
              onClick={() => toast("Marksheet saved!")}
            >
              <Save size={14} aria-hidden="true" /> Save Marksheet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}