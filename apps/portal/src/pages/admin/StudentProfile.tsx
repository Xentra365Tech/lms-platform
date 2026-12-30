import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Mail, Phone, RefreshCw } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;

export default function StudentProfile() {
  const { id = "" } = useParams();
  const [student, setStudent] = useState<Row | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await lmsApi.getStudents().catch(() => ({ students: [] }));
      const rows = res.students ?? [];
      const match = rows.find(
        (s) => String(s.id ?? "") === id || String(s.admission_no ?? "").replace(/\//g, "-") === id
      );
      setStudent(match ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load student");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { void load(); }, [load]);

  if (loading) return <div className="card p-6 text-sm text-slate-500">Loading student profile…</div>;
  if (error) return <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">{error}</div>;
  if (!student) {
    return (
      <div className="card flex flex-col items-center gap-4 py-16 text-center">
        <h2 className="text-xl font-semibold">Student not found</h2>
        <Link className="btn btn-primary" to="/students"><ArrowLeft size={14} /> Back to directory</Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <Breadcrumb trail={[{ label: "Students", to: "/students" }, { label: String(student.full_name ?? student.name ?? id) }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">{String(student.full_name ?? student.name ?? "")}</h1>
          <p className="text-xs text-slate-500">
            ID: {String(student.admission_no ?? student.admission_number ?? student.id ?? "")}
            {student.class_name ? ` • ${String(student.class_name)}` : ""}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
          <Link to="/students" className="btn btn-ghost"><ArrowLeft size={14} /> Directory</Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="card space-y-2 text-sm">
          <h2 className="font-semibold">Student Details</h2>
          <p><span className="text-slate-500">Gender:</span> {String(student.gender ?? "—")}</p>
          <p><span className="text-slate-500">Date of Birth:</span> {String(student.date_of_birth ?? "—")}</p>
          <p><span className="text-slate-500">Status:</span> {String(student.status ?? (student.is_active === false ? "Inactive" : "Active"))}</p>
          <p><span className="text-slate-500">Address:</span> {String(student.address ?? "—")}</p>
        </section>

        <section className="card space-y-2 text-sm">
          <h2 className="font-semibold">Guardian Contact</h2>
          <p>{String(student.guardian_name ?? "—")}</p>
          {Boolean(student.guardian_phone) && (
            <p className="flex items-center gap-2 text-xs text-slate-600"><Phone size={12} /> {String(student.guardian_phone)}</p>
          )}
          {Boolean(student.guardian_email) && (
            <p className="flex items-center gap-2 text-xs text-slate-600"><Mail size={12} /> {String(student.guardian_email)}</p>
          )}
        </section>
      </div>
    </div>
  );
}