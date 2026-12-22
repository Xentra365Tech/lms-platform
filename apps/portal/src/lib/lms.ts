import { apiFetch } from "./api";

export const lmsApi = {
  getSessions: () => apiFetch<{ sessions: Array<Record<string, unknown>> }>("/api/sessions"),
  createSession: (payload: {
    name: string;
    active_term?: "Term 1" | "Term 2" | "Term 3";
    is_current?: boolean;
  }) =>
    apiFetch<{ session: Record<string, unknown> }>("/api/sessions", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getClasses: () => apiFetch<{ classes: Array<Record<string, unknown>> }>("/api/classes"),
  getSubjects: () => apiFetch<{ subjects: Array<Record<string, unknown>> }>("/api/subjects"),
  getStudents: () => apiFetch<{ students: Array<Record<string, unknown>> }>("/api/students"),
  getInvoices: () => apiFetch<{ invoices: Array<Record<string, unknown>> }>("/api/invoices"),
  getAnnouncements: () =>
    apiFetch<{ announcements: Array<Record<string, unknown>> }>("/api/announcements"),
  getGrades: () => apiFetch<{ grades: Array<Record<string, unknown>> }>("/api/grades"),
  getAttendance: () => apiFetch<{ records: Array<Record<string, unknown>> }>("/api/attendance"),
  saveAttendance: (payload: Record<string, unknown>) =>
    apiFetch<{ attendance: Record<string, unknown> }>("/api/attendance", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  saveGrade: (payload: Record<string, unknown>) =>
    apiFetch<{ grade: Record<string, unknown> }>("/api/grades", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};