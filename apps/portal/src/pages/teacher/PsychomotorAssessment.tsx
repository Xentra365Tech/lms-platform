import { useState } from "react";
import {
  Search, BookOpen, Zap, Save, CheckCircle2,
  ShieldCheck, Clock, AlertTriangle, MoreHorizontal, Lightbulb, FileText, Info,
} from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";

type TraitKey = "punctuality" | "neatness" | "honesty" | "leadership" | "sports" | "arts" | "dexterity";
type TraitRow = {
  roll: string;
  initials: string;
  name: string;
  gender: string;
  id: string;
  ratings: Record<TraitKey, number | null>;
  remark: string;
  status: "signed" | "flagged" | "pending";
};

const TRAITS_AFFECTIVE: TraitKey[] = ["punctuality", "neatness", "honesty", "leadership"];
const TRAITS_PSYCHOMOTOR: TraitKey[] = ["sports", "arts", "dexterity"];
const TRAIT_KEYS: TraitKey[] = [...TRAITS_AFFECTIVE, ...TRAITS_PSYCHOMOTOR];

const INITIAL_TRAIT_ROWS: TraitRow[] = [
  {
    roll: "01",
    initials: "AS",
    name: "Adebayo Samuel",
    gender: "M",
    id: "MIS/2024/0142",
    ratings: { punctuality: 5, neatness: 5, honesty: 5, leadership: 4, sports: 4, arts: 3, dexterity: 5 },
    remark: "A well-behaved, dependable student",
    status: "signed",
  },
  {
    roll: "02",
    initials: "OC",
    name: "Okonkwo Chidimma",
    gender: "F",
    id: "MIS/2024/0188",
    ratings: { punctuality: 4, neatness: 5, honesty: 5, leadership: 5, sports: 3, arts: 5, dexterity: 4 },
    remark: "Exemplary character, shows exceptio",
    status: "signed",
  },
  {
    roll: "03",
    initials: "AI",
    name: "Abubakar Ibrahim",
    gender: "M",
    id: "MIS/2024/0091",
    ratings: { punctuality: 2, neatness: 3, honesty: 3, leadership: 2, sports: 5, arts: 2, dexterity: 3 },
    remark: "Outstanding in athletics, but requires",
    status: "flagged",
  },
  {
    roll: "04",
    initials: "DM",
    name: "Danjuma Mary",
    gender: "F",
    id: "MIS/2024/0204",
    ratings: { punctuality: 4, neatness: 4, honesty: 4, leadership: 3, sports: 3, arts: 3, dexterity: 4 },
    remark: "Consistent, polite, and diligent; mainta",
    status: "signed",
  },
  {
    roll: "05",
    initials: "OC",
    name: "Okafor Chinedu",
    gender: "M",
    id: "MIS/2024/0165",
    ratings: { punctuality: 4, neatness: 4, honesty: 5, leadership: 4, sports: 3, arts: 3, dexterity: 5 },
    remark: "Demonstrates exceptional technical d",
    status: "signed",
  },
  {
    roll: "06",
    initials: "BF",
    name: "Bello Fatima",
    gender: "F",
    id: "MIS/2024/0112",
    ratings: { punctuality: 3, neatness: 4, honesty: 4, leadership: 3, sports: null, arts: 3, dexterity: null },
    remark: "Awaiting PE coach practical assessme",
    status: "pending",
  },
];

export default function AffectivePsychomotor() {
  const toast = useToast();
  const [rows, setRows] = useState<TraitRow[]>(INITIAL_TRAIT_ROWS);
  const [domainView, setDomainView] = useState("Combined Matrix");
  const [statusFilter, setStatusFilter] = useState("All (42)");
  const [q, setQ] = useState("");

  const setTraitScore = (id, trait, score) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ratings: { ...r.ratings, [trait]: score } } : r))
    );
  };

  const setRemark = (id, remark) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, remark } : r)));
  };

  const applyDefaultRatings = () => {
    setRows((prev) =>
      prev.map((r) => {
        const nextRatings = { ...r.ratings };
        TRAIT_KEYS.forEach((key) => {
          if (nextRatings[key] === null) nextRatings[key] = 4;
        });
        return { ...r, ratings: nextRatings, status: r.status === "pending" ? "signed" : r.status };
      })
    );
    toast("Default 4.0 ratings applied to unset traits!");
  };

  const showAffective = domainView !== "Psychomotor Domain Only";
  const showPsychomotor = domainView !== "Affective Domain Only";

  const filtered = rows.filter((r) => {
    if (q && !r.name.toLowerCase().includes(q.toLowerCase()) && !r.id.toLowerCase().includes(q.toLowerCase())) {
      return false;
    }
    if (statusFilter.startsWith("Completed")) return r.status === "signed";
    if (statusFilter.startsWith("Pending")) return r.status === "pending";
    if (statusFilter.startsWith("Flagged")) return r.status === "flagged";
    return true;
  });

  const getScoreStyle = (val, active) => {
    if (!active) return "bg-slate-100 text-slate-400 hover:bg-slate-200";
    if (val >= 4) return "bg-brand text-white";
    if (val === 3) return "bg-slate-800 text-white";
    return "bg-slate-700 text-white";
  };

  return (
    <div className="-m-4 sm:-m-6">
      <TeacherBreadcrumb items={[{ label: "Student Assessment & Gradebook" }, { label: "Affective & Psychomotor Domain" }]} />

      <div className="min-h-screen bg-indigo-50/50 p-4 sm:p-6">
        {/* Header */}
        <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Affective & Psychomotor Domain</h1>
            <p className="mt-1 text-sm text-slate-500">
              Score behavioral traits, character virtues, and practical/physical skills (1–5 Scale) for terminal report card generation and WAEC/NECO holistic assessment.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button className="btn btn-ghost text-sm" onClick={() => toast("Viewing 1–5 WAEC/NECO rating rubric...")}>
              <BookOpen size={14} /> View Rating Guidelines
            </button>
            <button className="btn btn-ghost text-sm" onClick={applyDefaultRatings}>
              <Zap size={14} /> Auto Default Ratings
            </button>
            <button className="btn btn-primary text-sm" onClick={() => toast("Term behavioral reports saved!")}>
              <Save size={14} /> Save Term Reports
            </button>
          </div>
        </div>

        {/* Selectors & Matrix Switcher */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-2.5">
            <div className="flex flex-wrap gap-2">
              <select className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold outline-none">
                <option>SSS 2 - Gold (Form Class | 42 Students)</option>
              </select>
              <select className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold outline-none">
                <option>2026/2027 Session - Term 1</option>
              </select>
            </div>

            <div className="inline-flex flex-wrap gap-1 rounded-xl bg-white p-1 shadow-xs">
              {["Combined Matrix", "Affective Domain Only", "Psychomotor Domain Only"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setDomainView(tab)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    domainView === tab ? "bg-indigo-50 text-brand" : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {tab} {tab === "Combined Matrix" && <span className="ml-1 rounded-full bg-indigo-100 px-1.5 text-[10px]">42</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-[11px] font-semibold text-brand">
              • Last saved: Just now (Auto-sync)
            </span>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-[11px] font-semibold text-blue-700">
              <Info size={13} aria-hidden="true" /> 4 PENDING REVIEW
            </span>
          </div>
        </div>

        {/* Rating Key Legend */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-white px-4 py-3 text-xs shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-slate-400">RATING KEY:</span>
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-semibold text-brand">• 5 = Excellent</span>
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-semibold text-ink">• 4 = Very Good</span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-700">• 3 = Good / Average</span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-600">• 2 = Fair / Needs Imp.</span>
            <span className="rounded-full bg-red-100 px-2.5 py-0.5 font-semibold text-red-600">• 1 = Poor / Remedial</span>
          </div>
          <span className="flex items-center gap-1 text-slate-400"><Lightbulb size={13} aria-hidden="true" /> Click 1–5 pills or press keys 1–5 on keyboard to quickly rate active cell.</span>
        </div>

        {/* 3 KPI Cards */}
        <div className="mb-5 grid gap-4 lg:grid-cols-3">
          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Evaluation Progress</span>
              <CheckCircle2 size={16} className="text-brand" />
            </div>
            <p className="mt-1 text-2xl font-bold">
              38 <span className="text-sm font-normal text-slate-400">/ 42 Students</span>
            </p>
            <div className="mt-2.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-ink">90.5% Complete</span>
              <span className="font-semibold text-brand">4 Pending</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div className="h-full rounded-full bg-brand" style={{ width: "90.5%" }} />
            </div>
            <p className="mt-2 text-xs text-slate-400">4 student rating forms pending terminal verification.</p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Dominant Class Strength</span>
              <ShieldCheck size={16} className="text-brand" />
            </div>
            <p className="mt-1 text-xl font-bold">Leadership & Neatness</p>
            <div className="mt-2 flex items-center gap-2 text-xs">
              <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-bold text-brand">Avg 4.6 / 5.0</span>
              <span className="font-semibold text-brand">Exemplary Tier</span>
            </div>
            <p className="mt-2 text-xs text-slate-400">
              Class displays exceptional decorum and mutual teamwork in pastoral inspections.
            </p>
          </div>

          <div className="card">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Area Needing Improvement</span>
              <Clock size={16} className="text-red-500" />
            </div>
            <p className="mt-1 text-xl font-bold">Punctuality & Assembly</p>
            <div className="mt-2 flex items-center gap-2 text-xs">
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-bold text-ink">Avg 3.4 / 5.0</span>
              <span className="font-semibold text-red-600">Priority Focus</span>
            </div>
            <p className="mt-2 text-xs text-slate-400">
              6 students flagged for frequent morning roll-call tardiness and delay.
            </p>
          </div>
        </div>

        {/* Matrix Card */}
        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {/* Search & Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4">
            <div className="space-y-2.5">
              <label className="flex w-72 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-500">
                <Search size={14} />
                <input
                  className="flex-1 bg-transparent text-xs text-ink outline-none"
                  placeholder="Search student by name or admission #..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </label>

              <div className="flex flex-wrap gap-1.5">
                {["All (42)", "Completed (38)", "Pending (4)", "Flagged Tardiness (6)"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setStatusFilter(f)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      statusFilter === f
                        ? "bg-indigo-100 text-brand"
                        : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={applyDefaultRatings}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-ink hover:bg-slate-100"
              >
                Apply Preset to Selected ▾
              </button>
              <span className="text-xs text-slate-400">42 of 42 Records</span>
            </div>
          </div>

          {/* Grouped Matrix Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-285 border-collapse text-sm">
              <thead>
                {/* Group Header */}
                <tr className="border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider">
                  <th colSpan={2} className="bg-slate-50 py-2 pl-4 text-left text-slate-500">
                    STUDENT PARTICULARS
                  </th>
                  {showAffective && (
                    <th colSpan={4} className="bg-indigo-100/80 py-2 text-center text-brand">
                      AFFECTIVE DOMAIN: BEHAVIORAL TRAITS & SOCIAL VIRTUES
                    </th>
                  )}
                  {showPsychomotor && (
                    <th colSpan={3} className="bg-slate-100 py-2 text-center text-slate-700">
                      PSYCHOMOTOR DOMAIN: PRACTICAL & PHYSICAL SKILLS
                    </th>
                  )}
                  <th colSpan={3} className="bg-indigo-50/70 py-2 text-center text-slate-600">
                    EVALUATION SUMMARY & REMARKS
                  </th>
                </tr>

                {/* Sub-headers */}
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                  <th className="py-2.5 pl-4 text-left">#</th>
                  <th className="py-2.5 text-left">STUDENT NAME & ID</th>
                  {showAffective &&
                    TRAITS_AFFECTIVE.map((t) => (
                      <th key={t} className="py-2.5 text-center">
                        {t}
                      </th>
                    ))}
                  {showPsychomotor &&
                    TRAITS_PSYCHOMOTOR.map((t) => (
                      <th key={t} className="py-2.5 text-center">
                        {t === "arts" ? "ARTS / MUSIC" : t}
                      </th>
                    ))}
                  <th className="py-2.5 text-center">TRAIT MEAN</th>
                  <th className="py-2.5 text-left">FORM TUTOR GENERAL REMARK</th>
                  <th className="py-2.5 pr-4 text-center" />
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filtered.map((r) => {
                  const vals = Object.values(r.ratings).filter((v) => v !== null);
                  const unsetCount = Object.values(r.ratings).filter((v) => v === null).length;
                  const mean = vals.length ? (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : null;
                  const tierLabel =
                    unsetCount > 0
                      ? `${unsetCount} TRAITS UNSET`
                      : Number(mean) >= 4.0
                      ? "DISTINCTION"
                      : Number(mean) >= 3.5
                      ? "COMMENDABLE"
                      : "NEEDS IMP.";

                  return (
                    <tr key={r.id} className="hover:bg-slate-50/60">
                      <td className="py-3.5 pl-4 text-xs font-semibold text-slate-400">{r.roll}</td>
                      <td className="py-3.5">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`grid size-9 flex-none place-items-center rounded-full text-xs font-bold ${
                              r.status === "flagged"
                                ? "bg-red-100 text-red-600"
                                : "bg-indigo-100 text-brand"
                            }`}
                          >
                            {r.initials}
                          </span>
                          <div>
                            <p className="font-semibold text-ink">
                              {r.name}{" "}
                              <span className="ml-1 rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-brand">
                                {r.gender}
                              </span>
                            </p>
                            <p className="text-[11px] text-slate-400">{r.id}</p>
                          </div>
                        </div>
                      </td>

                      {/* Affective 1-5 Pills */}
                      {showAffective &&
                        TRAITS_AFFECTIVE.map((t) => (
                          <td key={t} className="py-3.5 text-center">
                            <div className="inline-flex gap-0.5 rounded-lg bg-slate-100 p-0.5">
                              {[1, 2, 3, 4, 5].map((num) => (
                                <button
                                  key={num}
                                  onClick={() => setTraitScore(r.id, t, num)}
                                  className={`size-5 rounded text-[10px] font-bold transition-colors ${getScoreStyle(
                                    num,
                                    r.ratings[t] === num
                                  )}`}
                                >
                                  {num}
                                </button>
                              ))}
                            </div>
                          </td>
                        ))}

                      {/* Psychomotor 1-5 Pills */}
                      {showPsychomotor &&
                        TRAITS_PSYCHOMOTOR.map((t) => (
                          <td key={t} className="py-3.5 text-center">
                            <div className="inline-flex gap-0.5 rounded-lg bg-slate-100 p-0.5">
                              {[1, 2, 3, 4, 5].map((num) => (
                                <button
                                  key={num}
                                  onClick={() => setTraitScore(r.id, t, num)}
                                  className={`size-5 rounded text-[10px] font-bold transition-colors ${getScoreStyle(
                                    num,
                                    r.ratings[t] === num
                                  )}`}
                                >
                                  {num}
                                </button>
                              ))}
                            </div>
                          </td>
                        ))}

                      {/* Trait Mean */}
                      <td className="py-3.5 text-center">
                        {unsetCount > 0 ? (
                          <div>
                            <span className="inline-block rounded-lg bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-slate-500">
                              -- Pending
                            </span>
                            <p className="mt-0.5 text-[9px] font-bold text-slate-400">{tierLabel}</p>
                          </div>
                        ) : (
                          <div>
                            <span
                              className={`inline-block rounded-lg px-2.5 py-1 text-xs font-bold ${
                                Number(mean) >= 4.0
                                  ? "bg-indigo-100 text-brand"
                                  : Number(mean) >= 3.5
                                  ? "bg-slate-100 text-ink"
                                  : "bg-red-50 text-red-600"
                              }`}
                            >
                              {mean} / 5.0
                            </span>
                            <p
                              className={`mt-0.5 text-[9px] font-bold ${
                                Number(mean) >= 4.0
                                  ? "text-brand"
                                  : Number(mean) >= 3.5
                                  ? "text-slate-500"
                                  : "text-red-500"
                              }`}
                            >
                              {tierLabel}
                            </p>
                          </div>
                        )}
                      </td>

                      {/* Remark */}
                      <td className="py-3.5">
                        <input
                          value={r.remark}
                          onChange={(e) => setRemark(r.id, e.target.value)}
                          className="w-52 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 outline-none focus:border-brand focus:bg-white"
                        />
                      </td>

                      {/* Status Icon */}
                      <td className="py-3.5 pr-4 text-center">
                        {r.status === "signed" && <CheckCircle2 size={16} className="inline text-brand" />}
                        {r.status === "flagged" && <AlertTriangle size={16} className="inline text-slate-700" />}
                        {r.status === "pending" && <MoreHorizontal size={16} className="inline text-slate-400" />}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Bottom Summary & Sync Footer */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="rounded-xl bg-indigo-50 px-3 py-2 font-bold text-brand">
              • 38 / 42 Records Formally Signed
            </span>
            <div>
              <p className="text-slate-400">Class Trait Mean:</p>
              <p className="font-bold text-ink">3.92 / 5.0</p>
            </div>
            <div>
              <p className="text-slate-400">Rubric: WAEC/NECO</p>
              <p className="font-semibold text-slate-700">Standard Form Tutor Scale</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs text-slate-400">Page 1 of 1 (Showing 1–42)</span>
            <button className="btn btn-ghost text-xs" onClick={() => toast("Exporting PDF trait gazette...")}>
              <FileText size={14} aria-hidden="true" /> Export PDF Trait Gazette
            </button>
            <button
              className="btn btn-primary text-xs"
              onClick={() => toast("Synced behavioral ratings to Master Report Card Generator!")}
            >
              ⇄ Sync to Master Report Card Generator
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}