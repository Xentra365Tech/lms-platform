import { useCallback, useEffect, useMemo, useState } from "react";
import { KeyRound, Download, ShieldCheck, Search, RefreshCw } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type TenantRow = Record<string, unknown>;
type AuditRow = Record<string, unknown>;

export default function SuperAdminAudit() {
  const toast = useToast();
  const [tenants, setTenants] = useState<TenantRow[]>([]);
  const [audits, setAudits] = useState<AuditRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adminSearch, setAdminSearch] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [tRes, aRes] = await Promise.all([
        lmsApi.getTenants().catch(() => ({ tenants: [] })),
        lmsApi.getAuditLogs(100).catch(() => ({ logs: [] })),
      ]);
      setTenants(tRes.tenants ?? []);
      setAudits(aRes.logs ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load audit data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const matchingAdmins = useMemo(() => {
    const q = adminSearch.trim().toLowerCase();
    return tenants.filter((t) => {
      if (!q) return true;
      return `${t.admin_name ?? ""} ${t.admin_email ?? ""} ${t.name ?? ""} ${t.slug ?? ""}`
        .toLowerCase()
        .includes(q);
    });
  }, [tenants, adminSearch]);

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Super Admin Control", to: "/super-admin" },
          { label: "Audit Logs & Cross-Tenant Users" },
        ]}
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            Audit Logs, Root School Admins &amp; NDPR Governance
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Inspect live tenant admin accounts and immutable platform audit events from the backend.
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

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
          {error}
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="space-y-3 rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#3F01AD]" />
            <h2 className="text-base font-bold text-[#2D2D2D]">Cross-Tenant School Admins</h2>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#757575]">
            <Search className="h-3.5 w-3.5 shrink-0" />
            <input
              type="text"
              value={adminSearch}
              onChange={(e) => setAdminSearch(e.target.value)}
              placeholder="Search school, slug, or admin..."
              className="w-full bg-transparent text-[#2D2D2D] outline-none"
            />
          </div>

          <div className="space-y-2.5">
            {loading ? (
              <p className="text-xs text-[#757575]">Loading tenants…</p>
            ) : !matchingAdmins.length ? (
              <p className="text-xs text-[#757575]">No matching school tenants found.</p>
            ) : (
              matchingAdmins.map((t) => {
                const email = String(t.admin_email ?? "—");
                const name = String(t.name ?? "Unnamed School");
                return (
                  <div
                    key={String(t.id)}
                    className="rounded-lg border border-[#E5E5EF] bg-[#FAFBFD] p-3 text-xs"
                  >
                    <p className="font-bold text-[#2D2D2D]">{String(t.admin_name ?? name)}</p>
                    <p className="text-[11px] text-[#615E83]">{email}</p>
                    <p className="mt-0.5 text-[11px] text-[#757575]">
                      {name} {t.slug ? `(${String(t.slug)})` : ""}
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => toast(`Connect POST /api/super-admin/admins/reset for ${email}`)}
                        className="inline-flex items-center gap-1 rounded-md border border-[#E5E5EF] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#3F01AD] hover:border-[#BD4FFC]"
                      >
                        <KeyRound className="h-3 w-3" />
                        Reset Credentials
                      </button>

                      <button
                        type="button"
                        onClick={() => toast(`Connect GET /api/super-admin/tenants/${String(t.id)}/export`)}
                        className="inline-flex items-center gap-1 rounded-md border border-[#E5E5EF] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#615E83] hover:text-[#2D2D2D]"
                      >
                        <Download className="h-3 w-3" />
                        NDPR Export
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-7">
          <h2 className="text-base font-bold text-[#2D2D2D]">
            Immutable Platform Audit Trail ({audits.length})
          </h2>
          <p className="mt-0.5 text-xs text-[#757575]">
            Live events from <code>GET /api/audit</code>
          </p>

          <div className="mt-4 divide-y divide-[#E5E5EF]">
            {loading ? (
              <p className="py-6 text-xs text-[#757575]">Loading audit logs…</p>
            ) : !audits.length ? (
              <p className="py-6 text-xs text-[#757575]">No audit events recorded yet.</p>
            ) : (
              audits.map((ev, idx) => (
                <div
                  key={String(ev.id ?? idx)}
                  className="flex flex-wrap items-start justify-between gap-2 py-3.5 text-xs"
                >
                  <div>
                    <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[10px] font-bold text-[#3F01AD]">
                      {String(ev.category ?? ev.entity_type ?? "SYSTEM")}
                    </span>
                    <p className="mt-1 font-bold text-[#2D2D2D]">
                      {String(ev.action ?? ev.event ?? "Platform event")}
                    </p>
                    <p className="text-[11px] text-[#615E83]">
                      {String(ev.target ?? ev.entity_id ?? "—")}
                    </p>
                  </div>
                  <div className="text-right text-[11px] text-[#757575]">
                    <p className="font-semibold text-[#2D2D2D]">
                      {String(ev.actor ?? ev.actor_email ?? "System")}
                    </p>
                    <p>
                      {ev.created_at
                        ? new Date(String(ev.created_at)).toLocaleString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "—"}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}