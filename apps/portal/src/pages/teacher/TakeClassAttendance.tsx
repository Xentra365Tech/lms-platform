import { useCallback, useEffect, useMemo, useState } from "react";
import { AlertTriangle, CalendarDays, ChevronDown, Search, UserRound } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import TeacherBreadcrumb from "../../components/teacher/TeacherBreadcrumb.tsx";
import { lmsApi } from "../../lib/lms.ts";

interface RosterStudent {
  id: string;
  initials: string;
  name: string;
  code: string;
  status: "Present" | "Absent" | "Late" | "Excused" | null;
  note: string;
}

const STATUS_STYLES: Record<string, string> = {
  Present: "bg-green-50 border-green-400 text-green-700 font-semibold",
  Absent: "bg-red-50 border-red-400 text-red-700 font-semibold",
  Late: "bg-yellow-50 border-yellow-400 text-yellow-700 font-semibold",
  Excused: "bg-purple-50 border-purple-400 text-purple-700 font-semibold",
};

export default function TakeClassAttendance() {
  const toast = useToast();
  const [roster, setRoster] = useState<RosterStudent[]>([]);
  const [classes, setClasses] = useState<Array<Record<string, unknown>>>([]);
  const [selectedClassId, setSelectedClassId] = useState("");
  const [attendanceDate, setAttendanceDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [period, setPeriod] = useState("Morning roll call");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("All");
  const [submitted, setSubmitted] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [stuRes, clsRes] = await Promise.all([lmsApi.getStudents(), lmsApi.getClasses()]);
      const clsRows = clsRes.classes ?? [];
      setClasses(clsRows);
      if (clsRows.length && !selectedClassId) {
        setSelectedClassId(String(clsRows[0].id ?? ""));
      }
      const mapped: RosterStudent[] = (stuRes.students ?? []).map((s, idx) => {
        const name = String(s.full_name ?? s.name ?? `Student ${idx + 1}`);
        const initials = name
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((p) => p[0]?.toUpperCase() ?? "")
          .join("") || "ST";
        return {
          id: String(s.id ?? `stu-${idx + 1}`),
          initials,
          name,
          code: String(s.admission_number ?? s.student_code ?? s.id ?? `STU-${idx + 1}`),
          status: null,
          note: "",
        };
      });
      setRoster(mapped);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load students");
    } finally {
      setLoading(false);
    }
  }, [selectedClassId]);

  useEffect(() => {
    void load();
  }, [load]);

  const setStatus = (id: string, status: RosterStudent["status"]) => {
    setSubmitted(false);
    setRoster((r) => r.map((s) => (s.id === id ? { ...s, status } : s)));
  };
  const setNote = (id: string, note: string) => {
    setSubmitted(false);
    setRoster((r) => r.map((s) => (s.id === id ? { ...s, note } : s)));
  };
  const markAllPresent = () => {
    setSubmitted(false);
    setRoster((r) => r.map((s) => ({ ...s, status: "Present" })));
    toast("All students marked present");
  };

  const marked = roster.filter((s) => s.status !== null).length;
  const unmarked = roster.length - marked;
  const counts = useMemo(() => {
    const c = { Present: 0, Absent: 0, Late: 0, Excused: 0, Unmarked: 0 };
    for (const s of roster) {
      if (s.status) c[s.status] += 1;
      else c.Unmarked += 1;
    }
    return c;
  }, [roster]);

  const filtered = roster.filter((s) => {
    if (q && !`${s.name} ${s.code}`.toLowerCase().includes(q.toLowerCase())) return false;
    if (filter === "Unmarked") return !s.status;
    return true;
  });

  const canSubmit = roster.length > 0 && unmarked === 0 && !saving && !submitted;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSaving(true);
    setError(null);
    try {
      await lmsApi.saveAttendance({
        class_id: selectedClassId || null,
        date: attendanceDate,
        period,
        records: roster.map((s) => ({
          student_id: s.id,
          status: s.status,
          note: s.note || null,
        })),
      });
      setSubmitted(true);
      toast("Attendance submitted to API");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save attendance");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <TeacherBreadcrumb
        items={[
          { label: "Dashboard & Classroom Daily", to: "/teacher" },
          { label: "Attendance", to: "/teacher/attendance" },
          { label: "Take attendance" },
        ]}
      />

      <div className="p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">Take Class Attendance</h1>
            <p className="mt-1 text-sm text-slate-500">Record each student&apos;s attendance and submit to the API.</p>
          </div>
          <span className="text-sm font-semibold text-orange-600">
            {submitted ? "Submitted ✓" : "Draft · Not submitted"}
          </span>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        <section className="mb-5 rounded-2xl bg-white p-5 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid gap-1.5 text-sm font-medium">
              Class
              <div className="relative">
                <select
                  className="input h-11 w-full appearance-none pr-8"
                  value={selectedClassId}
                  onChange={(e) => setSelectedClassId(e.target.value)}
                >
                  {classes.map((c, i) => (
                    <option key={String(c.id ?? i)} value={String(c.id ?? "")}>
                      {String(c.name ?? c.class_name ?? `Class ${i + 1}`)}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-3 top-3.5 text-slate-400" />
              </div>
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Attendance date
              <div className="relative">
                <input
                  type="date"
                  className="input h-11 w-full"
                  value={attendanceDate}
                  onChange={(e) => setAttendanceDate(e.target.value)}
                />
                <CalendarDays className="pointer-events-none absolute left-3 top-3 text-slate-400" size={16} aria-hidden="true" />
              </div>
            </label>
            <label className="grid gap-1.5 text-sm font-medium">
              Session / period
              <div className="relative">
                <select
                  className="input h-11 w-full appearance-none pr-8"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                >
                  <option>Morning roll call</option>
                  <option>Period 1</option>
                  <option>Period 2</option>
                </select>
                <ChevronDown size={14} className="pointer-events-none absolute right-3 top-3.5 text-slate-400" />
              </div>
            </label>
          </div>
        </section>

        <section className="rounded-2xl bg-white shadow-sm overflow-hidden">
          <div className="flex flex-wrap items-center gap-3 p-4 border-b border-slate-200">
            <h2 className="font-semibold">Student roster</h2>
            <span className="ml-auto text-sm text-slate-500">{marked} of {roster.length} students marked</span>
          </div>
          <div className="p-4 border-b border-slate-100 flex flex-wrap gap-2">
            <label className="flex flex-1 min-w-48 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-500">
              <Search size={15} />
              <input className="flex-1 bg-transparent text-sm text-ink outline-none" placeholder="Search student name or ID" value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
            <select className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="All">All statuses ({roster.length})</option>
              <option value="Unmarked">Unmarked ({unmarked})</option>
            </select>
            <button className="btn btn-ghost text-sm ml-auto" onClick={markAllPresent}>
              <UserRound size={14} /> Mark all present
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 border-b border-slate-100 p-4 text-center text-sm sm:grid-cols-3 xl:grid-cols-6">
            {[
              ["Total students", roster.length, "text-ink"],
              ["Present", counts.Present, "text-green-600"],
              ["Absent", counts.Absent, "text-red-600"],
              ["Late", counts.Late, "text-orange-500"],
              ["Excused", counts.Excused, "text-purple-600"],
              ["Unmarked", counts.Unmarked, "text-slate-400"],
            ].map(([l, v, c]) => (
              <div key={String(l)}>
                <p className="text-xs text-slate-500">{l}</p>
                <p className={`text-2xl font-bold ${c}`}>{v}</p>
              </div>
            ))}
          </div>

          <div className="divide-y divide-slate-100">
            {loading && <p className="p-6 text-center text-sm text-slate-500">Loading students…</p>}
            {!loading && filtered.length === 0 && <p className="p-6 text-center text-sm text-slate-500">No students found.</p>}
            {!loading &&
              filtered.map((s) => (
                <div key={s.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                  <span className="grid size-9 flex-none place-items-center rounded-full bg-indigo-100 text-xs font-bold text-brand">{s.initials}</span>
                  <div className="w-40 flex-none">
                    <p className="font-semibold text-sm">{s.name}</p>
                    <p className="text-xs text-slate-500">{s.code}</p>
                  </div>
                  <div className="flex gap-1.5">
                    {(["Present", "Absent", "Late", "Excused"] as const).map((st) => (
                      <button
                        key={st}
                        onClick={() => setStatus(s.id, st)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${s.status === st ? STATUS_STYLES[st] : "border-slate-200 text-slate-500 hover:bg-slate-50"}`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    className="ml-auto rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs outline-none focus:border-brand w-48"
                    placeholder="Add a note…"
                    value={s.note}
                    onChange={(e) => setNote(s.id, e.target.value)}
                  />
                </div>
              ))}
          </div>
        </section>

        {unmarked > 0 && (
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3">
            <AlertTriangle className="mt-0.5 text-orange-500" size={14} aria-hidden="true" />
            <p className="text-sm font-semibold text-orange-700">{unmarked} students still need an attendance status before submitting.</p>
          </div>
        )}
      </div>

      <div className="sticky bottom-0 flex items-center justify-between border-t border-slate-200 bg-white px-6 py-4 shadow-lg">
        <div>
          <p className="text-sm font-semibold">Attendance register</p>
          <p className="text-xs text-slate-500">{attendanceDate} · {period}</p>
        </div>
        <button
          className={`btn text-sm ${canSubmit ? "btn-primary" : "bg-slate-300 text-slate-500 cursor-not-allowed"}`}
          disabled={!canSubmit}
          onClick={() => void handleSubmit()}
        >
          {saving ? "Submitting…" : submitted ? "✓ Submitted" : "Submit attendance"}
        </button>
      </div>
    </div>
  );
}