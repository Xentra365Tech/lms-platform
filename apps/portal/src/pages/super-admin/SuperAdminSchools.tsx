import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  Ban,
  Play,
} from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import {
  useSuperAdmin,
  type TenantStatus,
} from "../../context/SuperAdminContext.tsx";

const STATUS_FILTERS: Array<"All" | TenantStatus> = [
  "All",
  "Active",
  "Trial",
  "Suspended",
];

export default function SuperAdminSchools() {
  const toast = useToast();
  const navigate = useNavigate();
  const { tenants, toggleTenantSuspension, logImpersonation } = useSuperAdmin();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | TenantStatus>("All");

  const filtered = tenants.filter((t) => {
    const matchesStatus = statusFilter === "All" || t.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.subdomain.toLowerCase().includes(q) ||
      t.state.toLowerCase().includes(q) ||
      t.adminEmail.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Super Admin Control", to: "/super-admin" },
          { label: "Schools Directory" },
        ]}
      />

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            Onboarded Schools Directory
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Inspect all school tenants, seat and storage utilization, subscription states, and
            launch audited support impersonation into any school&apos;s Admin Portal.
          </p>
        </div>

        <Link
          to="/super-admin/onboard"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
        >
          <Plus className="h-4 w-4" />
          Onboard New School
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="flex min-w-[240px] flex-1 items-center gap-2 rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-sm text-[#757575] sm:max-w-md">
          <Search className="h-4 w-4 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search school name, subdomain, state, or principal..."
            className="w-full bg-transparent text-xs text-[#2D2D2D] outline-none placeholder:text-[#757575]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-[#F0E5FC] text-[#3F01AD]"
                    : "bg-[#F8F9FC] text-[#615E83] hover:text-[#2D2D2D]"
                }`}
              >
                {st}
              </button>
            );
          })}
        </div>
      </div>

      {/* Directory Table */}
      <div className="overflow-hidden rounded-lg border border-[#E5E5EF] bg-white shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E5E5EF] bg-[#F8F9FC] text-[11px] font-bold uppercase tracking-wide text-[#757575]">
              <tr>
                <th className="px-4 py-3">School &amp; Subdomain</th>
                <th className="px-4 py-3">Primary Admin</th>
                <th className="px-4 py-3">Plan &amp; Scope</th>
                <th className="px-4 py-3">Seats &amp; Storage</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Tenant Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5EF]">
              {filtered.map((tenant) => {
                const badge =
                  tenant.status === "Active"
                    ? { cls: "bg-[#ECFDF3] text-[#2E7D32]", icon: CheckCircle2 }
                    : tenant.status === "Trial"
                      ? { cls: "bg-[#F0E5FC] text-[#3F01AD]", icon: Clock }
                      : { cls: "bg-[#FEF3F2] text-[#B42318]", icon: AlertCircle };
                const StatusIcon = badge.icon;

                return (
                  <tr key={tenant.id} className="hover:bg-[#FAFBFD]">
                    <td className="px-4 py-3.5">
                      <p className="font-bold text-[#2D2D2D]">{tenant.name}</p>
                      <p className="text-[11px] text-[#757575]">
                        {tenant.subdomain} • {tenant.lga}, {tenant.state}
                      </p>
                    </td>

                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#2D2D2D]">{tenant.adminName}</p>
                      <p className="text-[11px] text-[#757575]">{tenant.adminEmail}</p>
                    </td>

                    <td className="px-4 py-3.5">
                      <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[11px] font-bold text-[#3F01AD]">
                        {tenant.tier}
                      </span>
                      <p className="mt-1 text-[11px] text-[#757575]">{tenant.scope}</p>
                    </td>

                    <td className="px-4 py-3.5">
                      <p className="font-medium text-[#2D2D2D]">
                        {tenant.studentsCount.toLocaleString()} /{" "}
                        {tenant.seatLimit.toLocaleString()} students
                      </p>
                      <p className="text-[11px] text-[#757575]">
                        {tenant.storageUsedGb} GB / {tenant.storageLimitGb} GB R2
                      </p>
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.cls}`}
                      >
                        <StatusIcon className="h-3 w-3" />
                        {tenant.status}
                      </span>
                      <p className="mt-1 text-[10px] text-[#757575]">
                        Renews {tenant.renewalDate}
                      </p>
                    </td>

                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex flex-wrap items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            logImpersonation(tenant);
                            toast(`Audited support session started for ${tenant.name}`);
                            navigate("/admin");
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5EF] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#3F01AD] hover:border-[#BD4FFC]"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Impersonate Admin
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            toggleTenantSuspension(tenant.id);
                            toast(
                              tenant.status === "Suspended"
                                ? `Reactivated ${tenant.name}`
                                : `Suspended ${tenant.name}`
                            );
                          }}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold ${
                            tenant.status === "Suspended"
                              ? "bg-[#ECFDF3] text-[#2E7D32]"
                              : "bg-[#FEF3F2] text-[#B42318]"
                          }`}
                        >
                          {tenant.status === "Suspended" ? (
                            <>
                              <Play className="h-3 w-3" />
                              Reactivate
                            </>
                          ) : (
                            <>
                              <Ban className="h-3 w-3" />
                              Suspend
                            </>
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-xs text-[#757575]">
                    No school tenants match your current search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}