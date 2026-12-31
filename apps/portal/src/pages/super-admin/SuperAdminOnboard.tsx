import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, CheckCircle2, ShieldCheck } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

const PLAN_OPTIONS = [
  {
    tier: "Starter",
    value: "starter",
    termPriceNaira: 150000,
    maxStudents: 300,
    storageGb: 25,
    description: "Core school portal, attendance, and report cards.",
  },
  {
    tier: "Standard",
    value: "standard",
    termPriceNaira: 300000,
    maxStudents: 1000,
    storageGb: 100,
    description: "Adds bursary, invoicing, timetables, and CBT assessments.",
  },
  {
    tier: "Enterprise",
    value: "enterprise",
    termPriceNaira: 550000,
    maxStudents: 5000,
    storageGb: 500,
    description: "Custom domain, priority support, and unlimited campuses.",
  },
] as const;

const SCOPE_OPTIONS = [
  "Nursery – SS 3",
  "Primary – SS 3",
  "Nursery – Primary 6",
  "Primary 1 – Primary 6",
  "JSS 1 – SS 3",
  "JSS 1 – JSS 3",
  "SS 1 – SS 3",
] as const;

export default function SuperAdminOnboard() {
  const toast = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [stateName, setStateName] = useState("Kwara");
  const [lga, setLga] = useState("Ilorin South");
  const [scope, setScope] = useState<string>("JSS 1 – SS 3");
  const [plan, setPlan] = useState("standard");
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !slug.trim() || !adminName.trim() || !adminEmail.trim() || !adminPassword) {
      toast("Complete all required school and School Admin fields.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await lmsApi.onboardSchool({
        name: name.trim(),
        slug: slug.trim().toLowerCase(),
        state: stateName.trim() || "Kwara",
        lga: lga.trim() || "Ilorin South",
        scope,
        plan,
        admin_full_name: adminName.trim(),
        admin_email: adminEmail.trim().toLowerCase(),
        admin_password: adminPassword,
      } as Parameters<typeof lmsApi.onboardSchool>[0]);
      const createdName = String(res.tenant?.name ?? name);
      toast(`Provisioned ${createdName}`);
      navigate("/super-admin/schools");
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to onboard school");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Super Admin Control", to: "/super-admin" },
          { label: "Onboard New School" },
        ]}
      />

      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-[#2D2D2D]">Provision New School Tenant</h1>
        <p className="mt-1 text-xs leading-relaxed text-[#757575]">
          Create an isolated school tenant with a unique slug and root <code>SCHOOL_ADMIN</code>{" "}
          login via <code>POST /api/super-admin/schools/onboard</code>.
        </p>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-7">
          <div className="flex items-center gap-2 border-b border-[#E5E5EF] pb-3">
            <Building2 className="h-4 w-4 text-[#3F01AD]" />
            <h2 className="text-base font-bold text-[#2D2D2D]">1. School Identity &amp; Slug</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#2D2D2D]">
                Official School Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  const val = e.target.value;
                  setName(val);
                  if (!slug) {
                    setSlug(
                      val
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "")
                        .slice(0, 28)
                    );
                  }
                }}
                placeholder="e.g., Police Day Secondary School, Kulende"
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#2D2D2D]">
                Unique Tenant Slug *
              </label>
              <div className="mt-1.5 flex items-center rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs">
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="school-slug"
                  className="w-full bg-transparent text-[#2D2D2D] outline-none"
                />
                <span className="shrink-0 font-semibold text-[#615E83]">.mightyed.ng</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2D2D2D]">State *</label>
              <input
                type="text"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2D2D2D]">LGA *</label>
              <input
                type="text"
                value={lga}
                onChange={(e) => setLga(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#2D2D2D]">School Scope *</label>
              <select
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
              >
                {SCOPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 border-b border-[#E5E5EF] pt-3 pb-3">
            <ShieldCheck className="h-4 w-4 text-[#BD4FFC]" />
            <h2 className="text-base font-bold text-[#2D2D2D]">
              2. Root School Admin Credentials
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#2D2D2D]">
                Admin Full Name *
              </label>
              <input
                type="text"
                value={adminName}
                onChange={(e) => setAdminName(e.target.value)}
                placeholder="e.g., SP Yahaya Aminu"
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2D2D2D]">
                Admin Email *
              </label>
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="admin@school.edu.ng"
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#2D2D2D]">
                Temporary Password *
              </label>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <h2 className="text-base font-bold text-[#2D2D2D]">3. Select Plan Tier</h2>
            <p className="mt-1 text-xs text-[#757575]">
              Assigned to the tenant record on creation.
            </p>

            <div className="mt-4 space-y-3">
              {PLAN_OPTIONS.map((opt) => {
                const selected = plan === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setPlan(opt.value)}
                    className={`w-full rounded-lg border p-3.5 text-left transition ${
                      selected
                        ? "border-[#BD4FFC] bg-[#F5EEFF]"
                        : "border-[#E5E5EF] bg-white hover:bg-[#F8F9FC]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#2D2D2D]">{opt.tier}</span>
                      <span className="text-xs font-bold text-[#3F01AD]">
                        ₦{opt.termPriceNaira.toLocaleString()} / term
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#757575]">{opt.description}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-[#615E83]">
                      <span>Max {opt.maxStudents.toLocaleString()} students</span>
                      <span>•</span>
                      <span>{opt.storageGb} GB storage</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#BD4FFC] py-2.5 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-60"
            >
              <CheckCircle2 className="h-4 w-4" />
              {submitting ? "Provisioning…" : "Provision Isolated School Tenant"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}