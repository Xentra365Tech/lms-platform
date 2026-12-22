import { useCallback, useEffect, useMemo, useState } from "react";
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
  RefreshCw,
} from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import StudentProfileBanner from "../../components/student/StudentProfileBanner.tsx";
import StudentGovernanceFooter from "../../components/student/StudentGovernanceFooter.tsx";
import { lmsApi } from "../../lib/lms.ts";
import { useAuth } from "../../context/AuthContext.tsx";

interface SubjectRow {
  id: string;
  code: string;
  name: string;
  teacher: string;
  totalScore: number | null;
}

interface NoticeRow {
  id: string;
  title: string;
  tag: string;
  date: string;
  detail: string;
}

export default function StudentDashboard() {
  const { user } = useAuth();

  const [subjects, setSubjects] = useState<SubjectRow[]>([]);
  const [notices, setNotices] = useState<NoticeRow[]>([]);
  const [attendancePct, setAttendancePct] = useState<number | null>(null);
  const [attendanceSummary, setAttendanceSummary] = useState<string>("—");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [subRes, annRes, gradeRes, attRes] = await Promise.all([
        lmsApi.getSubjects(),
        lmsApi.getAnnouncements(),
        lmsApi.getGrades().catch(() => ({ grades: [] })),
        lmsApi.getAttendance().catch(() => ({ records: [] })),
      ]);

      const rawGrades = ((gradeRes as { grades?: Array<Record<string, unknown>> }).grades ?? []);
      const scoreBySubject = new Map<string, number>();
      for (const g of rawGrades) {
        const subId = String(g.subject_id ?? "");
        const total =
          Number(g.total_score ?? g.total ?? 0) ||
          (Number(g.ca1 ?? 0) + Number(g.ca2 ?? 0) + Number(g.exam ?? 0));
        if (subId && total > 0) scoreBySubject.set(subId, total);
      }

      const rawSubjects = (subRes.subjects ?? []) as Array<Record<string, unknown>>;
      setSubjects(
        rawSubjects.map((s, idx) => {
          const id = String(s.id ?? `sub-${idx + 1}`);
          return {
            id,
            code: String(s.code ?? s.subject_code ?? `SUB-${idx + 1}`),
            name: String(s.name ?? s.title ?? `Subject ${idx + 1}`),
            teacher: String(s.teacher_name ?? s.instructor ?? "Assigned Teacher"),
            totalScore: scoreBySubject.has(id) ? scoreBySubject.get(id)! : null,
          };
        })
      );

      const rawAnnouncements = (annRes.announcements ?? []) as Array<Record<string, unknown>>;
      setNotices(
        rawAnnouncements.slice(0, 5).map((a, idx) => {
          const created = a.created_at ? new Date(String(a.created_at)) : null;
          return {
            id: String(a.id ?? `ann-${idx + 1}`),
            title: String(a.title ?? a.subject ?? "School Notice"),
            tag: String(a.audience ?? a.category ?? "Notice"),
            date:
              created && !Number.isNaN(created.getTime())
                ? created.toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
                : "—",
            detail: String(a.body ?? a.message ?? ""),
          };
        })
      );

      const rawAttendance =
        ((attRes as { records?: Array<Record<string, unknown>>; attendance?: Array<Record<string, unknown>> })
          .records ??
          (attRes as { attendance?: Array<Record<string, unknown>> }).attendance ??
          []);
      if (rawAttendance.length > 0) {
        const present = rawAttendance.filter(
          (r) => String(r.status ?? "").toLowerCase() === "present"
        ).length;
        const pct = Math.round((present / rawAttendance.length) * 1000) / 10;
        setAttendancePct(pct);
        setAttendanceSummary(`${present} of ${rawAttendance.length} recorded days present`);
      } else {
        setAttendancePct(null);
        setAttendanceSummary("No attendance records yet");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load student dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const averageScore = useMemo(() => {
    const scored = subjects.filter((s) => s.totalScore !== null);
    if (scored.length === 0) return null;
    const sum = scored.reduce((acc, s) => acc + (s.totalScore ?? 0), 0);
    return (sum / scored.length).toFixed(1);
  }, [subjects]);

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
            Live overview of your subjects, attendance, grades, and official school notices
            {user?.full_name ? ` for ${user.full_name}` : ""}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void load()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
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

      {error && (
        <div className="flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
          <span>Student API error: {error}</span>
          <button
            type="button"
            onClick={() => void load()}
            className="rounded border border-rose-300 bg-white px-2.5 py-1 font-semibold"
          >
            Retry
          </button>
        </div>
      )}

      {/* 4 KPI Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                ACTIVE SUBJECTS
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">
                {loading ? "…" : subjects.length}
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
              <BookOpen className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#757575]">Synced from /api/subjects</p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                TERM ATTENDANCE
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">
                {loading ? "…" : attendancePct !== null ? `${attendancePct}%` : "—"}
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#ECFDF3] text-[#2E7D32]">
              <CheckCircle2 className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#2E7D32]">{attendanceSummary}</p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                SCHOOL NOTICES
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">
                {loading ? "…" : notices.length}
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#F0E5FC] text-[#BD4FFC]">
              <Bell className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#757575]">Live from /api/announcements</p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                OVERALL TERM AVERAGE
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">
                {loading ? "…" : averageScore !== null ? `${averageScore}%` : "—"}
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#EBF1FF] text-[#3F01AD]">
              <Award className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#3F01AD]">Calculated from /api/grades</p>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#3F01AD]" />
                <h2 className="text-base font-bold text-[#2D2D2D]">Class Timetable</h2>
              </div>
              <Link
                to="/student/timetable"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#BD4FFC] hover:underline"
              >
                Full Timetable <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <p className="py-3 text-xs text-[#757575]">
              Connect a timetable endpoint to populate today&apos;s live lesson slots here.
            </p>
          </div>

          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#2D2D2D]">
                My Subjects ({subjects.length})
              </h2>
              <Link
                to="/student/outline"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#BD4FFC] hover:underline"
              >
                Subjects Outline <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {loading && <p className="text-xs text-[#757575]">Loading subjects…</p>}
            {!loading && subjects.length === 0 && (
              <p className="text-xs text-[#757575]">No subjects returned by /api/subjects.</p>
            )}
            <div className="grid gap-3 sm:grid-cols-2">
              {subjects.map((subj) => (
                <div
                  key={subj.id}
                  className="rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[10px] font-bold text-[#3F01AD]">
                      {subj.code}
                    </span>
                    <span className="text-xs font-bold text-[#2D2D2D]">
                      {subj.totalScore !== null ? `${subj.totalScore}%` : "—"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#2D2D2D]">{subj.name}</p>
                  <p className="text-xs text-[#757575]">{subj.teacher}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#BD4FFC]" />
                <h2 className="text-base font-bold text-[#2D2D2D]">Teacher Modules</h2>
              </div>
              <Link to="/student/modules" className="text-xs font-semibold text-[#BD4FFC] hover:underline">
                View All
              </Link>
            </div>
            <p className="text-xs text-[#757575]">
              Open Modules to view uploaded course handouts once the resources endpoint is live.
            </p>
          </div>

          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Video className="h-4 w-4 text-[#3F01AD]" />
                <h2 className="text-base font-bold text-[#2D2D2D]">Video Lessons</h2>
              </div>
              <Link to="/student/videos" className="text-xs font-semibold text-[#BD4FFC] hover:underline">
                Watch All
              </Link>
            </div>
            <p className="text-xs text-[#757575]">
              Video lessons will appear here once linked to your media storage endpoint.
            </p>
          </div>

          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-3 flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#BD4FFC]" />
              <h2 className="text-base font-bold text-[#2D2D2D]">Official School Notices</h2>
            </div>
            {loading && <p className="text-xs text-[#757575]">Loading notices…</p>}
            {!loading && notices.length === 0 && (
              <p className="text-xs text-[#757575]">No announcements available right now.</p>
            )}
            <div className="space-y-2.5">
              {notices.map((notice) => (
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