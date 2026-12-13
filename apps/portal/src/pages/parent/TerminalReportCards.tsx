import { useState } from "react";
import { Award, ChevronRight, Download } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import ChildSwitcher, { CHILDREN_LIST } from "../../components/ChildSwitcher.tsx";

interface SubjectReport {
  subject: string;
  ca: number;
  exam: number;
  total: number;
  grade: string;
  remark: string;
}

interface ChildReport {
  avg: string;
  rank: string;
  attendance: string;
  tutor: string;
  remark: string;
  subjects: SubjectReport[];
}

const REPORTS_BY_CHILD: Record<string, ChildReport> = {
  samuel: {
    avg: "88.4%",
    rank: "2nd of 42",
    attendance: "98.2%",
    tutor: "Mrs. Chioma Okafor",
    remark: "Samuel shows strong analytical ability across STEM subjects and leads the Robotics team well.",
    subjects: [
      { subject: "Mathematics", ca: 36, exam: 55, total: 91, grade: "A1", remark: "Distinction" },
      { subject: "Physics", ca: 35, exam: 54, total: 89, grade: "A1", remark: "Distinction" },
      { subject: "Further Mathematics", ca: 34, exam: 53, total: 87, grade: "A1", remark: "Excellent" },
      { subject: "Chemistry", ca: 33, exam: 52, total: 85, grade: "A1", remark: "Excellent" },
    ],
  },
  grace: {
    avg: "91.2%",
    rank: "3rd of 40",
    attendance: "100%",
    tutor: "Mr. Tunde Bakare",
    remark: "Grace maintains perfect attendance and strong scores in Basic Science and Mathematics.",
    subjects: [
      { subject: "Basic Science", ca: 38, exam: 56, total: 94, grade: "A1", remark: "Distinction" },
      { subject: "Mathematics", ca: 36, exam: 54, total: 90, grade: "A1", remark: "Distinction" },
      { subject: "English Studies", ca: 35, exam: 53, total: 88, grade: "A1", remark: "Excellent" },
      { subject: "Civic & Social Studies", ca: 37, exam: 56, total: 93, grade: "A1", remark: "Distinction" },
    ],
  },
};

export default function TerminalReportCards() {
  const toast = useToast();
  const [childId, setChildId] = useState(CHILDREN_LIST[0].id);
  const [multiMode, setMultiMode] = useState(false);

  const child = CHILDREN_LIST.find((candidate) => candidate.id === childId) ?? CHILDREN_LIST[0];
  const report = REPORTS_BY_CHILD[child.id];

  return (
    <div className="-m-4 sm:-m-6">
      <div className="border-b border-slate-100 bg-white px-6 py-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Academic Performance Tracking</span>
          <ChevronRight size={14} />
          <b className="text-ink">Terminal Report Cards</b>
        </div>
      </div>

      <div className="min-h-screen space-y-5 bg-indigo-50/50 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Terminal Report Cards</h1>
            <p className="mt-1 text-sm text-slate-500">
              Continuous Assessment (CA), subject grades, and term summary for {child.name}.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary text-xs"
            onClick={() => toast(`Downloading ${child.name}'s report card PDF...`)}
          >
            <Download size={13} /> Download Report Card
          </button>
        </div>

        <ChildSwitcher
          selectedId={child.id}
          onSelect={setChildId}
          showMultiOption={multiMode}
          onToggleMultiOption={() => setMultiMode((current) => !current)}
        />

        <div className="grid gap-4 sm:grid-cols-4">
          <div className="card">
            <p className="text-[10px] font-bold uppercase text-slate-400">TERM AVERAGE</p>
            <p className="mt-1 text-2xl font-extrabold text-brand">{report.avg}</p>
            <p className="text-xs text-slate-500">2026/2027 • Term 1</p>
          </div>
          <div className="card">
            <p className="text-[10px] font-bold uppercase text-slate-400">CLASS POSITION</p>
            <p className="mt-1 text-2xl font-extrabold text-ink">{report.rank}</p>
            <p className="text-xs text-slate-500">{child.classLabel}</p>
          </div>
          <div className="card">
            <p className="text-[10px] font-bold uppercase text-slate-400">ATTENDANCE</p>
            <p className="mt-1 text-2xl font-extrabold text-ink">{report.attendance}</p>
            <p className="text-xs text-slate-500">Term Roll Call</p>
          </div>
          <div className="card">
            <p className="text-[10px] font-bold uppercase text-slate-400">FORM TUTOR</p>
            <p className="mt-1 text-base font-bold text-ink">{report.tutor}</p>
            <p className="text-xs text-brand">Verified</p>
          </div>
        </div>

        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-4">
            <h2 className="text-sm font-bold">{child.name} — Subject Scores</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-140 border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold uppercase text-slate-500">
                  <th className="py-3 pl-5 text-left">SUBJECT</th>
                  <th className="py-3 text-center">CA (40)</th>
                  <th className="py-3 text-center">EXAM (60)</th>
                  <th className="py-3 text-center">TOTAL</th>
                  <th className="py-3 text-center">GRADE</th>
                  <th className="py-3 pr-5 text-right">REMARK</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {report.subjects.map((subject) => (
                  <tr key={subject.subject} className="hover:bg-slate-50">
                    <td className="py-3.5 pl-5 font-bold text-ink">{subject.subject}</td>
                    <td className="py-3.5 text-center text-slate-600">{subject.ca}</td>
                    <td className="py-3.5 text-center text-slate-600">{subject.exam}</td>
                    <td className="py-3.5 text-center font-extrabold text-brand">{subject.total}%</td>
                    <td className="py-3.5 text-center">
                      <span className="rounded bg-indigo-50 px-2 py-0.5 font-bold text-brand">{subject.grade}</span>
                    </td>
                    <td className="py-3.5 pr-5 text-right text-slate-500">{subject.remark}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 bg-indigo-50/40 px-5 py-4 text-xs">
            <p className="font-bold text-ink">
              <Award size={14} className="mr-1 inline text-brand" /> Form Tutor Remark ({report.tutor}):
            </p>
            <p className="mt-1 leading-relaxed text-slate-600">{report.remark}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
