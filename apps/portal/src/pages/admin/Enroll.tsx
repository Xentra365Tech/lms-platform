import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle2, Copy, UserPlus } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { apiFetch } from "../../lib/api.ts";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;

interface EnrollResponse {
  student?: {
    id?: string;
    admission_no?: string;
  };
  parent_user_id?: string | null;
  credentials?: {
    admission_no?: string;
    student_pin?: string;
    parent_email?: string;
    parent_temp_password?: string;
  };
}

export default function Enroll() {
  const nav = useNavigate();
  const toast = useToast();
  const [classes, setClasses] = useState<Row[]>([]);
  const [sessions, setSessions] = useState<Row[]>([]);
  const [saving, setSaving] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [admissionNo, setAdmissionNo] = useState("");
  const [enrollmentYear, setEnrollmentYear] = useState(String(new Date().getFullYear()));
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [classId, setClassId] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [guardianEmail, setGuardianEmail] = useState("");
  const [address, setAddress] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [issued, setIssued] = useState<{
    studentName: string;
    credentials: NonNullable<EnrollResponse["credentials"]>;
  } | null>(null);

  const loadMeta = useCallback(async () => {
    const [cRes, sRes] = await Promise.all([
      lmsApi.getClasses().catch(() => ({ classes: [] })),
      lmsApi.getSessions().catch(() => ({ sessions: [] })),
    ]);
    setClasses(cRes.classes ?? []);
    setSessions(sRes.sessions ?? []);
  }, []);

  useEffect(() => {
    void loadMeta();
  }, [loadMeta]);

  const resetForm = () => {
    setIssued(null);
    setError(null);
    setFirstName("");
    setMiddleName("");
    setLastName("");
    setAdmissionNo("");
    setEnrollmentYear(String(new Date().getFullYear()));
    setDob("");
    setGender("");
    setClassId("");
    setSessionId("");
    setGuardianName("");
    setGuardianPhone("");
    setGuardianEmail("");
    setAddress("");
    setConfirmed(false);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!confirmed) {
      setError("Confirm that the information provided is accurate.");
      return;
    }

    const fullName = [firstName.trim(), middleName.trim(), lastName.trim()]
      .filter(Boolean)
      .join(" ");
    if (!fullName || !classId) {
      setError("Enter student name and select a class.");
      return;
    }

    setSaving(true);
    try {
      const res = await apiFetch<EnrollResponse>("/api/students", {
        method: "POST",
        body: JSON.stringify({
          full_name: fullName,
          admission_no: admissionNo.trim() || undefined,
          enrollment_year: enrollmentYear.trim() || undefined,
          current_class_id: classId,
          gender: gender || null,
          date_of_birth: dob || null,
          session_id: sessionId || null,
          guardian_name: guardianName.trim() || null,
          guardian_phone: guardianPhone.trim() || null,
          parent_full_name: guardianName.trim() || undefined,
          parent_email: guardianEmail.trim() || undefined,
          address: address.trim() || null,
        }),
      });

      setIssued({
        studentName: fullName,
        credentials: res.credentials ?? {
          admission_no: res.student?.admission_no ?? admissionNo.trim(),
        },
      });
      toast("Student enrolled");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to enroll student";
      setError(message);
      toast(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Breadcrumb trail={[{ label: "Students", to: "/students" }, { label: "Enroll" }]} />
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Enroll New Student</h1>
        <Link to="/students" className="btn btn-ghost">
          Cancel
        </Link>
      </div>

      {issued ? (
        <section className="card space-y-4">
          <div className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 size={20} />
            <h2 className="font-semibold">{issued.studentName} enrolled</h2>
          </div>
          <p className="text-xs text-slate-600">
            Student login uses Admission Number + 4-digit PIN. Save these details now.
          </p>
          <div className="space-y-1 rounded-xl bg-slate-50 p-3.5 font-mono text-sm">
            {issued.credentials.admission_no && (
              <p>Admission No: {issued.credentials.admission_no}</p>
            )}
            {issued.credentials.student_pin && (
              <p>Student PIN: {issued.credentials.student_pin}</p>
            )}
            {issued.credentials.parent_email && (
              <p>Parent Email: {issued.credentials.parent_email}</p>
            )}
            {issued.credentials.parent_temp_password && (
              <p>Parent Temp Password: {issued.credentials.parent_temp_password}</p>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                const lines = [
                  issued.credentials.admission_no
                    ? `Admission No: ${issued.credentials.admission_no}`
                    : "",
                  issued.credentials.student_pin
                    ? `PIN: ${issued.credentials.student_pin}`
                    : "",
                  issued.credentials.parent_email
                    ? `Parent Email: ${issued.credentials.parent_email}`
                    : "",
                  issued.credentials.parent_temp_password
                    ? `Parent Password: ${issued.credentials.parent_temp_password}`
                    : "",
                ].filter(Boolean);
                void navigator.clipboard?.writeText(lines.join("\n"));
                toast("Credentials copied");
              }}
            >
              <Copy size={14} /> Copy login details
            </button>
            <button type="button" className="btn btn-ghost" onClick={resetForm}>
              Enroll another
            </button>
            <button type="button" className="btn btn-primary" onClick={() => nav("/students")}>
              Done
            </button>
          </div>
        </section>
      ) : (
        <form className="card space-y-4" onSubmit={(e) => void submit(e)}>
          {error && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{error}</p>
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            <input
              className="input h-11"
              required
              placeholder="First name *"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              className="input h-11"
              placeholder="Middle name"
              value={middleName}
              onChange={(e) => setMiddleName(e.target.value)}
            />
            <input
              className="input h-11"
              required
              placeholder="Last name *"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
            <input
              className="input h-11"
              placeholder="Admission no (auto if blank)"
              value={admissionNo}
              onChange={(e) => setAdmissionNo(e.target.value)}
            />
            <input
              className="input h-11"
              inputMode="numeric"
              placeholder="Enrollment year (e.g. 2027)"
              value={enrollmentYear}
              onChange={(e) => setEnrollmentYear(e.target.value)}
            />
            <input
              type="date"
              className="input h-11"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
            />
            <select
              className="input h-11"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            >
              <option value="">Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            <select
              className="input h-11"
              required
              value={classId}
              onChange={(e) => setClassId(e.target.value)}
            >
              <option value="">Select class *</option>
              {classes.map((c) => (
                <option key={String(c.id)} value={String(c.id)}>
                  {String(c.name)}
                </option>
              ))}
            </select>
            <select
              className="input h-11"
              value={sessionId}
              onChange={(e) => setSessionId(e.target.value)}
            >
              <option value="">Select session</option>
              {sessions.map((s) => (
                <option key={String(s.id)} value={String(s.id)}>
                  {String(s.name)} {String(s.current_term ?? s.active_term ?? s.term ?? "")}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 border-t pt-4 sm:grid-cols-3">
            <input
              className="input h-11"
              placeholder="Guardian full name"
              value={guardianName}
              onChange={(e) => setGuardianName(e.target.value)}
            />
            <input
              className="input h-11"
              type="tel"
              placeholder="Guardian phone"
              value={guardianPhone}
              onChange={(e) => setGuardianPhone(e.target.value)}
            />
            <input
              className="input h-11"
              type="email"
              placeholder="Guardian email (creates parent login)"
              value={guardianEmail}
              onChange={(e) => setGuardianEmail(e.target.value)}
            />
          </div>

          <input
            className="input h-11 w-full"
            placeholder="Home address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />

          <label className="flex items-center gap-2 text-xs text-slate-600">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
            />
            I confirm the information provided is accurate.
          </label>

          <div className="flex justify-end gap-2">
            <Link to="/students" className="btn btn-ghost">
              Cancel
            </Link>
            <button type="submit" disabled={saving} className="btn btn-primary">
              <UserPlus size={15} /> {saving ? "Enrolling…" : "Enroll Student"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}