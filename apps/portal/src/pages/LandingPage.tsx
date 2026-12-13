import { useRef, useState, type ChangeEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BookOpenCheck,
  Building2,
  Check,
  CheckCircle2,
  ChevronLeft,
  CreditCard,
  GraduationCap,
  Layers,
  Lock,
  Monitor,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Upload,
  Users,
} from "lucide-react";
import logo from "../assets/logo.png";
import { useSuperAdmin, type SchoolScope } from "../context/SuperAdminContext.tsx";
import { useToast } from "../context/AppContext.tsx";

type PortalThemePreference = "Light" | "Dark" | "System";

const CREST_PRESETS = [
  { id: "indigo", bg: "bg-indigo-100 text-indigo-700 border-indigo-300", dot: "bg-indigo-600" },
  { id: "emerald", bg: "bg-emerald-100 text-emerald-700 border-emerald-300", dot: "bg-emerald-600" },
  { id: "amber", bg: "bg-amber-100 text-amber-800 border-amber-300", dot: "bg-amber-600" },
  { id: "rose", bg: "bg-rose-100 text-rose-700 border-rose-300", dot: "bg-rose-600" },
  { id: "slate", bg: "bg-slate-200 text-slate-800 border-slate-400", dot: "bg-slate-700" },
];

const NIGERIA_STATES = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT (Abuja)",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
] as const;

const SCHOOL_SCOPES: SchoolScope[] = [
  "Creche – Nursery – Primary",
  "JSS 1 – JSS 3",
  "SS 1 – SS 3",
  "JSS 1 – SS 3",
  "Creche – SS 3",
];

const ONE_TIME_SETUP_FEE = 350000;

function slugifySubdomain(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 28);
}

export default function LandingPage() {
  const navigate = useNavigate();
  const { onboardSchool } = useSuperAdmin();
  const toast = useToast();
  const enrollSectionRef = useRef<HTMLElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [schoolName, setSchoolName] = useState("");
  const [subdomain, setSubdomain] = useState("");
  const [subdomainEdited, setSubdomainEdited] = useState(false);
  const [stateName, setStateName] = useState<string>("Kwara");
  const [lga, setLga] = useState("");
  const [scope, setScope] = useState<SchoolScope>("Creche – SS 3");

  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [selectedPreset, setSelectedPreset] = useState(CREST_PRESETS[0].id);
  const [themePref, setThemePref] = useState<PortalThemePreference>("System");

  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPhone, setAdminPhone] = useState("");
  const [estimatedStudents, setEstimatedStudents] = useState("450");
  const [chargeResultAccess, setChargeResultAccess] = useState(true);
  const [chargeCourseReg, setChargeCourseReg] = useState(true);
  const [resultFeeNaira, setResultFeeNaira] = useState("1000");
  const [courseRegFeeNaira, setCourseRegFeeNaira] = useState("500");

  const [submitting, setSubmitting] = useState(false);

  const scrollToEnroll = () => {
    enrollSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSchoolNameChange = (value: string) => {
    setSchoolName(value);
    if (!subdomainEdited) {
      setSubdomain(slugifySubdomain(value));
    }
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast("Logo must be 2 MB or smaller (JPG, PNG, WEBP).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const schoolInitials =
    schoolName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("") || "ME";

  const activePreset =
    CREST_PRESETS.find((p) => p.id === selectedPreset) ?? CREST_PRESETS[0];

  const canProceedStep1 =
    schoolName.trim().length >= 3 &&
    subdomain.trim().length >= 3 &&
    lga.trim().length >= 2;

  const canProceedStep3 =
    adminName.trim().length >= 3 &&
    adminEmail.includes("@") &&
    adminPhone.trim().length >= 8;

  const handleCompleteOnboarding = () => {
    setSubmitting(true);
    const created = onboardSchool({
      name: schoolName,
      subdomain: subdomain || slugifySubdomain(schoolName) || "newschool",
      state: stateName,
      lga: lga || "Central",
      scope,
      tier: Number(estimatedStudents) > 1000 ? "Enterprise" : "Standard",
      adminName,
      adminEmail,
    });

    setTimeout(() => {
      setSubmitting(false);
      toast(`${created.name} provisioned at ${created.subdomain}`);
      navigate("/admin");
    }, 450);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-[#17181C]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <img src={logo} alt="MightyEd" className="size-9" />
            <div className="leading-tight">
              <strong className="block text-base font-bold tracking-tight text-slate-900">
                MightyEd
              </strong>
              <span className="text-[11px] font-medium text-slate-500">
                School Operating System
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#platform" className="hover:text-[#3F01AD]">
              Platform
            </a>
            <a href="#pricing-model" className="hover:text-[#3F01AD]">
              Pricing &amp; Fee Model
            </a>
            <a href="#enroll-school" className="hover:text-[#3F01AD]">
              Enroll School
            </a>
            <Link to="/dev-portals" className="text-slate-500 hover:text-slate-900">
              Demo Portals
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              to="/dev-portals"
              className="hidden rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:inline-flex"
            >
              Portal Login
            </Link>
            <button
              type="button"
              onClick={scrollToEnroll}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#3F01AD] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#32018A] sm:text-sm"
            >
              Enroll Your School <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-[#3F01AD]">
              <Sparkles size={14} /> Built for Nigerian Schools (Creche, Nursery, Primary, JSS &amp; SS)
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              One unified portal for your{" "}
              <span className="text-[#3F01AD]">Admins, Teachers &amp; Students.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Launch your school&apos;s dedicated workspace (
              <code className="rounded bg-slate-200/70 px-1.5 py-0.5 text-sm text-slate-800">
                yourschool.mightyed.ng
              </code>
              ) across Creche, Nursery, Primary, Junior, and Senior Secondary wings with
              zero heavy recurring software bills.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToEnroll}
                className="inline-flex items-center gap-2 rounded-xl bg-[#3F01AD] px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#32018A]"
              >
                Start School Onboarding <ArrowRight size={16} />
              </button>
              <Link
                to="/dev-portals"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Explore Live Portals
              </Link>
            </div>

            {/* <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6 sm:max-w-lg">
              <div>
                <p className="text-xl font-bold text-slate-900">1x Setup</p>
                <p className="text-xs text-slate-500">One-time school onboarding</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">4 Portals</p>
                <p className="text-xs text-slate-500">Admin, Teacher, Student, Owner</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">100% Isolated</p>
                <p className="text-xs text-slate-500">Dedicated school subdomain</p>
              </div>
            </div> */}
          </div>

          {/* Right Hero Card: Live Tenant Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-rose-400" />
                  <span className="size-2.5 rounded-full bg-amber-400" />
                  <span className="size-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-600">
                  https://{subdomain || "yourschool"}.mightyed.ng
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-gradient-to-r from-[#3F01AD] to-indigo-700 p-4 text-white">
                  <p className="text-xs uppercase tracking-wider text-indigo-200">
                    Dedicated Multi-Tenant Instance
                  </p>
                  <p className="mt-1 text-lg font-bold">
                    {schoolName.trim() || "Your School Name"}
                  </p>
                  <p className="mt-0.5 text-xs text-indigo-100">
                    {scope} • {stateName}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <p className="text-xs font-medium text-slate-500">School Onboarding</p>
                    <p className="mt-1 text-base font-bold text-slate-900">
                      ₦{ONE_TIME_SETUP_FEE.toLocaleString()}
                    </p>
                    <p className="text-[11px] text-emerald-700">One-time lifetime setup</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <p className="text-xs font-medium text-slate-500">Student Portal Pass</p>
                    <p className="mt-1 text-base font-bold text-slate-900">
                      ₦{Number(resultFeeNaira || 1000).toLocaleString()} / term
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Results &amp; course registration
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 p-3.5 text-xs text-slate-600">
                  <div className="flex items-center justify-between py-1">
                    <span>CA &amp; Exam Report Card Generator</span>
                    <span className="font-semibold text-emerald-700">Included</span>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span>Teacher Lesson Notes &amp; Attendance</span>
                    <span className="font-semibold text-emerald-700">Included</span>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span>Student CBT Practice &amp; Modules</span>
                    <span className="font-semibold text-emerald-700">Included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features Grid */}
      <section id="platform" className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#3F01AD]">
              Complete School Workflows
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Built around how Nigerian schools actually run
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "School Admin & Bursary Control",
                desc: "Manage student rosters, class promotions, staff RBAC permissions, fee structures, defaulters, and official certificates.",
              },
              {
                icon: BookOpenCheck,
                title: "Teacher Gradebook & Lesson Notes",
                desc: "Enter 1st CA, 2nd CA, and Exam scores, log affective & psychomotor ratings, take daily attendance, and publish assignments.",
              },
              {
                icon: GraduationCap,
                title: "Student & Parent Result Portal",
                desc: "Register subjects per term, view timetables, read curriculum modules, watch video lessons, and check termly grades.",
              },
              {
                icon: Layers,
                title: "Creche to SS 3 Multi-Wing Support",
                desc: "Supports Creche, Nursery, Primary, Junior Secondary (JSS 1–3), and Senior Secondary (SS 1–3) streams seamlessly.",
              },
              {
                icon: CreditCard,
                title: "Automated Result & Registration Access",
                desc: "Gate termly report card viewing and course registration behind verified student/parent payments with instant receipts.",
              },
              {
                icon: Users,
                title: "Isolated Multi-Tenant Security",
                desc: "Every school runs on its own subdomain with strict school-level data isolation and audited administrative actions.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-[#F8F9FC] p-6"
                >
                  <div className="grid size-10 place-items-center rounded-xl bg-indigo-100 text-[#3F01AD]">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transparent Pricing & Fee Model */}
      <section id="pricing-model" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#3F01AD]">
            Simple, School-Friendly Model
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            One-time school setup. Pay-per-use for students &amp; parents.
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            No crippling annual software renewals for the school. Pay once to deploy your
            school portal, while students and parents pay a small termly access fee when
            registering courses or viewing term results.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border-2 border-[#3F01AD] bg-white p-7 shadow-sm">
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-[#3F01AD]">
              Step A • Paid Once by School
            </span>
            <h3 className="mt-4 text-xl font-bold text-slate-900">
              One-Time School Onboarding &amp; Deployment
            </h3>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900">
                ₦{ONE_TIME_SETUP_FEE.toLocaleString()}
              </span>
              <span className="text-xs font-medium text-slate-500">one-time payment</span>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
                Dedicated school subdomain (schoolname.mightyed.ng)
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
                Unlimited staff, teacher &amp; admin accounts
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
                Custom school logo, report card header &amp; grading setup
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
                Full Admin, Teacher &amp; Student portal access
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              Step B • Termly Student / Parent Usage
            </span>
            <h3 className="mt-4 text-xl font-bold text-slate-900">
              Result Checking &amp; Course Registration Access
            </h3>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900">
                ₦500 – ₦1,500
              </span>
              <span className="text-xs font-medium text-slate-500">
                per student / term action
              </span>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
                Charged only when students/parents unlock termly report cards
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
                Optional termly subject &amp; course registration clearance fee
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
                Instant Paystack / bank transfer verification &amp; digital receipt
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 size={17} className="shrink-0 text-emerald-600" />
                Real-time collection ledger inside School Bursar Dashboard
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Split-Screen Multi-Step School Enrollment Wizard */}
      <section
        id="enroll-school"
        ref={enrollSectionRef}
        className="border-t border-slate-200 bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl lg:grid lg:grid-cols-12">
            {/* Left Split Panel */}
            <div className="flex flex-col justify-between bg-[#EEF2F6] p-6 sm:p-10 lg:col-span-5">
              <div>
                <div className="rounded-2xl bg-[#134E6F] p-6 text-white shadow-md">
                  <p className="text-sm font-medium leading-relaxed sm:text-base">
                    &ldquo;Compiling end-of-term broadsheets and distributing results
                    used to take our teachers two full weeks. With MightyEd, every
                    class result and student registration runs smoothly online.&rdquo;
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                    <div>
                      <p className="text-xs font-bold">Mallam S. Abdulkadir</p>
                      <p className="text-[11px] text-sky-200">
                        Principal, Al-Mustapha Model School
                      </p>
                    </div>
                    <div className="grid size-9 place-items-center rounded-lg bg-white/15 text-xs font-bold">
                      AM
                    </div>
                  </div>
                </div>

                {/* Live Identity & Appearance Preview Card */}
                <div className="mt-5">
                  <div
                    className={`rounded-2xl border p-5 transition-colors ${
                      themePref === "Dark"
                        ? "border-slate-700 bg-[#18191C] text-white"
                        : "border-slate-200 bg-white text-slate-900"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider opacity-70">
                        Live School Identity Preview
                      </span>
                      <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-500">
                        {themePref} Theme
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3.5">
                      {logoPreview ? (
                        <img
                          src={logoPreview}
                          alt="School crest preview"
                          className="size-14 rounded-xl border border-slate-300 object-cover"
                        />
                      ) : (
                        <div
                          className={`grid size-14 place-items-center rounded-xl border text-lg font-extrabold ${activePreset.bg}`}
                        >
                          {schoolInitials}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold">
                          {schoolName.trim() || "Your School Name"}
                        </p>
                        <p className="truncate font-mono text-xs opacity-70">
                          {subdomain || "yourschool"}.mightyed.ng
                        </p>
                        <p className="mt-0.5 text-[11px] opacity-75">
                          {scope} • {stateName}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-slate-300/70 bg-white/80 p-4 text-xs text-slate-600">
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <Lock size={14} className="text-[#3F01AD]" />
                  Instant Tenant Provisioning
                </div>
                <p className="mt-1 leading-relaxed">
                  Once your one-time setup payment is confirmed, your school admin
                  credentials and subdomain go live immediately.
                </p>
              </div>
            </div>

            {/* Right Split Panel (Multi-Step Form) */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Step {step} of 4
                  </span>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4].map((num) => (
                      <span
                        key={num}
                        className={`h-1.5 w-8 rounded-full transition-colors ${
                          num <= step ? "bg-[#3F01AD]" : "bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* STEP 1: School Details */}
                {step === 1 && (
                  <div className="mt-6">
                    <h2 className="text-2xl font-bold text-slate-900">
                      Register your school workspace
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-500">
                      Enter your school&apos;s official name, location, and academic
                      levels.
                    </p>

                    <div className="mt-6 space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Official School Name *
                        </label>
                        <div className="relative mt-1.5">
                          <Building2
                            size={16}
                            className="pointer-events-none absolute left-3.5 top-3.5 text-slate-400"
                          />
                          <input
                            type="text"
                            value={schoolName}
                            onChange={(e) => handleSchoolNameChange(e.target.value)}
                            placeholder="e.g. MightyEd International School"
                            className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3.5 text-sm outline-none focus:border-[#3F01AD]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          School Portal Subdomain *
                        </label>
                        <div className="mt-1.5 flex overflow-hidden rounded-xl border border-slate-300 focus-within:border-[#3F01AD]">
                          <input
                            type="text"
                            value={subdomain}
                            onChange={(e) => {
                              setSubdomainEdited(true);
                              setSubdomain(slugifySubdomain(e.target.value));
                            }}
                            placeholder="mightyed"
                            className="min-w-0 flex-1 px-3.5 py-2.5 font-mono text-sm outline-none"
                          />
                          <span className="flex items-center bg-slate-100 px-3.5 font-mono text-xs font-medium text-slate-600">
                            .mightyed.ng
                          </span>
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700">
                            State *
                          </label>
                          <select
                            value={stateName}
                            onChange={(e) => setStateName(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#3F01AD]"
                          >
                            {NIGERIA_STATES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700">
                            Local Government Area (LGA) *
                          </label>
                          <input
                            type="text"
                            value={lga}
                            onChange={(e) => setLga(e.target.value)}
                            placeholder="e.g. Ilorin West"
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#3F01AD]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          School Levels / Wings *
                        </label>
                        <div className="mt-1.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {SCHOOL_SCOPES.map((item) => (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setScope(item)}
                              className={`rounded-xl border px-4 py-2.5 text-left text-xs font-semibold transition-colors sm:text-sm ${
                                scope === item
                                  ? "border-[#3F01AD] bg-indigo-50 text-[#3F01AD]"
                                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              {item}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: School Crest & Appearance */}
                {step === 2 && (
                  <div className="mt-6">
                    <h2 className="text-2xl font-bold text-slate-900">
                      Customize your school identity
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-500">
                      Upload your school crest for report cards and portals, or pick a
                      starter badge and default theme.
                    </p>

                    <div className="mt-6 space-y-6">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Do you have a school logo / crest? (optional)
                        </label>
                        <div className="mt-2.5 flex items-center gap-4">
                          {logoPreview ? (
                            <img
                              src={logoPreview}
                              alt="Uploaded school logo"
                              className="size-16 rounded-2xl border border-slate-300 object-cover"
                            />
                          ) : (
                            <div
                              className={`grid size-16 place-items-center rounded-2xl border text-xl font-extrabold ${activePreset.bg}`}
                            >
                              {schoolInitials}
                            </div>
                          )}

                          <div>
                            <input
                              ref={fileInputRef}
                              type="file"
                              accept="image/png,image/jpeg,image/webp"
                              onChange={handleLogoUpload}
                              className="hidden"
                            />
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                            >
                              <Upload size={14} /> Choose a file
                            </button>
                            <p className="mt-1 text-[11px] text-slate-400">
                              Max 2 MB • JPG, PNG, WEBP • Recommended square
                            </p>
                          </div>
                        </div>

                        <div className="mt-4">
                          <p className="text-xs text-slate-500">
                            Don&apos;t have a logo yet? Select a starter school crest:
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2.5">
                            {CREST_PRESETS.map((preset) => {
                              const active = !logoPreview && selectedPreset === preset.id;
                              return (
                                <button
                                  key={preset.id}
                                  type="button"
                                  onClick={() => {
                                    setLogoPreview(null);
                                    setSelectedPreset(preset.id);
                                  }}
                                  className={`relative grid size-11 place-items-center rounded-xl border text-xs font-bold ${preset.bg} ${
                                    active ? "ring-2 ring-[#3F01AD] ring-offset-1" : ""
                                  }`}
                                >
                                  {schoolInitials}
                                  {active && (
                                    <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-[#3F01AD] text-white">
                                      <Check size={10} />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700">
                          Default Portal Appearance
                        </label>
                        <div className="mt-2.5 grid grid-cols-3 gap-3">
                          {(
                            [
                              { id: "Light", icon: Sun },
                              { id: "Dark", icon: Moon },
                              { id: "System", icon: Monitor },
                            ] as const
                          ).map(({ id, icon: Icon }) => (
                            <button
                              key={id}
                              type="button"
                              onClick={() => setThemePref(id)}
                              className={`flex flex-col items-center gap-2 rounded-xl border p-3.5 text-xs font-semibold transition-colors ${
                                themePref === id
                                  ? "border-[#3F01AD] bg-indigo-50 text-[#3F01AD]"
                                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                              }`}
                            >
                              <Icon size={18} />
                              {id}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: Principal / Admin & Student Fee Configuration */}
                {step === 3 && (
                  <div className="mt-6">
                    <h2 className="text-2xl font-bold text-slate-900">
                      Principal account &amp; student access fees
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-500">
                      Set up the primary school administrator and configure your termly
                      student/parent portal fees.
                    </p>

                    <div className="mt-5 space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700">
                            Principal / Admin Full Name *
                          </label>
                          <input
                            type="text"
                            value={adminName}
                            onChange={(e) => setAdminName(e.target.value)}
                            placeholder="e.g. Mrs. B. Ogunleye"
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#3F01AD]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700">
                            Official Email Address *
                          </label>
                          <input
                            type="email"
                            value={adminEmail}
                            onChange={(e) => setAdminEmail(e.target.value)}
                            placeholder="admin@yourschool.edu.ng"
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#3F01AD]"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700">
                            Admin Phone / WhatsApp *
                          </label>
                          <input
                            type="tel"
                            value={adminPhone}
                            onChange={(e) => setAdminPhone(e.target.value)}
                            placeholder="+234 803 000 0000"
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#3F01AD]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700">
                            Estimated Student Population
                          </label>
                          <input
                            type="number"
                            min={10}
                            value={estimatedStudents}
                            onChange={(e) => setEstimatedStudents(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#3F01AD]"
                          />
                        </div>
                      </div>

                      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                          Student / Parent Portal Access Charges (Per Term)
                        </p>
                        <div className="mt-3 space-y-3">
                          <label className="flex items-center justify-between gap-3 rounded-xl bg-white p-3">
                            <div className="flex items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={chargeResultAccess}
                                onChange={(e) => setChargeResultAccess(e.target.checked)}
                                className="size-4 accent-[#3F01AD]"
                              />
                              <div>
                                <p className="text-xs font-semibold text-slate-900">
                                  Term Result Viewing Fee
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  Paid by students/parents to unlock report cards
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-xs font-semibold text-slate-500">₦</span>
                              <input
                                type="number"
                                disabled={!chargeResultAccess}
                                value={resultFeeNaira}
                                onChange={(e) => setResultFeeNaira(e.target.value)}
                                className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-right text-xs font-semibold disabled:opacity-50"
                              />
                            </div>
                          </label>

                          <label className="flex items-center justify-between gap-3 rounded-xl bg-white p-3">
                            <div className="flex items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={chargeCourseReg}
                                onChange={(e) => setChargeCourseReg(e.target.checked)}
                                className="size-4 accent-[#3F01AD]"
                              />
                              <div>
                                <p className="text-xs font-semibold text-slate-900">
                                  Term Course / Subject Registration Fee
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  Paid when registering subjects for a new term
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-xs font-semibold text-slate-500">₦</span>
                              <input
                                type="number"
                                disabled={!chargeCourseReg}
                                value={courseRegFeeNaira}
                                onChange={(e) => setCourseRegFeeNaira(e.target.value)}
                                className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-right text-xs font-semibold disabled:opacity-50"
                              />
                            </div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 4: One-Time Payment & Provisioning Summary */}
                {step === 4 && (
                  <div className="mt-6">
                    <h2 className="text-2xl font-bold text-slate-900">
                      Review &amp; complete one-time setup
                    </h2>
                    <p className="mt-1.5 text-sm text-slate-500">
                      Confirm your school workspace details and complete your one-time
                      onboarding payment.
                    </p>

                    <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm">
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <span className="text-slate-500">School Name</span>
                        <span className="font-bold text-slate-900">{schoolName}</span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-200 py-3">
                        <span className="text-slate-500">Portal URL</span>
                        <span className="font-mono text-xs font-semibold text-[#3F01AD]">
                          {subdomain}.mightyed.ng
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-200 py-3">
                        <span className="text-slate-500">Wings &amp; Location</span>
                        <span className="font-medium text-slate-800">
                          {scope} • {lga}, {stateName}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-200 py-3">
                        <span className="text-slate-500">Primary Administrator</span>
                        <span className="font-medium text-slate-800">
                          {adminName} ({adminEmail})
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-b border-slate-200 py-3">
                        <span className="text-slate-500">Student / Parent Term Fees</span>
                        <span className="text-xs font-semibold text-slate-700">
                          {chargeResultAccess
                            ? `Result: ₦${Number(resultFeeNaira).toLocaleString()}`
                            : "Result: Free"}{" "}
                          •{" "}
                          {chargeCourseReg
                            ? `Course Reg: ₦${Number(courseRegFeeNaira).toLocaleString()}`
                            : "Course Reg: Free"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-3.5 text-base">
                        <span className="font-bold text-slate-900">
                          One-Time Onboarding Payment
                        </span>
                        <span className="text-xl font-extrabold text-[#3F01AD]">
                          ₦{ONE_TIME_SETUP_FEE.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Footer Buttons */}
              <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4) : s))}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <ChevronLeft size={16} /> Back
                  </button>
                ) : (
                  <span className="text-xs text-slate-400">
                    Takes less than 2 minutes
                  </span>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    disabled={
                      (step === 1 && !canProceedStep1) ||
                      (step === 3 && !canProceedStep3)
                    }
                    onClick={() => setStep((s) => (s < 4 ? ((s + 1) as 1 | 2 | 3 | 4) : s))}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#3F01AD] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#32018A] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Continue <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleCompleteOnboarding}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50"
                  >
                    <CreditCard size={16} />
                    {submitting
                      ? "Provisioning School..."
                      : `Pay ₦${ONE_TIME_SETUP_FEE.toLocaleString()} & Launch Portal`}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <img src={logo} alt="MightyEd" className="size-6" />
            <span className="font-semibold text-slate-700">MightyEd</span>
            <span>• Multi-Tenant School Operating System</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/dev-portals" className="hover:text-[#3F01AD]">
              Developer Portals Switcher
            </Link>
            <Link to="/super-admin" className="hover:text-[#3F01AD]">
              Super Admin Console
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}