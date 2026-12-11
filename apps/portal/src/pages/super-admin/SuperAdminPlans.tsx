import { CheckCircle2, HardDrive, Users } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useSuperAdmin, SUBSCRIPTION_PLANS } from "../../context/SuperAdminContext.tsx";

export default function SuperAdminPlans() {
  const { tenants } = useSuperAdmin();

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Super Admin Control", to: "/super-admin" },
          { label: "Subscription Tiers & Quotas" },
        ]}
      />

      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-[#2D2D2D]">
          SaaS Subscription Tiers &amp; Resource Quotas
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#757575]">
          Termly licensing tiers governing student seat caps, Cloudflare R2 media storage quotas,
          and enabled platform capabilities across school tenants.
        </p>
      </div>

      {/* Plan Cards */}
      <div className="grid gap-5 lg:grid-cols-3">
        {SUBSCRIPTION_PLANS.map((plan) => {
          const tenantCount = tenants.filter((t) => t.tier === plan.tier).length;
          return (
            <div
              key={plan.tier}
              className="flex flex-col justify-between rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#F0E5FC] px-2.5 py-1 text-xs font-bold text-[#3F01AD]">
                    {plan.tier} Tier
                  </span>
                  <span className="text-xs font-semibold text-[#757575]">
                    {tenantCount} {tenantCount === 1 ? "school" : "schools"}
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

      {/* Per-School Quota Consumption Table */}
      <div className="overflow-hidden rounded-lg border border-[#E5E5EF] bg-white shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="border-b border-[#E5E5EF] p-5">
          <h2 className="text-base font-bold text-[#2D2D2D]">
            Live Tenant Seat &amp; Storage Utilization
          </h2>
        </div>

        <div className="divide-y divide-[#E5E5EF]">
          {tenants.map((t) => {
            const seatPct = Math.min(100, Math.round((t.studentsCount / t.seatLimit) * 100));
            const storagePct = Math.min(
              100,
              Math.round((t.storageUsedGb / t.storageLimitGb) * 100)
            );

            return (
              <div
                key={t.id}
                className="grid items-center gap-4 p-4 text-xs sm:grid-cols-12"
              >
                <div className="sm:col-span-4">
                  <p className="font-bold text-[#2D2D2D]">{t.name}</p>
                  <p className="text-[11px] text-[#757575]">
                    {t.tier} Plan • {t.subdomain}
                  </p>
                </div>

                <div className="sm:col-span-4">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#615E83]">Student Seats</span>
                    <span className="font-semibold">
                      {t.studentsCount} / {t.seatLimit} ({seatPct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E5EF]">
                    <div
                      className="h-full rounded-full bg-[#3F01AD]"
                      style={{ width: `${seatPct}%` }}
                    />
                  </div>
                </div>

                <div className="sm:col-span-4">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#615E83]">R2 Media Storage</span>
                    <span className="font-semibold">
                      {t.storageUsedGb} / {t.storageLimitGb} GB ({storagePct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E5EF]">
                    <div
                      className="h-full rounded-full bg-[#BD4FFC]"
                      style={{ width: `${storagePct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}