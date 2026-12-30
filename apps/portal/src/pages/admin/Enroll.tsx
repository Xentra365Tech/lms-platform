import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;

export default function Enroll() {
  const nav = useNavigate();
  const toast = useToast();
  const [classes, setClasses] = useState<Row[]>([]);
  const [sessions, setSessions] = useState<Row[]>([]);
  const [saving, setSaving] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [classId, setClassId] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [guardianEmail, setGuardianEmail] = useState("");
  const [address, setAddress] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const loadMeta = useCallback(async () => {
    const [cRes, sRes] = await Promise.all([
      lmsApi.getClasses().catch(() => ({ classes: [] })),
      lmsApi.getSessions().catch(() => ({ sessions: [] })),
    ]);
    setClasses(cRes.classes ?? []);
    setSessions(sRes.sessions ?? []);
  }, []);

  useEffect(() => { void loadMeta(); }, [loadMeta]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!confirmed) return toast("Confirm that the details are accurate");
    const fullName = [firstName.trim(), middleName.trim(), lastName.trim()].filter(Boolean).join(" ");
    if (!fullName || !classId) return toast("Enter student name and select a class");

    setSaving(true);
    try {
      const api = lmsApi as typeof lmsApi & {
        createStudent?: (payload: Record<string, unknown>) => Promise<unknown>;
      };
      if (typeof api.createStudent === "function") {
        await api.createStudent({
          full_name: fullName,
          date_of_birth: dob || null,
          gender: gender || null,
          current_class_id: classId,
          session_id: sessionId || null,
          guardian_name: guardianName.trim() || null,
          guardian_phone: guardianPhone.trim() || null,
          guardian_email: guardianEmail.trim() || null,
          address: address.trim() || null,
        });
        toast("Student enrolled");
        nav("/students");
      } else {
        toast("Connect POST /api/students to enroll students");
      }
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to enroll student");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Breadcrumb trail={[{ label: "Students", to: "/students" }, { label: "Enroll" }]} />
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Enroll New Student</h1>
        <Link to="/students" className="btn btn-ghost">Cancel</Link>
      </div>

      <form className="card space-y-4" onSubmit={(e) => void submit(e)}>
        <div className="grid gap-3 sm:grid-cols-3">
          <input className="input h-11" required placeholder="First name *" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          <input className="input h-11" placeholder="Middle name" value={middleName} onChange={(e) => setMiddleName(e.target.value)} />
          <input className="input h-11" required placeholder="Last name *" value={lastName} onChange={(e) => setLastName(e.target.value)} />
          <input type="date" className="input h-11" value={dob} onChange={(e) => setDob(e.target.value)} />
          <select className="input h-11" value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <select className="input h-11" required value={classId} onChange={(e) => setClassId(e.target.value)}>
            <option value="">Select class *</option>
            {classes.map((c) => <option key={String(c.id)} value={String(c.id)}>{String(c.name)}</option>)}
          </select>
          <select className="input h-11" value={sessionId} onChange={(e) => setSessionId(e.target.value)}>
            <option value="">Select session</option>
            {sessions.map((s) => <option key={String(s.id)} value={String(s.id)}>{String(s.name)} {String(s.active_term ?? "")}</option>)}
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 border-t pt-4">
          <input className="input h-11" placeholder="Guardian full name" value={guardianName} onChange={(e) => setGuardianName(e.target.value)} />
          <input className="input h-11" type="tel" placeholder="Guardian phone" value={guardianPhone} onChange={(e) => setGuardianPhone(e.target.value)} />
          <input className="input h-11" type="email" placeholder="Guardian email" value={guardianEmail} onChange={(e) => setGuardianEmail(e.target.value)} />
        </div>

        <input className="input h-11 w-full" placeholder="Home address" value={address} onChange={(e) => setAddress(e.target.value)} />

        <label className="flex items-center gap-2 text-xs text-slate-600">
          <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
          I confirm the information provided is accurate.
        </label>

        <div className="flex justify-end gap-2">
          <Link to="/students" className="btn btn-ghost">Cancel</Link>
          <button type="submit" disabled={saving} className="btn btn-primary">
            <UserPlus size={15} /> {saving ? "Enrolling…" : "Enroll Student"}
          </button>
        </div>
      </form>
    </div>
  );
}