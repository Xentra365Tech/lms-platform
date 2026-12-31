import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type TenantRow = Record<string, unknown>;

const FEATURE_COLUMNS = [
  { key: "videoLessons", label: "Video Lessons" },
  { key: "cbtSelfTests", label: "CBT Self-Tests" },
  { key: "customDomain", label: "Custom Domain" },
  { key: "bursaryModule", label: "School Bursary" },
] as const;

export default function SuperAdminFeatures() {
  const toast = useToast();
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
          { label: "Feature Flags" },
        ]}
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            Per-Tenant Feature Flag Matrix
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Live tenants from <code>GET /api/tenants</code>. Connect{" "}
            <code>PATCH /api/tenants/:id/features</code> to persist toggles in Postgres.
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

      <div className="overflow-hidden rounded-lg border border-[#E5E5EF] bg-white shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E5E5EF] bg-[#F8F9FC] text-[11px] font-bold uppercase tracking-wide text-[#757575]">
              <tr>
                <th className="px-4 py-3">School Tenant</th>
                <th className="px-4 py-3">Plan</th>
                {FEATURE_COLUMNS.map((col) => (
                  <th key={col.key} className="px-4 py-3 text-center">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5EF]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#757575]">
                    Loading tenants…
                  </td>
                </tr>
              ) : !tenants.length ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#757575]">
                    No tenants onboarded yet.
                  </td>
                </tr>
              ) : (
                tenants.map((t) => {
                  const features = (t.features as Record<string, boolean> | undefined) ?? {};
                  return (
                    <tr key={String(t.id)} className="hover:bg-[#FAFBFD]">
                      <td className="px-4 py-3.5">
                        <p className="font-bold text-[#2D2D2D]">{String(t.name ?? "")}</p>
                        <p className="text-[11px] text-[#757575]">
                          {String(t.slug ?? "")}.mightyed.ng
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[11px] font-semibold capitalize text-[#3F01AD]">
                          {String(t.plan ?? "standard")}
                        </span>
                      </td>
                      {FEATURE_COLUMNS.map((col) => {
                        const enabled = Boolean(features[col.key]);
                        return (
                          <td key={col.key} className="px-4 py-3.5 text-center">
                            <button
                              type="button"
                              onClick={() =>
                                toast(
                                  `Connect PATCH /api/tenants/${String(t.id)}/features (${col.key})`
                                )
                              }
                              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                                enabled
                                  ? "bg-[#ECFDF3] text-[#2E7D32]"
                                  : "bg-[#F8F9FC] text-[#757575] hover:text-[#2D2D2D]"
                              }`}
                            >
                              {enabled ? "Enabled" : "Disabled"}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}