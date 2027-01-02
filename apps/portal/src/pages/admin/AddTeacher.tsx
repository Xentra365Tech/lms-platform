import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle2, Copy, UserPlus } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import { apiFetch } from "../../lib/api.ts";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SCHOOL_WINGS = [
  "Creche / Nursery",
  "Primary",
  "Junior (JSS)",
  "Senior (SSS)",
] as const;

type TeacherRoleType = "SUBJECT_TEACHER" | "CLASS_TEACHER" | "BOTH";

interface CreatedTeacherResponse {
  credentials?: {
    login_email?: string;
    onboarding_pin?: string;
    employee_no?: string;
    wing?: string;
    role_type?: TeacherRoleType;
  };
}

interface CreatedTeacherSummary {
  fullName: string;
  loginEmail: string;
  onboardingPin: string;
  employeeNo: string;
  wing: string;
  roleType: TeacherRoleType;
}

export default function AddTeacher() {
  const navigate = useNavigate();
  const toast = useToast();
  const [params] = useSearchParams();

  const [fullName, setFullName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [wing, setWing] = useState<string>("Senior (SSS)");
  const [roleType, setRoleType] = useState<TeacherRoleType>("SUBJECT_TEACHER");
  const [employeeNo, setEmployeeNo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [created, setCreated] = useState<CreatedTeacherSummary | null>(null);

  const returnTo =
    params.get("returnTo") === "/class-allocation"
      ? "/class-allocation"
      : "/admin/teacher-management";

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!fullName.trim()) return setError("Enter full name.");
    if (contactEmail.trim() && !EMAIL_RE.test(contactEmail.trim())) {
      return setError("Enter a valid contact email or leave it blank.");
    }

    setSaving(true);
    try {
      const res = await apiFetch<CreatedTeacherResponse>("/api/teachers", {
        method: "POST",
        body: JSON.stringify({
          full_name: fullName.trim(),
          contact_email: contactEmail.trim() || null,
          phone: phone.trim() || null,
          wing,
          role_type: roleType,
          employee_no: employeeNo.trim() || null,
        }),
      });

      const creds = res.credentials ?? {};
      setCreated({
        fullName: fullName.trim(),
        loginEmail: creds.login_email ?? "",
        onboardingPin: creds.onboarding_pin ?? "",
        employeeNo: creds.employee_no ?? "",
        wing: creds.wing ?? wing,
        roleType: creds.role_type ?? roleType,
      });
      toast("Teacher registered & credentials issued");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Register Teacher</h1>
        <Link to={returnTo} className="btn btn-ghost">
          Back
        </Link>
      </div>

      {created ? (
        <section className="card space-y-4">
          <div className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 size={20} />
            <h2 className="font-semibold">{created.fullName} registered</h2>
          </div>
          <p className="text-xs text-slate-600">
            Save these one-time credentials now. The onboarding PIN is not stored in plaintext.
          </p>
          <div className="space-y-1 rounded-xl bg-slate-50 p-3.5 font-mono text-sm">
            <p>Staff ID: {created.employeeNo}</p>
            <p>Wing: {created.wing}</p>
            <p>Assignment Type: {created.roleType.replace("_", " ")}</p>
            <p>Login Email: {created.loginEmail}</p>
            <p>Onboarding PIN: {created.onboardingPin}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                void navigator.clipboard?.writeText(
                  `Staff ID: ${created.employeeNo}\nLogin Email: ${created.loginEmail}\nOnboarding PIN: ${created.onboardingPin}`
                );
                toast("Credentials copied");
              }}
            >
              <Copy size={14} /> Copy credentials
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setCreated(null);
                setFullName("");
                setContactEmail("");
                setPhone("");
                setEmployeeNo("");
              }}
            >
              Register another
            </button>
            <button type="button" className="btn btn-primary" onClick={() => navigate(returnTo)}>
              Done
            </button>
          </div>
        </section>
      ) : (
        <form className="card space-y-4" onSubmit={(e) => void onSubmit(e)} noValidate>
          {error && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{error}</p>
          )}
          <label className="grid gap-1 text-sm">
            Full name *
            <input
              className="input h-11"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 text-sm">
              Section / Wing *
              <select
                className="input h-11"
                value={wing}
                onChange={(e) => setWing(e.target.value)}
              >
                {SCHOOL_WINGS.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1 text-sm">
              Teacher Role Type *
              <select
                className="input h-11"
                value={roleType}
                onChange={(e) => setRoleType(e.target.value as TeacherRoleType)}
              >
                <option value="SUBJECT_TEACHER">Subject Teacher</option>
                <option value="CLASS_TEACHER">Class Teacher</option>
                <option value="BOTH">Class &amp; Subject Teacher</option>
              </select>
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 text-sm">
              Staff ID (optional)
              <input
                className="input h-11"
                placeholder="Auto-generated if blank"
                value={employeeNo}
                onChange={(e) => setEmployeeNo(e.target.value)}
              />
            </label>
            <label className="grid gap-1 text-sm">
              Phone (optional)
              <input
                className="input h-11"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
          </div>
          <label className="grid gap-1 text-sm">
            Personal / Recovery Email (optional)
            <input
              className="input h-11"
              type="email"
              placeholder="Portal login email is auto-generated"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
            />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className="btn btn-ghost" onClick={() => navigate(returnTo)}>
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn btn-primary">
              <UserPlus size={15} /> {saving ? "Issuing account…" : "Register"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}