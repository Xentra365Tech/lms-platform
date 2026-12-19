import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Info } from "lucide-react";

const STEPS = [
  {
    step: "STEP 1",
    title: "Submit Inquiry Form",
    desc: "Complete the online application below or pick up a form at our Ikeja GRA Admissions Office.",
  },
  {
    step: "STEP 2",
    title: "Campus Tour & Chat",
    desc: "Visit our classrooms and laboratories with your child and meet the division coordinator.",
  },
  {
    step: "STEP 3",
    title: "Placement Assessment",
    desc: "Play-based observation for Early Years; literacy, numeracy, and reasoning for Primary & Secondary.",
  },
  {
    step: "STEP 4",
    title: "Offer & Enrolment",
    desc: "Receive an admission letter within 5 working days and confirm your seat with acceptance fees.",
  },
];

const TUITION = [
  { division: "Creche & Toddler", fee: "₦320,000" },
  { division: "Nursery (1–3)", fee: "₦385,000" },
  { division: "Primary (Years 1–6)", fee: "₦460,000" },
  { division: "Secondary (JSS 1–SSS 3)", fee: "₦595,000" },
];

export default function AdmissionsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    parentName: "",
    childName: "",
    division: "",
    phone: "",
    email: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-5 py-12">
      <div>
        <p className="text-[11px] font-semibold text-slate-400">
          <Link to="/" className="hover:text-[#881337]">
            Home
          </Link>{" "}
          / Admissions
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
          Admissions 2026/2027
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          A transparent four-step journey from inquiry to enrolment across
          Creche, Nursery, Primary, and Secondary.
        </p>
      </div>

      <section>
        <h2 className="text-base font-bold text-slate-900">Admission Process</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#881337]">
                {item.step}
              </p>
              <h3 className="mt-1 text-sm font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs">
            <h3 className="text-sm font-bold text-slate-900">
              Requirements Checklist
            </h3>
            <ul className="mt-3 space-y-2 text-slate-600">
              <li>• Two recent passport photographs of the child</li>
              <li>• Copy of child&apos;s birth certificate</li>
              <li>• Immunization record (Creche, Nursery &amp; Primary)</li>
              <li>• Last two termly academic reports (Transfer students)</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Termly Tuition Summary
              </h3>
              <span className="text-[11px] text-slate-400">Tuition / Term</span>
            </div>
            <div className="mt-3 divide-y divide-slate-100">
              {TUITION.map((item) => (
                <div
                  key={item.division}
                  className="flex items-center justify-between py-2"
                >
                  <span className="text-slate-600">{item.division}</span>
                  <span className="font-bold text-slate-900">{item.fee}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 text-xs">
            <h3 className="text-sm font-bold text-slate-900">Key Dates</h3>
            <div className="mt-3 space-y-2 text-slate-600">
              <div className="flex justify-between">
                <span>First Entrance Screening</span>
                <b className="text-slate-900">14 FEB 2026</b>
              </div>
              <div className="flex justify-between">
                <span>Second Entrance Screening</span>
                <b className="text-slate-900">16 MAY 2026</b>
              </div>
              <div className="flex justify-between">
                <span>2026/2027 Session Resumption</span>
                <b className="text-slate-900">14 SEP 2026</b>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs"
        >
          <div>
            <h2 className="text-lg font-bold text-slate-900">Apply Now</h2>
            <p className="mt-0.5 text-slate-500">
              This demo form does not send inquiries. Contact our Admissions
              Office directly using the details on the{" "}
              <Link
                to="/contact"
                className="font-semibold text-[#881337] hover:underline"
              >
                Contact page
              </Link>
              .
            </p>
          </div>

          {submitted && (
            <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-900">
              <Info size={16} />
              <span>
                Demo only: no admission inquiry was sent. Please contact the
                Admissions Office directly.
              </span>
            </div>
          )}

          <label className="grid gap-1 font-semibold text-slate-700">
            Parent / Guardian Name
            <input
              required
              value={form.parentName}
              onChange={(e) =>
                setForm({ ...form, parentName: e.target.value })
              }
              placeholder="e.g. Mr. Babajide Ogunleye"
              className="rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#881337]"
            />
          </label>

          <label className="grid gap-1 font-semibold text-slate-700">
            Child&apos;s Full Name
            <input
              required
              value={form.childName}
              onChange={(e) => setForm({ ...form, childName: e.target.value })}
              placeholder="e.g. Oluwatosin Ogunleye"
              className="rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#881337]"
            />
          </label>

          <label className="grid gap-1 font-semibold text-slate-700">
            Class Applying For
            <select
              required
              value={form.division}
              onChange={(e) => setForm({ ...form, division: e.target.value })}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal outline-none focus:border-[#881337]"
            >
              <option value="">Select class...</option>
              <option>Creche</option>
              <option>Nursery</option>
              <option>Primary</option>
              <option>Secondary</option>
            </select>
          </label>

          <label className="grid gap-1 font-semibold text-slate-700">
            Phone Number
            <input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+234 803 000 0000"
              className="rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#881337]"
            />
          </label>

          <label className="grid gap-1 font-semibold text-slate-700">
            Email Address
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="parent@example.com"
              className="rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#881337]"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#881337] py-3 text-xs font-bold text-white hover:bg-[#70102d]"
          >
            Submit Demo Inquiry
          </button>
        </form>
      </div>
    </div>
  );
}
