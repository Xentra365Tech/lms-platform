import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import {
  useSuperAdmin,
  type SchoolTenant,
} from "../../context/SuperAdminContext.tsx";

const FEATURE_COLUMNS: Array<{
  key: keyof SchoolTenant["features"];
  label: string;
}> = [
  { key: "videoLessons", label: "Video Lessons" },
  { key: "cbtSelfTests", label: "CBT Self-Tests" },
  { key: "customDomain", label: "Custom Domain" },
  { key: "bursaryModule", label: "School Bursary" },
];

export default function SuperAdminFeatures() {
  const toast = useToast();
  const { tenants, toggleTenantFeature } = useSuperAdmin();

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Super Admin Control", to: "/super-admin" },
          { label: "Feature Flags" },
        ]}
      />

      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-[#2D2D2D]">
          Per-Tenant Feature Flag Matrix
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#757575]">
          Enable or restrict platform capabilities per school tenant—every toggle is recorded
          in the immutable platform audit log.
        </p>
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
              {tenants.map((t) => (
                <tr key={t.id} className="hover:bg-[#FAFBFD]">
                  <td className="px-4 py-3.5">
                    <p className="font-bold text-[#2D2D2D]">{t.name}</p>
                    <p className="text-[11px] text-[#757575]">{t.subdomain}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[11px] font-semibold text-[#3F01AD]">
                      {t.tier}
                    </span>
                  </td>
                  {FEATURE_COLUMNS.map((col) => {
                    const enabled = t.features[col.key];
                    return (
                      <td key={col.key} className="px-4 py-3.5 text-center">
                        <button
                          type="button"
                          onClick={() => {
                            toggleTenantFeature(t.id, col.key);
                            toast(
                              `${enabled ? "Disabled" : "Enabled"} ${col.label} for ${t.name}`
                            );
                          }}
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
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}