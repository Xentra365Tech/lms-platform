import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Clock, Users, ClipboardCheck, BookOpen, Bell, CalendarDays, ClipboardList, FileText, Phone,
} from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";
import { lmsApi } from "../../lib/lms.ts";

const SCHEDULE_TEMPLATE = [
  { start: "08:00", end: "08:45 AM", label: "Morning Roll Call & Form Time", cls: "Homeroom", room: "Assigned homeroom", status: "Scheduled", sc: "bg-slate-100 text-slate-600" },
  { start: "09:30", end: "10:30", label: "Break & Departmental Prep / Grading Slot", cls: "", room: "Staff Lounge", status: "", sc: "", isBreak: true },
  { start: "10:30", end: "11:15 AM", label: "Core Subject Period", cls: "Assigned Class", cls2: "bg-brand text-white", room: "Room B12", status: "Upcoming", sc: "bg-orange-100 text-orange-700", current: true },
  { start: "01:30", end: "02:15 PM", label: "Office Hours & Mentorship", cls: "Staff Slot", room: "Science Staff Room", status: "Scheduled", sc: "bg-slate-100 text-slate-600" },
];

export default function TeacherDashboard() {
  const toast = useToast();
  const nav = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [students, setStudents] = useState<Array<Record<string, unknown>>>([]);
  const [classes, setClasses] = useState<Array<Record<string, unknown>>>([]);
  const [subjects, setSubjects] = useState<Array<Record<string, unknown>>>([]);
  const [announcements, setAnnouncements] = useState<Array<Record<string, unknown>>>([]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [stuRes, clsRes, subRes, annRes] = await Promise.all([
        lmsApi.getStudents(),
        lmsApi.getClasses(),
        lmsApi.getSubjects(),
        lmsApi.getAnnouncements(),
      ]);
      setStudents(stuRes.students ?? []);
      setClasses(clsRes.classes ?? []);
      setSubjects(subRes.subjects ?? []);
      setAnnouncements(annRes.announcements ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load teacher dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const classCards = useMemo(
    () =>
      classes.slice(0, 6).map((c, idx) => ({
        id: String(c.id ?? idx),
        level: String(c.level ?? c.section ?? "Class Cohort"),
        name: String(c.name ?? c.class_name ?? `Class ${idx + 1}`),
        subject: String(subjects[idx]?.name ?? c.subject_name ?? "Assigned Subjects"),
      })),
    [classes, subjects]
  );

  return (
    <div className="min-w-0">
      <TeacherBreadcrumb items={[{ label: "Dashboard & Classroom Daily" }, { label: "Overview" }]} />

      <div className="bg-indigo-50/50 p-4 sm:p-6 rounded-2xl">
        <div className="mb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-xl font-bold">Dashboard Overview</h1>
            <button className="btn btn-ghost btn-sm" onClick={() => void load()}>Refresh</button>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              <span className="size-2 rounded-full bg-green-500" /> Live API
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-500">
              <CalendarDays size={14} aria-hidden="true" /> {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "2-digit", month: "short", year: "numeric" })}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <button className="btn btn-primary text-sm" onClick={() => nav("/teacher/take-attendance")}>
              <ClipboardList size={16} aria-hidden="true" /> Take Class Attendance
            </button>
            <button className="btn btn-ghost text-sm" onClick={() => nav("/teacher/exam-marks")}>
              <ClipboardCheck size={16} aria-hidden="true" /> Enter CA / Exam Marks
            </button>
            <button className="btn btn-ghost text-sm" onClick={() => nav("/teacher/post-assignment")}>
              <FileText size={16} aria-hidden="true" /> Post New Assignment
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <span>Teacher API error: {error}</span>
            <button className="btn btn-ghost btn-sm" onClick={() => void load()}>Retry</button>
          </div>
        )}

        <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="card">
            <div className="mb-2 flex justify-between text-slate-500 text-xs"><span>Assigned Classes</span><Clock size={16} className="text-brand" /></div>
            <p className="text-3xl font-medium">{loading ? "…" : classes.length}</p>
            <p className="mt-1 text-xs text-slate-400">From /api/classes</p>
          </div>
          <div className="card">
            <div className="mb-2 flex justify-between text-slate-500 text-xs"><span>Roster Students</span><Users size={16} className="text-brand" /></div>
            <p className="text-3xl font-medium">{loading ? "…" : students.length}</p>
            <p className="mt-1 text-xs text-slate-400">From /api/students</p>
          </div>
          <div className="card">
            <div className="mb-2 flex justify-between text-slate-500 text-xs"><span>Subjects</span><ClipboardCheck size={16} className="text-brand" /></div>
            <p className="text-3xl font-medium">{loading ? "…" : subjects.length}</p>
            <p className="mt-1 text-xs text-slate-400">From /api/subjects</p>
          </div>
          <div className="card">
            <div className="mb-2 flex justify-between text-slate-500 text-xs"><span>Notices</span><BookOpen size={16} className="text-brand" /></div>
            <p className="text-3xl font-medium">{loading ? "…" : announcements.length}</p>
            <p className="mt-1 text-xs text-slate-400">From /api/announcements</p>
          </div>
        </div>

        <div className="grid gap-5 2xl:grid-cols-[minmax(0,7fr)_minmax(320px,5fr)]">
          <div className="flex flex-col gap-5">
            <section className="card">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-semibold">Today&apos;s Timetable Template</h2>
                  <p className="text-xs text-slate-500">Wire a timetable endpoint to make period slots dynamic.</p>
                </div>
                <button className="link text-xs" onClick={() => nav("/teacher/timetable-allocation")}>Open Allocation →</button>
              </div>
              <div className="flex flex-col gap-2.5">
                {SCHEDULE_TEMPLATE.map((s, i) => (
                  <div key={i} className={`flex flex-wrap items-center gap-3 rounded-xl border p-3 ${s.current ? "border-brand bg-indigo-50/80" : s.isBreak ? "border-dashed border-slate-200 bg-slate-50" : "border-slate-100 bg-white"}`}>
                    <div className="w-16 flex-none text-left">
                      <p className="font-bold text-sm text-brand">{s.start}</p>
                      <p className="text-[11px] text-slate-400">{s.end}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold">{s.label}</p>
                      <p className="text-xs text-slate-500">{s.room}</p>
                    </div>
                    {s.status && <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${s.sc}`}>{s.status}</span>}
                  </div>
                ))}
              </div>
            </section>

            <section className="card">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-semibold">Assigned Classes</h2>
                  <p className="text-xs text-slate-500">Live cohorts from your Fastify LMS API.</p>
                </div>
                <button className="link text-xs" onClick={() => nav("/teacher/gradebook")}>Open Gradebook →</button>
              </div>
              {loading && <p className="text-sm text-slate-500">Loading classes…</p>}
              {!loading && classCards.length === 0 && <p className="text-sm text-slate-500">No classes returned yet.</p>}
              <div className="grid gap-3 md:grid-cols-3">
                {classCards.map((c) => (
                  <div key={c.id} className="rounded-xl border border-slate-200 p-4">
                    <p className="text-xs text-slate-500">{c.level}</p>
                    <p className="font-bold">{c.name}</p>
                    <p className="text-sm text-slate-600 mb-3">{c.subject}</p>
                    <div className="flex gap-2">
                      <button className="btn btn-primary btn-sm flex-1 justify-center text-xs" onClick={() => nav("/teacher/gradebook")}>Gradebook →</button>
                      <button className="btn btn-ghost btn-sm text-xs" onClick={() => nav("/teacher/take-attendance")}>Roll</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="flex flex-col gap-4">
            <section className="card">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold">Staff Announcements</h2>
                <button className="icon-btn text-brand" onClick={() => void load()}><Bell size={15} /></button>
              </div>
              {announcements.length === 0 && <p className="text-xs text-slate-500">No active announcements.</p>}
              {announcements.slice(0, 5).map((a, i) => (
                <div key={String(a.id ?? i)} className={`${i > 0 ? "mt-3 border-t border-slate-100 pt-3" : ""}`}>
                  <p className="text-xs font-semibold text-brand">{String(a.title ?? a.subject ?? "Notice")}</p>
                  <p className="mt-1 text-xs text-slate-700 leading-relaxed">{String(a.body ?? a.message ?? "")}</p>
                </div>
              ))}
            </section>

            <section className="card">
              <h2 className="text-sm font-semibold mb-2">Pastoral Contact</h2>
              <button className="flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline" onClick={() => toast("Use Student Roster to view guardian contacts.")}>
                <Phone size={14} aria-hidden="true" /> Open Roster Contacts
              </button>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}