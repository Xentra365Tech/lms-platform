import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Upload, UserPlus } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section id={`staff-step-${n}`} className="card space-y-4">
      <div className="flex items-center gap-3">
        <span className="grid size-7 place-items-center rounded-full bg-brand text-xs font-bold text-white">{n}</span>
        <h2 className="font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function UploadBox({ label, onSelect }: { label: string; onSelect: (file: File | null) => void }) {
  const [name, setName] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="rounded-xl border-2 border-dashed border-slate-200 p-4 text-center">
      <input
        ref={ref}
        type="file"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0] ?? null;
          setName(f?.name ?? "");
          onSelect(f);
        }}
      />
      <button type="button" className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand" onClick={() => ref.current?.click()}>
        <Upload size={14} /> {label}
      </button>
      <p className="mt-1 text-xs text-slate-400">{name || "No file selected"}</p>
    </div>
  );
}

export default function AddStaff() {
  const nav = useNavigate();
  const toast = useToast();

  const [classes, setClasses] = useState<Row[]>([]);
  const [subjects, setSubjects] = useState<Row[]>([]);
  const [saving, setSaving] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [nationality, setNationality] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [altPhone, setAltPhone] = useState("");
  const [address, setAddress] = useState("");

  const [category, setCategory] = useState("Teaching");
  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [employmentType, setEmploymentType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [classId, setClassId] = useState("");

  const [qualification, setQualification] = useState("");
  const [institution, setInstitution] = useState("");
  const [yearCompleted, setYearCompleted] = useState("");
  const [certification, setCertification] = useState("");
  const [experienceYears, setExperienceYears] = useState("");
  const [experienceSummary, setExperienceSummary] = useState("");

  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyRelation, setEmergencyRelation] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const [emergencyAltPhone, setEmergencyAltPhone] = useState("");
  const [emergencyEmail, setEmergencyEmail] = useState("");

  const [docs, setDocs] = useState<{ contract?: File | null; idDoc?: File | null; cert?: File | null }>({});

  const loadMeta = useCallback(async () => {
    const [cls, sub] = await Promise.all([
      lmsApi.getClasses().catch(() => ({ classes: [] })),
      lmsApi.getSubjects().catch(() => ({ subjects: [] })),
    ]);
    setClasses(cls.classes ?? []);
    setSubjects(sub.subjects ?? []);
  }, []);

  useEffect(() => { void loadMeta(); }, [loadMeta]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !jobTitle.trim() || !startDate) {
      return toast("Complete all required fields");
    }
    setSaving(true);
    try {
      const api = lmsApi as typeof lmsApi & {
        createStaff?: (payload: Record<string, unknown>) => Promise<unknown>;
      };
      const payload = {
        full_name: [firstName.trim(), middleName.trim(), lastName.trim()].filter(Boolean).join(" "),
        date_of_birth: dob || null,
        gender: gender || null,
        nationality: nationality || null,
        email: email.trim(),
        phone: phone.trim(),
        alternate_phone: altPhone.trim() || null,
        address: address.trim(),
        category,
        designation: jobTitle.trim(),
        department: department.trim() || null,
        employment_type: employmentType || null,
        start_date: startDate,
        subject_id: subjectId || null,
        class_id: classId || null,
        qualification: qualification.trim() || null,
        institution: institution.trim() || null,
        year_completed: yearCompleted.trim() || null,
        certification: certification.trim() || null,
        experience_years: experienceYears ? Number(experienceYears) : null,
        experience_summary: experienceSummary.trim() || null,
        emergency_contact: {
          name: emergencyName.trim(),
          relationship: emergencyRelation.trim(),
          phone: emergencyPhone.trim(),
          alternate_phone: emergencyAltPhone.trim() || null,
          email: emergencyEmail.trim() || null,
        },
        document_names: [docs.contract?.name, docs.idDoc?.name, docs.cert?.name].filter(Boolean),
      };
      if (typeof api.createStaff === "function") {
        await api.createStaff(payload);
        toast("Staff record created");
        nav("/admin/staff");
      } else {
        toast("Connect POST /api/staff to persist new staff records");
      }
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to save staff");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">Add Staff</h1>
          <p className="text-xs text-slate-500"><Link to="/admin/staff" className="hover:underline">Staff</Link> / Add</p>
        </div>
        <Link to="/admin/staff" className="btn btn-ghost">Back</Link>
      </div>

      <form className="space-y-4" onSubmit={(e) => void submit(e)}>
        <Section n={1} title="Personal & Contact">
          <div className="grid gap-3 sm:grid-cols-3">
            <input className="input h-11" required placeholder="First name *" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            <input className="input h-11" placeholder="Middle name" value={middleName} onChange={(e) => setMiddleName(e.target.value)} />
            <input className="input h-11" required placeholder="Last name *" value={lastName} onChange={(e) => setLastName(e.target.value)} />
            <input type="date" className="input h-11" value={dob} onChange={(e) => setDob(e.target.value)} />
            <input className="input h-11" placeholder="Gender" value={gender} onChange={(e) => setGender(e.target.value)} />
            <input className="input h-11" placeholder="Nationality" value={nationality} onChange={(e) => setNationality(e.target.value)} />
            <input type="email" required className="input h-11" placeholder="Email *" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="tel" required className="input h-11" placeholder="Phone *" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <input type="tel" className="input h-11" placeholder="Alternate phone" value={altPhone} onChange={(e) => setAltPhone(e.target.value)} />
          </div>
          <input className="input h-11 w-full" required placeholder="Residential address *" value={address} onChange={(e) => setAddress(e.target.value)} />
        </Section>

        <Section n={2} title="Employment">
          <div className="flex flex-wrap gap-2 text-xs">
            {["Teaching", "Academic Support", "Non-Academic"].map((v) => (
              <label key={v} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 ${category === v ? "border-brand bg-indigo-50" : ""}`}>
                <input type="radio" name="cat" checked={category === v} onChange={() => setCategory(v)} />
                {v}
              </label>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <input className="input h-11" required placeholder="Job title / role *" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
            <input className="input h-11" required placeholder="Department *" value={department} onChange={(e) => setDepartment(e.target.value)} />
            <input className="input h-11" required placeholder="Employment type *" value={employmentType} onChange={(e) => setEmploymentType(e.target.value)} />
            <input type="date" required className="input h-11" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </div>
          {category === "Teaching" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <select className="input h-11" value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
                <option value="">Assign subject (optional)</option>
                {subjects.map((s) => <option key={String(s.id)} value={String(s.id)}>{String(s.name)}</option>)}
              </select>
              <select className="input h-11" value={classId} onChange={(e) => setClassId(e.target.value)}>
                <option value="">Assign class (optional)</option>
                {classes.map((c) => <option key={String(c.id)} value={String(c.id)}>{String(c.name)}</option>)}
              </select>
            </div>
          )}
        </Section>

        <Section n={3} title="Qualifications & Experience">
          <div className="grid gap-3 sm:grid-cols-3">
            <input className="input h-11" placeholder="Highest qualification" value={qualification} onChange={(e) => setQualification(e.target.value)} />
            <input className="input h-11" placeholder="Institution" value={institution} onChange={(e) => setInstitution(e.target.value)} />
            <input className="input h-11" placeholder="Year completed" value={yearCompleted} onChange={(e) => setYearCompleted(e.target.value)} />
            <input className="input h-11" placeholder="Certification" value={certification} onChange={(e) => setCertification(e.target.value)} />
            <input type="number" min={0} className="input h-11" placeholder="Years of experience" value={experienceYears} onChange={(e) => setExperienceYears(e.target.value)} />
          </div>
          <textarea rows={3} className="input w-full" placeholder="Experience summary" value={experienceSummary} onChange={(e) => setExperienceSummary(e.target.value)} />
        </Section>

        <Section n={4} title="Emergency Contact">
          <div className="grid gap-3 sm:grid-cols-2">
            <input className="input h-11" required placeholder="Full name *" value={emergencyName} onChange={(e) => setEmergencyName(e.target.value)} />
            <input className="input h-11" required placeholder="Relationship *" value={emergencyRelation} onChange={(e) => setEmergencyRelation(e.target.value)} />
            <input type="tel" required className="input h-11" placeholder="Phone *" value={emergencyPhone} onChange={(e) => setEmergencyPhone(e.target.value)} />
            <input type="tel" className="input h-11" placeholder="Alternate phone" value={emergencyAltPhone} onChange={(e) => setEmergencyAltPhone(e.target.value)} />
            <input type="email" className="input h-11" placeholder="Email" value={emergencyEmail} onChange={(e) => setEmergencyEmail(e.target.value)} />
          </div>
        </Section>

        <Section n={5} title="Documents">
          <div className="grid gap-3 sm:grid-cols-3">
            <UploadBox label="Contract" onSelect={(f) => setDocs((p) => ({ ...p, contract: f }))} />
            <UploadBox label="ID Document" onSelect={(f) => setDocs((p) => ({ ...p, idDoc: f }))} />
            <UploadBox label="Certificates" onSelect={(f) => setDocs((p) => ({ ...p, cert: f }))} />
          </div>
        </Section>

        <div className="flex justify-end gap-2">
          <Link to="/admin/staff" className="btn btn-ghost">Cancel</Link>
          <button type="submit" disabled={saving} className="btn btn-primary">
            <UserPlus size={15} /> {saving ? "Saving…" : "Save Staff"}
          </button>
        </div>
      </form>
    </div>
  );
}