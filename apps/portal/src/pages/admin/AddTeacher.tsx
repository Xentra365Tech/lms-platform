import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle2, ChevronRight, Copy, UserPlus } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import { useAllocation, type AllocationTeacher } from "../../context/AllocationStore.tsx";

interface TeacherForm {
  fullName: string;
  email: string;
  phone: string;
}

type TeacherFormField = keyof TeacherForm;
type TeacherFormErrors = Partial<Record<TeacherFormField, string>>;

const EMPTY_FORM: TeacherForm = { fullName: "", email: "", phone: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AddTeacher() {
  const navigate = useNavigate();
  const toast = useToast();
  const { addTeacher } = useAllocation();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState<TeacherForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<TeacherFormErrors>({});
  const [registeredTeacher, setRegisteredTeacher] = useState<AllocationTeacher | null>(null);

  const requestedReturn = searchParams.get("returnTo");
  const returnTo = requestedReturn === "/class-allocation" ? requestedReturn : "/teacher-management";

  const updateField = (field: TeacherFormField) => (event: ChangeEvent<HTMLInputElement>) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: TeacherFormErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Enter the teacher's full name.";
    if (!form.email.trim()) nextErrors.email = "Enter an email address.";
    else if (!EMAIL_PATTERN.test(form.email.trim())) nextErrors.email = "Enter a valid email address.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const result = addTeacher(form);
    if ("error" in result) {
      setErrors({ email: result.error });
      return;
    }

    setRegisteredTeacher(result.teacher);
    setErrors({});
    toast("Teacher registered. Mock login generated.");
  };

  const copyLogin = async () => {
    if (!registeredTeacher) return;
    try {
      await navigator.clipboard.writeText(
        `Username: ${registeredTeacher.username}\nTemporary password: ${registeredTeacher.password}`,
      );
      toast("Login details copied.");
    } catch {
      toast("Could not copy login details. Check clipboard permissions and try again.");
    }
  };

  const registerAnother = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setRegisteredTeacher(null);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/teacher-management" className="hover:text-brand">Teacher Management</Link>
        <ChevronRight size={14} />
        <span aria-current="page" className="font-bold text-ink">Register Teacher</span>
      </nav>

      <header>
        <h1 className="text-2xl font-bold">Register Teacher</h1>
        <p className="mt-1 text-sm text-slate-500">Create a teacher profile and generate mock login details.</p>
      </header>

      {registeredTeacher ? (
        <section className="card border border-green-200 bg-green-50/60">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 flex-none text-green-600" size={22} />
            <div className="min-w-0 flex-1">
              <h2 className="font-semibold text-green-800">Mock login generated</h2>
              <p className="mt-1 text-sm text-slate-600">{registeredTeacher.fullName} has been registered.</p>
              <dl className="mt-4 grid gap-3 rounded-xl bg-white p-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-slate-500">Username</dt>
                  <dd className="mt-1 break-all font-mono">{registeredTeacher.username}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Temporary password</dt>
                  <dd className="mt-1 font-mono">{registeredTeacher.password}</dd>
                </div>
              </dl>
              <button className="btn btn-ghost mt-3" onClick={() => void copyLogin()}>
                <Copy size={15} /> Copy login details
              </button>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <button className="btn btn-ghost" onClick={registerAnother}>Register another</button>
            <button className="btn btn-primary" onClick={() => navigate(returnTo)}>Back to Teacher Management</button>
          </div>
        </section>
      ) : (
        <form className="card space-y-4" onSubmit={handleSubmit} noValidate>
          <label className="grid gap-1.5 text-sm font-medium">
            Full name <span className="text-red-600">*</span>
            <input
              autoComplete="name"
              className={`input h-11 ${errors.fullName ? "border-red-500" : ""}`}
              value={form.fullName}
              onChange={updateField("fullName")}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "teacher-name-error" : undefined}
            />
            {errors.fullName && <span id="teacher-name-error" className="text-xs font-normal text-red-600">{errors.fullName}</span>}
          </label>

          <label className="grid gap-1.5 text-sm font-medium">
            Email <span className="text-red-600">*</span>
            <input
              autoComplete="email"
              className={`input h-11 ${errors.email ? "border-red-500" : ""}`}
              type="email"
              value={form.email}
              onChange={updateField("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "teacher-email-error" : undefined}
            />
            {errors.email && <span id="teacher-email-error" className="text-xs font-normal text-red-600">{errors.email}</span>}
          </label>

          <label className="grid gap-1.5 text-sm font-medium">
            Phone number
            <input autoComplete="tel" className="input h-11" type="tel" value={form.phone} onChange={updateField("phone")} />
          </label>

          <div className="flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
            <button type="button" className="btn btn-ghost" onClick={() => navigate("/teacher-management")}>Cancel</button>
            <button type="submit" className="btn btn-primary"><UserPlus size={16} /> Register Teacher</button>
          </div>
        </form>
      )}
    </div>
  );
}