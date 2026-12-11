import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, CheckCircle2, ShieldCheck } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import {
  useSuperAdmin,
  SUBSCRIPTION_PLANS,
  type PlanTier,
  type SchoolScope,
} from "../../context/SuperAdminContext.tsx";

const SCOPES: SchoolScope[] = ["Creche – Primary 5","Creche – SS3","JSS 1 – JSS 3", "SS 1 – SS 3", "JSS 1 – SS 3"];

export default function SuperAdminOnboard() {
  const toast = useToast();
  const navigate = useNavigate();
  const { onboardSchool } = useSuperAdmin();

  const [name, setName] = useState("");
  const [subdomain, setSubdomain] = useState("");
  const [state, setState] = useState("Kwara");
  const [lga, setLga] = useState("Ilorin South");
  const [scope, setScope] = useState<SchoolScope>("JSS 1 – SS 3");
  const [tier, setTier] = useState<PlanTier>("Standard");
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !subdomain.trim() || !adminName.trim() || !adminEmail.trim()) {
      toast("Please complete all required school and primary admin fields.");
      return;
    }

    const created = onboardSchool({
      name,
      subdomain,
      state,
      lga,
      scope,
      tier,
      adminName,
      adminEmail,
    });

    toast(`Provisioned ${created.name} (${created.subdomain})`);
    navigate("/super-admin/schools");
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
        <h1 className="text-2xl font-bold text-[#2D2D2D]">
          Provision New School Tenant
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#757575]">
          Create an isolated school workspace, assign its subdomain, configure seat and storage
          quotas, and issue root School Admin credentials. Subject and class setup stays inside
          the school&apos;s own Admin Portal.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-4 rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-7">
          <div className="flex items-center gap-2 border-b border-[#E5E5EF] pb-3">
            <Building2 className="h-4 w-4 text-[#3F01AD]" />
            <h2 className="text-base font-bold text-[#2D2D2D]">
              1. School Identity &amp; Subdomain
            </h2>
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
                  if (!subdomain) {
                    setSubdomain(
                      val
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "")
                        .slice(0, 22)
                    );
                  }
                }}
                placeholder="e.g., Police Day Secondary School, Kulende"
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#2D2D2D]">
                Tenant Subdomain Slug *
              </label>
              <div className="mt-1.5 flex items-center rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs">
                <input
                  type="text"
                  value={subdomain}
                  onChange={(e) => setSubdomain(e.target.value)}
                  placeholder="school-slug"
                  className="w-full bg-transparent text-[#2D2D2D] outline-none"
                />
                <span className="shrink-0 font-semibold text-[#615E83]">.mightyed.ng</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2D2D2D]">State</label>
              <input
                type="text"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2D2D2D]">
                Local Government Area (LGA)
              </label>
              <input
                type="text"
                value={lga}
                onChange={(e) => setLga(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#2D2D2D]">
                Secondary School Wing Scope
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {SCOPES.map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => setScope(sc)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                      scope === sc
                        ? "bg-[#3F01AD] text-white"
                        : "border border-[#E5E5EF] bg-[#F8F9FC] text-[#2D2D2D]"
                    }`}
                  >
                    {sc}
                  </button>
                ))}
              </div>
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
                Principal / School Admin Name *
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
                School Admin Email *
              </label>
              <input
                type="email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                placeholder="admin@school.edu.ng"
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
              />
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Subscription Plan Selection */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <h2 className="text-base font-bold text-[#2D2D2D]">
              3. Select SaaS Subscription Tier
            </h2>
            <p className="mt-1 text-xs text-[#757575]">
              New schools start with a 14-day onboarding trial before term billing activates.
            </p>

            <div className="mt-4 space-y-3">
              {SUBSCRIPTION_PLANS.map((plan) => {
                const selected = tier === plan.tier;
                return (
                  <button
                    key={plan.tier}
                    type="button"
                    onClick={() => setTier(plan.tier)}
                    className={`w-full rounded-lg border p-3.5 text-left transition ${
                      selected
                        ? "border-[#BD4FFC] bg-[#F5EEFF]"
                        : "border-[#E5E5EF] bg-white hover:bg-[#F8F9FC]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#2D2D2D]">{plan.tier}</span>
                      <span className="text-xs font-bold text-[#3F01AD]">
                        ₦{plan.termPriceNaira.toLocaleString()} / term
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#757575]">{plan.description}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-[#615E83]">
                      <span>Max {plan.maxStudents.toLocaleString()} students</span>
                      <span>•</span>
                      <span>{plan.storageGb} GB R2 storage</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#BD4FFC] py-2.5 text-xs font-semibold text-white hover:opacity-95"
            >
              <CheckCircle2 className="h-4 w-4" />
              Provision Isolated School Tenant
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}