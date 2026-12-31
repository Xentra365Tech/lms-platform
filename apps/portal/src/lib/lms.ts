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

export type CreateSessionInput = {
  name: string;
  active_term?: "Term 1" | "Term 2" | "Term 3" | string;
  starts_on?: string;
  ends_on?: string;
  is_current?: boolean;
};

export type CreateClassInput = {
  name: string;
  wing?: "Junior" | "Senior" | string;
  form_teacher_id?: string;
};

export type CreateSubjectInput = {
  code: string;
  name: string;
  wing?: string;
  ca_weight?: number;
  exam_weight?: number;
};

export type OnboardSchoolInput = {
  name: string;
  slug: string;
  state?: string;
  lga?: string;
  scope?: string;
  plan?: string;
  admin_full_name: string;
  admin_email: string;
  admin_password: string;
};

export type TenantStatusUpdate = "active" | "suspended" | "trial" | "pending_payment";

export const lmsApi = {
  getSessions: () => apiFetch<{ sessions: RecordRow[] }>("/api/sessions"),
  createSession: (payload: CreateSessionInput) =>
    apiFetch<{ session: RecordRow }>("/api/sessions", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getClasses: () => apiFetch<{ classes: RecordRow[] }>("/api/classes"),
  createClass: (payload: CreateClassInput) =>
    apiFetch<{ class: RecordRow }>("/api/classes", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getSubjects: () => apiFetch<{ subjects: RecordRow[] }>("/api/subjects"),
  createSubject: (payload: CreateSubjectInput) =>
    apiFetch<{ subject: RecordRow }>("/api/subjects", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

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
  onboardSchool: (payload: OnboardSchoolInput) =>
    apiFetch<{ tenant: RecordRow; admin: RecordRow }>("/api/super-admin/schools/onboard", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateTenantStatus: (id: string, status: TenantStatusUpdate) =>
    apiFetch<{ tenant: RecordRow }>(`/api/super-admin/tenants/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  getAuditLogs: (limit = 100) =>
    apiFetch<{ logs: RecordRow[] }>(`/api/audit${buildQuery({ limit })}`),
};