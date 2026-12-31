import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, HardDrive, RefreshCw, Users } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { lmsApi } from "../../lib/lms.ts";

type TenantRow = Record<string, unknown>;

const PLANS = [
  {
    tier: "Starter",
    key: "starter",
    termPriceNaira: 150000,
    maxStudents: 300,
    storageGb: 25,
    description: "Core school portal, attendance, and report cards.",
    includedFeatures: ["Student & Staff Directory", "Attendance Tracking", "Report Cards"],
  },
  {
    tier: "Standard",
    key: "standard",
    termPriceNaira: 300000,
    maxStudents: 1000,
    storageGb: 100,
    description: "Adds bursary, invoicing, timetables, and CBT assessments.",
    includedFeatures: ["Everything in Starter", "Fee & Invoice Management", "CBT Self-Tests"],
  },
  {
    tier: "Enterprise",
    key: "enterprise",
    termPriceNaira: 550000,
    maxStudents: 5000,
    storageGb: 500,
    description: "Custom domain, priority support, and unlimited campuses.",
    includedFeatures: ["Everything in Standard", "Custom Domain Routing", "Priority Support"],
  },
];

export default function SuperAdminPlans() {
  const [tenants, setTenants] = useState<TenantRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await lmsApi.getTenants().catch(() => ({ tenants: [] }));
      setTenants(res.tenants ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Super Admin Control", to: "/super-admin" },
          { label: "Subscription Tiers & Quotas" },
        ]}
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            SaaS Subscription Tiers &amp; Resource Quotas
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Plan counts are computed live from <code>GET /api/tenants</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {PLANS.map((plan) => {
          const tenantCount = tenants.filter(
            (t) => String(t.plan ?? "standard").toLowerCase() === plan.key
          ).length;
          return (
            <div
              key={plan.key}
              className="flex flex-col justify-between rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#F0E5FC] px-2.5 py-1 text-xs font-bold text-[#3F01AD]">
                    {plan.tier} Tier
                  </span>
                  <span className="text-xs font-semibold text-[#757575]">
                    {loading ? "…" : `${tenantCount} ${tenantCount === 1 ? "school" : "schools"}`}
                  </span>
                </div>

                <p className="mt-4 text-2xl font-bold text-[#2D2D2D]">
                  ₦{plan.termPriceNaira.toLocaleString()}
                  <span className="text-xs font-normal text-[#757575]"> / academic term</span>
                </p>
                <p className="mt-1.5 text-xs text-[#615E83]">{plan.description}</p>

                <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-lg bg-[#F8F9FC] p-3 text-xs">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-[#3F01AD]" />
                    <span>{plan.maxStudents.toLocaleString()} seats</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <HardDrive className="h-4 w-4 text-[#BD4FFC]" />
                    <span>{plan.storageGb} GB R2</span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-xs text-[#2D2D2D]">
                  {plan.includedFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E7D32]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}