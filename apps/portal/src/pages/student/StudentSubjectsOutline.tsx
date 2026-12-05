import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  CircleDashed,
  FileText,
  Video,
  User,
} from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import StudentProfileBanner from "../../components/student/StudentProfileBanner.tsx";
import StudentGovernanceFooter from "../../components/student/StudentGovernanceFooter.tsx";
import { useStudentPortal } from "../../context/StudentContext.tsx";

export default function StudentSubjectsOutline() {
  const { registeredSubjects } = useStudentPortal();
  const [selectedId, setSelectedId] = useState<string>(registeredSubjects[0]?.id ?? "");

  useEffect(() => {
    if (!registeredSubjects.some((s) => s.id === selectedId)) {
      setSelectedId(registeredSubjects[0]?.id ?? "");
    }
  }, [registeredSubjects, selectedId]);

  const activeSubject =
    registeredSubjects.find((s) => s.id === selectedId) ?? registeredSubjects[0];

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Student Portal", to: "/student" },
          { label: "Subjects Outline" },
        ]}
      />

      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            Subjects Curriculum &amp; Scheme of Work
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Term-by-term syllabus outline published by your subject teachers across your{" "}
            {registeredSubjects.length} registered subjects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/student/modules"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <FileText className="h-4 w-4 text-[#3F01AD]" />
            Modules &amp; Textbooks
          </Link>
          <Link
            to="/student/videos"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <Video className="h-4 w-4" />
            Video Lessons
          </Link>
        </div>
      </div>

      <StudentProfileBanner />

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left 4 Cols: Registered Subject Selector */}
        <div className="space-y-2.5 rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-4">
          <p className="px-1 text-[11px] font-bold uppercase tracking-wide text-[#757575]">
            REGISTERED SUBJECTS ({registeredSubjects.length})
          </p>

          <div className="space-y-2">
            {registeredSubjects.map((subj) => {
              const isSelected = activeSubject?.id === subj.id;
              const completed = subj.outline.filter((o) => o.status === "Completed").length;

              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => setSelectedId(subj.id)}
                  className={`flex w-full items-start justify-between gap-2 rounded-lg border p-3 text-left transition ${
                    isSelected
                      ? "border-[#BD4FFC]/50 bg-[#F5EEFF]"
                      : "border-[#E5E5EF] bg-white hover:bg-[#F8F9FC]"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded bg-[#EBF1FF] px-1.5 py-0.5 text-[10px] font-bold text-[#3F01AD]">
                        {subj.code}
                      </span>
                      <span className="text-[10px] text-[#757575]">{subj.category}</span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-[#2D2D2D]">{subj.name}</p>
                    <p className="text-[11px] text-[#757575]">{subj.teacher}</p>
                  </div>

                  <span className="rounded bg-white px-2 py-0.5 text-[10px] font-semibold text-[#3F01AD]">
                    {completed}/{subj.outline.length} units
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 8 Cols: Detailed Weekly Scheme of Work */}
        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-8">
          {activeSubject ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5E5EF] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#F0E5FC] px-2.5 py-0.5 text-xs font-bold text-[#3F01AD]">
                      {activeSubject.code}
                    </span>
                    <span className="text-xs font-medium text-[#757575]">
                      {activeSubject.weeklyPeriods} periods / week
                    </span>
                  </div>
                  <h2 className="mt-1.5 text-lg font-bold text-[#2D2D2D]">
                    {activeSubject.name} — Term 3 Outline
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#757575]">
                    <User className="h-3.5 w-3.5" />
                    Subject Teacher: <strong className="text-[#2D2D2D]">{activeSubject.teacher}</strong>
                  </p>
                </div>

                <Link
                  to="/student/assessments"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-95"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Practice Subject Self-Test
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {activeSubject.outline.map((unit) => {
                  const statusBadge =
                    unit.status === "Completed"
                      ? {
                          cls: "bg-[#ECFDF3] text-[#2E7D32]",
                          icon: CheckCircle2,
                        }
                      : unit.status === "In Progress"
                        ? {
                            cls: "bg-[#F0E5FC] text-[#3F01AD]",
                            icon: Clock,
                          }
                        : {
                            cls: "bg-[#F8F9FC] text-[#615E83]",
                            icon: CircleDashed,
                          };
                  const StatusIcon = statusBadge.icon;

                  return (
                    <div
                      key={`${activeSubject.id}-${unit.week}`}
                      className="rounded-lg border border-[#E5E5EF] bg-[#FAFBFD] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded bg-[#EBF1FF] px-2.5 py-0.5 text-xs font-bold text-[#3F01AD]">
                          {unit.week}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusBadge.cls}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {unit.status}
                        </span>
                      </div>

                      <h3 className="mt-2 text-sm font-bold text-[#2D2D2D]">{unit.topic}</h3>

                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {unit.subtopics.map((sub) => (
                          <span
                            key={sub}
                            className="rounded-md border border-[#E5E5EF] bg-white px-2.5 py-1 text-[11px] text-[#615E83]"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <p className="py-10 text-center text-xs text-[#757575]">
              Register at least one subject to view its curriculum outline.
            </p>
          )}
        </div>
      </div>

      <StudentGovernanceFooter />
    </div>
  );
}