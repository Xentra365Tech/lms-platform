import { Link } from "react-router-dom";
import {
  BookOpen,
  Calendar,
  FileText,
  Video,
  ClipboardCheck,
  Award,
  CheckCircle2,
  ArrowRight,
  Bell,
} from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import StudentProfileBanner from "../../components/student/StudentProfileBanner.tsx";
import StudentGovernanceFooter from "../../components/student/StudentGovernanceFooter.tsx";
import {
  useStudentPortal,
  MASTER_TIMETABLE,
  TEACHER_MODULES,
  TEACHER_VIDEOS,
} from "../../context/StudentContext.tsx";

const SCHOOL_NOTICES = [
  {
    id: "sn-1",
    title: "Term 3 Continuous Assessment 2 Timetable",
    tag: "Examination Registry",
    date: "Today",
    detail: "CA 2 begins next Monday across all registered subjects. Arrive 15 minutes early.",
  },
  {
    id: "sn-2",
    title: "Subject Registration Verification Window",
    tag: "Academic Office",
    date: "2 days ago",
    detail: "Ensure your core and elective subjects for this term are properly registered before Friday.",
  },
];

export default function StudentDashboard() {
  const { registeredSubjects, registeredIds, assignments } = useStudentPortal();

  const totalScore = registeredSubjects.reduce(
    (sum, s) => sum + s.ca1 + s.ca2 + s.exam,
    0
  );
  const averageScore =
    registeredSubjects.length > 0
      ? (totalScore / registeredSubjects.length).toFixed(1)
      : "0.0";

  const pendingAssignments = assignments.filter((a) => a.status === "Pending");

  const todayLessons = MASTER_TIMETABLE.filter(
    (slot) => slot.day === "Monday" && registeredIds.includes(slot.subjectId)
  ).map((slot) => ({
    ...slot,
    subject: registeredSubjects.find((s) => s.id === slot.subjectId),
  }));

  const recentModules = TEACHER_MODULES.filter((m) =>
    registeredIds.includes(m.subjectId)
  ).slice(0, 3);

  const recentVideos = TEACHER_VIDEOS.filter((v) =>
    registeredIds.includes(v.subjectId)
  ).slice(0, 2);

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Student Portal", to: "/student" },
          { label: "Student Dashboard" },
        ]}
      />

      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">Student Academic Dashboard</h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Complete overview of your registered subjects, daily class schedule, assignments,
            teacher modules, video lessons, and term grades.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/student/registration"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <BookOpen className="h-4 w-4 text-[#3F01AD]" />
            Manage Subjects
          </Link>
          <Link
            to="/student/assessments"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <ClipboardCheck className="h-4 w-4" />
            Take Self-Test
          </Link>
        </div>
      </div>

      <StudentProfileBanner />

      {/* 4 KPI Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                REGISTERED SUBJECTS
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">{registeredSubjects.length}</p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
              <BookOpen className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#757575]">Core &amp; stream electives active</p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                TERM ATTENDANCE
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">95.4%</p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#ECFDF3] text-[#2E7D32]">
              <CheckCircle2 className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#2E7D32]">62 of 65 school days present</p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                PENDING ASSIGNMENTS
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">{pendingAssignments.length}</p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#F0E5FC] text-[#BD4FFC]">
              <ClipboardCheck className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#757575]">Due within this academic week</p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                OVERALL TERM AVERAGE
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">{averageScore}%</p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#EBF1FF] text-[#3F01AD]">
              <Award className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#3F01AD]">CA1 + CA2 + Exam standing</p>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left 7 Cols: Today's Schedule + Registered Subjects Snapshot */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#3F01AD]" />
                <h2 className="text-base font-bold text-[#2D2D2D]">
                  Today&apos;s Registered Classes
                </h2>
              </div>
              <Link
                to="/student/timetable"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#BD4FFC] hover:underline"
              >
                Full Timetable <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-[#E5E5EF]">
              {todayLessons.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#2D2D2D]">
                      {item.subject?.name ?? "Subject"}
                    </p>
                    <p className="text-[#757575]">
                      {item.subject?.teacher} • {item.room}
                    </p>
                  </div>
                  <span className="rounded-lg bg-[#F0E5FC] px-3 py-1 font-semibold text-[#3F01AD]">
                    {item.time}
                  </span>
                </div>
              ))}
              {todayLessons.length === 0 && (
                <p className="py-4 text-xs text-[#757575]">
                  No registered classes scheduled for today. Check Subject Registration.
                </p>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#2D2D2D]">
                My Registered Subjects ({registeredSubjects.length})
              </h2>
              <Link
                to="/student/outline"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#BD4FFC] hover:underline"
              >
                Subjects Outline <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {registeredSubjects.map((subj) => {
                const total = subj.ca1 + subj.ca2 + subj.exam;
                return (
                  <div
                    key={subj.id}
                    className="rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[10px] font-bold text-[#3F01AD]">
                        {subj.code}
                      </span>
                      <span className="text-xs font-bold text-[#2D2D2D]">{total}%</span>
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-[#2D2D2D]">{subj.name}</p>
                    <p className="text-xs text-[#757575]">{subj.teacher}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Recent Modules, Video Lessons, and Official Notices */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#BD4FFC]" />
                <h2 className="text-base font-bold text-[#2D2D2D]">Recent Teacher Modules</h2>
              </div>
              <Link
                to="/student/modules"
                className="text-xs font-semibold text-[#BD4FFC] hover:underline"
              >
                View All
              </Link>
            </div>

            <div className="space-y-2.5">
              {recentModules.map((mod) => (
                <div
                  key={mod.id}
                  className="rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[10px] font-semibold text-[#3F01AD]">
                      {mod.type}
                    </span>
                    <span className="text-[11px] text-[#757575]">{mod.fileSize}</span>
                  </div>
                  <p className="mt-1.5 font-semibold text-[#2D2D2D]">{mod.title}</p>
                  <p className="mt-0.5 text-[11px] text-[#757575]">
                    {mod.uploadedBy} • {mod.uploadedAt}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Video className="h-4 w-4 text-[#3F01AD]" />
                <h2 className="text-base font-bold text-[#2D2D2D]">Latest Video Lessons</h2>
              </div>
              <Link
                to="/student/videos"
                className="text-xs font-semibold text-[#BD4FFC] hover:underline"
              >
                Watch All
              </Link>
            </div>

            <div className="space-y-2.5">
              {recentVideos.map((vid) => (
                <div
                  key={vid.id}
                  className="rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#3F01AD]">{vid.topic}</span>
                    <span className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-[#2D2D2D]">
                      {vid.duration}
                    </span>
                  </div>
                  <p className="mt-1 font-semibold text-[#2D2D2D]">{vid.title}</p>
                  <p className="mt-0.5 text-[11px] text-[#757575]">{vid.instructor}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-3 flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#BD4FFC]" />
              <h2 className="text-base font-bold text-[#2D2D2D]">Official School Notices</h2>
            </div>
            <div className="space-y-2.5">
              {SCHOOL_NOTICES.map((notice) => (
                <div
                  key={notice.id}
                  className="rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[10px] font-semibold text-[#615E83]">
                      {notice.tag}
                    </span>
                    <span className="text-[11px] text-[#757575]">{notice.date}</span>
                  </div>
                  <p className="mt-1.5 font-semibold text-[#2D2D2D]">{notice.title}</p>
                  <p className="mt-0.5 text-[11px] text-[#757575]">{notice.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <StudentGovernanceFooter />
    </div>
  );
}