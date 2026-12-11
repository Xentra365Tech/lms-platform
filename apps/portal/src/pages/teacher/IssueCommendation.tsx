import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Check, Award, ClipboardList, Info, CheckSquare } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";

const STUDENTS = [
  { initials: "AS", name: "Adebayo Samuel", id: "MIS/2024/0142", house: "Red House (Moremi)", merits: 4, guardian: "Dr. Kunle Adebayo (Father)" },
  { initials: "AI", name: "Abubakar Ibrahim", id: "MIS/2024/0091", house: "Blue House (Danfodio)", merits: 1, guardian: "Mallam Yusuf Abubakar" },
  { initials: "OC", name: "Okonkwo Chidimma", id: "MIS/2024/0188", house: "Yellow House (Awolowo)", merits: 2, guardian: "Mrs. Grace Okonkwo (Mother)" },
  { initials: "DM", name: "Danjuma Mary", id: "MIS/2024/0204", house: "Green House (Azikiwe)", merits: 1, guardian: "Col. Danjuma Bello (Guardian)" },
  { initials: "OC", name: "Okafor Chinedu", id: "MIS/2024/0165", house: "Red House (Moremi)", merits: 3, guardian: "Engr. Nnamdi Okafor" },
  { initials: "BF", name: "Bello Fatima", id: "MIS/2024/0112", house: "Yellow House (Awolowo)", merits: 0, guardian: "Hajia Aisha Bello" },
];

export default function IssueCommendation() {
  const toast = useToast();
  const nav = useNavigate();
  const [selectedId, setSelectedId] = useState("MIS/2024/0142");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Leadership & Initiative");
  const [reason, setReason] = useState(
    "For taking initiative during the Physics group practical, helping classmates understand the experiment, and ensuring every team member contributed to the final presentation."
  );
  const [points, setPoints] = useState(2);
  const [notifyMode, setNotifyMode] = useState("notify");

  const student = STUDENTS.find((s) => s.id === selectedId) || STUDENTS[0];
  const filteredStudents = STUDENTS.filter(
    (s) =>
      !search ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.id.toLowerCase().includes(search.toLowerCase())
  );

  const handleIssue = () => {
    if (!reason.trim()) {
      toast("Please enter a reason for the commendation");
      return;
    }
    toast(`Issued +${points} merit points to ${student.name}!`);
    nav("/teacher/roster");
  };

  return (
    <div className="-m-4 sm:-m-6">
      <TeacherBreadcrumb items={[{ label: "Student Roster & Behavioral", to: "/teacher/roster" }, { label: "Issue Commendation" }]} />

      <div className="min-h-screen bg-indigo-50/40 p-4 sm:p-6">
        <div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          {/* Header */}
          <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h1 className="text-2xl font-bold">Issue Commendation</h1>
              <p className="mt-1 text-sm text-slate-500">
                Recognise positive behaviour and achievement. Add a commendation to a student's behavioural record.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-brand">
              <Award size={14} /> Form Class Roster (SSS 2A)
            </span>
          </div>

          {/* 2-Column Body */}
          <div className="grid gap-6 lg:grid-cols-[290px_minmax(0,1fr)]">
            {/* Left: Select Student */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <h2 className="text-sm font-bold">Select student</h2>
                  <span className="text-[11px] text-slate-400">SSS 2A • 42 students</span>
                </div>
                <p className="mb-3 text-xs text-slate-400">Choose who you would like to recognise.</p>

                <label className="mb-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-400">
                  <Search size={14} />
                  <input
                    className="flex-1 bg-transparent text-xs text-ink outline-none"
                    placeholder="Search name or admission ID"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </label>

                <div className="space-y-1.5">
                  {filteredStudents.map((s) => {
                    const active = s.id === student.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedId(s.id)}
                        className={`flex w-full items-center gap-2.5 rounded-xl p-2.5 text-left transition-colors ${
                          active
                            ? "border border-brand bg-indigo-50/80"
                            : "hover:bg-slate-50"
                        }`}
                      >
                        <span className="grid size-8 flex-none place-items-center rounded-full bg-indigo-100 text-xs font-bold text-brand">
                          {s.initials}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-bold text-ink">{s.name}</p>
                          <p className="text-[11px] text-slate-400">{s.id}</p>
                        </div>
                        {active && <Check size={15} className="text-brand" />}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-[11px] text-slate-400">
                  Showing {filteredStudents.length} of 42 students. Search to find others
                </p>
              </div>

              {/* Selected Student Record Box */}
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs">
                <p className="flex items-center gap-1 font-bold text-ink"><ClipboardList size={14} aria-hidden="true" /> Student record</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-slate-500">{student.house}</span>
                  <span className="font-bold text-brand">+{student.merits} merit points</span>
                </div>
                <p className="mt-2 text-[11px] text-slate-400">
                  <Info size={13} aria-hidden="true" /> This commendation will be added to {student.name}'s behavioural record.
                </p>
              </div>
            </div>

            {/* Right: Commendation Details */}
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold">Commendation details</h2>
                  <p className="text-xs text-slate-400">Celebrate a specific contribution, achievement or positive action.</p>
                </div>
                <span className="text-[11px] text-slate-400">* Required fields</span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    COMMENDATION FOR
                  </span>
                  <p className="text-sm font-bold text-ink">
                    {student.name} <span className="font-normal text-slate-400">• {student.id}</span>
                  </p>
                </div>
                <span className="font-bold text-brand">SSS 2A</span>
              </div>

              <label className="grid gap-1.5 text-xs font-semibold text-ink">
                Recognition category *
                <select
                  className="input h-11 text-sm font-normal"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>Leadership & Initiative</option>
                  <option>Academic Excellence</option>
                  <option>Peer Mentorship & Teamwork</option>
                  <option>Exemplary Conduct & Punctuality</option>
                </select>
                <span className="text-[11px] font-normal text-slate-400">
                  Choose the category that best reflects the student's contribution.
                </span>
              </label>

              <div className="grid gap-1.5">
                <label className="text-xs font-semibold text-ink">Reason / details *</label>
                <textarea
                  rows={4}
                  maxLength={500}
                  className="input resize-none py-2.5 text-sm"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Be specific about what the student did and why it matters.</span>
                  <span>{reason.length}/500</span>
                </div>
              </div>

              <div className="grid gap-1.5">
                <label className="text-xs font-semibold text-ink">Merit points *</label>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={points}
                      onChange={(e) => setPoints(Math.max(1, Math.min(20, Number(e.target.value) || 1)))}
                      className="w-12 text-sm font-bold text-ink outline-none"
                    />
                    <span className="text-xs text-slate-400">points</span>
                  </div>
                  <div className="text-xs">
                    <p className="text-slate-500">Positive points to recognise this achievement.</p>
                    <p className="font-semibold text-brand">
                      Current merits: +{student.merits} → After issuing: +{student.merits + points}
                    </p>
                  </div>
                </div>
              </div>

              {/* Guardian Notification */}
              <div>
                <p className="mb-2 text-xs font-semibold text-ink">Guardian notification</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setNotifyMode("notify")}
                    className={`rounded-xl border p-3.5 text-left ${
                      notifyMode === "notify"
                        ? "border-brand bg-indigo-50/70"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <p className="flex items-center gap-1 text-xs font-bold text-ink"><CheckSquare size={13} aria-hidden="true" /> Notify guardian</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">Share the commendation when issued.</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNotifyMode("silent")}
                    className={`rounded-xl border p-3.5 text-left ${
                      notifyMode === "silent"
                        ? "border-brand bg-indigo-50/70"
                        : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <p className="text-xs font-bold text-ink">○ Record only</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">Save without notifying the guardian.</p>
                  </button>
                </div>
                <p className="mt-2 text-[11px] text-slate-500">
                  <Info size={13} aria-hidden="true" /> Recipient: <b className="text-ink">{student.guardian}</b> • Primary guardian on record
                </p>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs">
                <span className="text-slate-400">Recorded by Jenny Wilson</span>
                <span className="font-semibold text-brand">
                  1 student • +{points} merit points • {notifyMode === "notify" ? "Notify guardian" : "Record only"}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-400">
                  Review the details before issuing. The commendation will appear in the Student Behaviour Log.
                </p>
                <div className="flex gap-2.5">
                  <button className="btn btn-ghost text-xs" onClick={() => nav("/teacher/roster")}>
                    Cancel
                  </button>
                  <button className="btn btn-primary text-xs" onClick={handleIssue}>
                    Issue Commendation
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}