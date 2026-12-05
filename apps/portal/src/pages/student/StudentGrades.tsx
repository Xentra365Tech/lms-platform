import { Link } from "react-router-dom";
import { Award, CheckCircle2, Printer, BookOpen } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import StudentProfileBanner from "../../components/student/StudentProfileBanner.tsx";
import StudentGovernanceFooter from "../../components/student/StudentGovernanceFooter.tsx";
import { useStudentPortal } from "../../context/StudentContext.tsx";

function computeGrade(total: number): { grade: string; remark: string; cls: string } {
  if (total >= 75) {
    return { grade: "A", remark: "Distinction", cls: "bg-[#ECFDF3] text-[#2E7D32]" };
  }
  if (total >= 65) {
    return { grade: "B", remark: "Very Good", cls: "bg-[#EBF1FF] text-[#3F01AD]" };
  }
  if (total >= 50) {
    return { grade: "C", remark: "Credit", cls: "bg-[#F0E5FC] text-[#3F01AD]" };
  }
  if (total >= 40) {
    return { grade: "D", remark: "Pass", cls: "bg-[#F8F9FC] text-[#615E83]" };
  }
  return { grade: "F", remark: "Needs Support", cls: "bg-[#FEF3F2] text-[#B42318]" };
}

export default function StudentGrades() {
  const toast = useToast();
  const { registeredSubjects, classLevel, stream } = useStudentPortal();

  const rows = registeredSubjects.map((subj) => {
    const total = subj.ca1 + subj.ca2 + subj.exam;
    const grading = computeGrade(total);
    return { ...subj, total, ...grading };
  });

  const avgScore =
    rows.length > 0
      ? (rows.reduce((sum, r) => sum + r.total, 0) / rows.length).toFixed(1)
      : "0.0";

  const distinctionsCount = rows.filter((r) => r.grade === "A").length;

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Student Portal", to: "/student" },
          { label: "Reports & Grades" },
        ]}
      />

      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4 print:hidden">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            Academic Report Sheet &amp; Term Grades
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Continuous assessment (CA1 &amp; CA2), examination scores, and grade standing for your
            registered {classLevel} ({stream}) subjects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/student/assessments"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <BookOpen className="h-4 w-4 text-[#3F01AD]" />
            Self-Tests &amp; Assignments
          </Link>
          <button
            type="button"
            onClick={() => {
              toast("Preparing academic grade sheet for print...");
              window.print();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <Printer className="h-4 w-4" />
            Print Academic Sheet
          </button>
        </div>
      </div>

      <StudentProfileBanner />

      {/* Top Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                CUMULATIVE TERM AVERAGE
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">{avgScore}%</p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
              <Award className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#757575]">Across {rows.length} registered subjects</p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                DISTINCTIONS (GRADE A)
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">{distinctionsCount}</p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#ECFDF3] text-[#2E7D32]">
              <CheckCircle2 className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#2E7D32]">75% and above per subject</p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                ACADEMIC STANDING
              </p>
              <p className="mt-2 text-2xl font-bold text-[#3F01AD]">Good Standing</p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#EBF1FF] text-[#3F01AD]">
              <BookOpen className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#757575]">Attendance: 95.4% • Term 3</p>
        </div>
      </div>

      {/* Subject Grades Table */}
      <div className="overflow-hidden rounded-lg border border-[#E5E5EF] bg-white shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="border-b border-[#E5E5EF] p-5">
          <h2 className="text-base font-bold text-[#2D2D2D]">Subject Score Breakdown</h2>
          <p className="text-xs text-[#757575]">
            CA1 (20) + CA2 (20) + Term Examination (60) = Total Score (100)
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E5E5EF] bg-[#F8F9FC] text-[11px] font-bold uppercase tracking-wide text-[#757575]">
              <tr>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Teacher</th>
                <th className="px-4 py-3 text-center">CA 1 (20)</th>
                <th className="px-4 py-3 text-center">CA 2 (20)</th>
                <th className="px-4 py-3 text-center">Exam (60)</th>
                <th className="px-4 py-3 text-center">Total (100)</th>
                <th className="px-4 py-3 text-center">Grade</th>
                <th className="px-4 py-3">Remark</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5EF]">
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-[#FAFBFD]">
                  <td className="px-4 py-3.5 font-bold text-[#2D2D2D]">
                    {/* <span className="mr-2 rounded bg-[#EBF1FF] px-1.5 py-0.5 text-[10px] text-[#3F01AD]">
                      {row.code}
                    </span> */}
                    {row.name}
                  </td>
                  <td className="px-4 py-3.5 text-[#615E83]">{row.teacher}</td>
                  <td className="px-4 py-3.5 text-center font-medium text-[#2D2D2D]">
                    {row.ca1}
                  </td>
                  <td className="px-4 py-3.5 text-center font-medium text-[#2D2D2D]">
                    {row.ca2}
                  </td>
                  <td className="px-4 py-3.5 text-center font-medium text-[#2D2D2D]">
                    {row.exam}
                  </td>
                  <td className="px-4 py-3.5 text-center text-sm font-bold text-[#3F01AD]">
                    {row.total}%
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${row.cls}`}
                    >
                      {row.grade}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-medium text-[#615E83]">{row.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <StudentGovernanceFooter />
    </div>
  );
}