import { apiFetch } from "./api";

type RecordRow = Record<string, unknown>;

function buildQuery(params?: Record<string, string | number | boolean | undefined | null>) {
  if (!params) return "";
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, String(value));
    }
  }
  const qs = search.toString();
  return qs ? `?${qs}` : "";
}

export const lmsApi = {
  getSessions: () => apiFetch<{ sessions: RecordRow[] }>("/api/sessions"),
  createSession: (payload: {
    name: string;
    active_term?: "Term 1" | "Term 2" | "Term 3";
    is_current?: boolean;
  }) =>
    apiFetch<{ session: RecordRow }>("/api/sessions", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getClasses: () => apiFetch<{ classes: RecordRow[] }>("/api/classes"),
  getSubjects: () => apiFetch<{ subjects: RecordRow[] }>("/api/subjects"),
  getStudents: () => apiFetch<{ students: RecordRow[] }>("/api/students"),
  getStaff: () => apiFetch<{ staff: RecordRow[] }>("/api/staff"),
  getTimetables: (params?: { class_id?: string; session_id?: string }) =>
    apiFetch<{ timetables: RecordRow[] }>(`/api/timetables${buildQuery(params)}`),

  getInvoices: () => apiFetch<{ invoices: RecordRow[] }>("/api/invoices"),

  getAnnouncements: () => apiFetch<{ announcements: RecordRow[] }>("/api/announcements"),
  createAnnouncement: (payload: {
    title: string;
    body: string;
    target_role?: string | null;
    channels?: Array<"portal" | "email" | "sms">;
    publish_now?: boolean;
  }) =>
    apiFetch<{ announcement: RecordRow }>("/api/announcements", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getGrades: (params?: { class_id?: string; subject_id?: string; session_id?: string; term?: string }) =>
    apiFetch<{ grades: RecordRow[] }>(`/api/grades${buildQuery(params)}`),
  saveGrade: (payload: RecordRow) =>
    apiFetch<{ grade: RecordRow }>("/api/grades", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getAttendance: (params?: { class_id?: string; session_id?: string; attendance_date?: string }) =>
    apiFetch<{ records: RecordRow[] }>(`/api/attendance${buildQuery(params)}`),
  saveAttendance: (payload: RecordRow) =>
    apiFetch<{ attendance: RecordRow }>("/api/attendance", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getTenants: () => apiFetch<{ tenants: RecordRow[] }>("/api/tenants"),
  getAuditLogs: (limit = 100) =>
    apiFetch<{ logs: RecordRow[] }>(`/api/audit${buildQuery({ limit })}`),
};