import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle2, Copy, UserPlus } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface CreatedTeacher {
  fullName: string;
  email: string;
  username?: string;
  tempPassword?: string;
}

export default function AddTeacher() {
  const navigate = useNavigate();
  const toast = useToast();
  const [params] = useSearchParams();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [created, setCreated] = useState<CreatedTeacher | null>(null);

  const returnTo = params.get("returnTo") === "/class-allocation" ? "/class-allocation" : "/teacher-management";

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!fullName.trim()) return setError("Enter full name.");
    if (!EMAIL_RE.test(email.trim())) return setError("Enter a valid email.");

    setSaving(true);
    try {
      const api = lmsApi as typeof lmsApi & {
        createTeacher?: (payload: Record<string, unknown>) => Promise<Record<string, unknown>>;
      };
      if (typeof api.createTeacher !== "function") {
        return toast("Connect POST /api/teachers to register teachers");
      }
      const res = await api.createTeacher({
        full_name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        department: department.trim() || null,
        role: "TEACHER",
      });
      setCreated({
        fullName: fullName.trim(),
        email: email.trim(),
        username: String(res.username ?? ""),
        tempPassword: String(res.temporary_password ?? ""),
      });
      toast("Teacher registered");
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
        <Link to={returnTo} className="btn btn-ghost">Back</Link>
      </div>

      {created ? (
        <section className="card space-y-4">
          <div className="flex items-center gap-2 text-green-700">
            <CheckCircle2 size={20} />
            <h2 className="font-semibold">{created.fullName} registered</h2>
          </div>
          {(created.username || created.tempPassword) && (
            <div className="rounded-xl bg-slate-50 p-3 text-sm font-mono space-y-1">
              {created.username && <p>Username: {created.username}</p>}
              {created.tempPassword && <p>Temporary password: {created.tempPassword}</p>}
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {(created.username || created.tempPassword) && (
              <button
                className="btn btn-ghost"
                onClick={() => {
                  void navigator.clipboard?.writeText(`Username: ${created.username ?? ""}\nPassword: ${created.tempPassword ?? ""}`);
                  toast("Copied");
                }}
              >
                <Copy size={14} /> Copy
              </button>
            )}
            <button className="btn btn-ghost" onClick={() => { setCreated(null); setFullName(""); setEmail(""); setPhone(""); setDepartment(""); }}>
              Register another
            </button>
            <button className="btn btn-primary" onClick={() => navigate(returnTo)}>Done</button>
          </div>
        </section>
      ) : (
        <form className="card space-y-4" onSubmit={(e) => void onSubmit(e)} noValidate>
          {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">{error}</p>}
          <label className="grid gap-1 text-sm">
            Full name *
            <input className="input h-11" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </label>
          <label className="grid gap-1 text-sm">
            Email *
            <input className="input h-11" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="grid gap-1 text-sm">
            Department
            <input className="input h-11" value={department} onChange={(e) => setDepartment(e.target.value)} />
          </label>
          <label className="grid gap-1 text-sm">
            Phone
            <input className="input h-11" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className="btn btn-ghost" onClick={() => navigate(returnTo)}>Cancel</button>
            <button type="submit" disabled={saving} className="btn btn-primary">
              <UserPlus size={15} /> {saving ? "Saving…" : "Register"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}