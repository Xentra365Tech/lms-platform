import { useState } from "react";
import { KeyRound, Download, ShieldCheck, Search } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { useSuperAdmin } from "../../context/SuperAdminContext.tsx";

export default function SuperAdminAudit() {
  const toast = useToast();
  const { tenants, audits } = useSuperAdmin();
  const [adminSearch, setAdminSearch] = useState("");

  const matchingAdmins = tenants.filter((t) => {
    const q = adminSearch.trim().toLowerCase();
    return (
      !q ||
      t.adminName.toLowerCase().includes(q) ||
      t.adminEmail.toLowerCase().includes(q) ||
      t.name.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Super Admin Control", to: "/super-admin" },
          { label: "Audit Logs & Cross-Tenant Users" },
        ]}
      />

      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-[#2D2D2D]">
          Audit Logs, Root School Admins &amp; NDPR Governance
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#757575]">
          Reset Primary School Admin credentials across tenants, export NDPR-compliant tenant
          academic archives, and inspect immutable platform activity logs.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left 5 Cols: Cross-Tenant School Admin Lookup */}
        <div className="space-y-3 rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#3F01AD]" />
            <h2 className="text-base font-bold text-[#2D2D2D]">
              Cross-Tenant School Admins
            </h2>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#757575]">
            <Search className="h-3.5 w-3.5 shrink-0" />
            <input
              type="text"
              value={adminSearch}
              onChange={(e) => setAdminSearch(e.target.value)}
              placeholder="Search principal name, email, or school..."
              className="w-full bg-transparent text-[#2D2D2D] outline-none"
            />
          </div>

          <div className="space-y-2.5">
            {matchingAdmins.map((t) => (
              <div
                key={t.id}
                className="rounded-lg border border-[#E5E5EF] bg-[#FAFBFD] p-3 text-xs"
              >
                <p className="font-bold text-[#2D2D2D]">{t.adminName}</p>
                <p className="text-[11px] text-[#615E83]">{t.adminEmail}</p>
                <p className="mt-0.5 text-[11px] text-[#757575]">{t.name}</p>

                <div className="mt-2.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      toast(`Sent password & 2FA reset link to ${t.adminEmail}`)
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-[#E5E5EF] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#3F01AD] hover:border-[#BD4FFC]"
                  >
                    <KeyRound className="h-3 w-3" />
                    Reset Credentials
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      toast(`Queued NDPR JSON/CSV archive export for ${t.name}`)
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-[#E5E5EF] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#615E83] hover:text-[#2D2D2D]"
                  >
                    <Download className="h-3 w-3" />
                    NDPR Export
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 7 Cols: Immutable Platform Audit Log */}
        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-7">
          <h2 className="text-base font-bold text-[#2D2D2D]">
            Immutable Platform Audit Trail ({audits.length})
          </h2>
          <p className="mt-0.5 text-xs text-[#757575]">
            Every provisioning, billing verification, suspension, and feature toggle event
          </p>

          <div className="mt-4 divide-y divide-[#E5E5EF]">
            {audits.map((ev) => (
              <div
                key={ev.id}
                className="flex flex-wrap items-start justify-between gap-2 py-3.5 text-xs"
              >
                <div>
                  <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[10px] font-bold text-[#3F01AD]">
                    {ev.category}
                  </span>
                  <p className="mt-1 font-bold text-[#2D2D2D]">{ev.action}</p>
                  <p className="text-[11px] text-[#615E83]">{ev.target}</p>
                </div>
                <div className="text-right text-[11px] text-[#757575]">
                  <p className="font-semibold text-[#2D2D2D]">{ev.actor}</p>
                  <p>{ev.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}