import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  Users,
  CreditCard,
  HardDrive,
  Plus,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Activity,
  RefreshCw,
} from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { useAuth } from "../../context/AuthContext.tsx";
import { apiFetch } from "../../lib/api.ts";

interface TenantRow {
  id: string;
  name: string;
  subdomain: string;
  location: string;
  tier: string;
  students: number;
  staff: number;
  storageUsed: string;
  status: string;
  planAmount?: number;
  renewalDue?: string;
}

interface AuditEvent {
  id: string;
  action: string;
  target: string;
  actor: string;
  time: string;
}

const fmtNaira = (n: number) =>
  `₦${Number(n || 0).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;

function normalizeTenants(rawRows: Array<Record<string, unknown>>): TenantRow[] {
  return rawRows.map((r, idx) => {
    const name = String(r.name ?? r.school_name ?? `Tenant ${idx + 1}`);
    const slug = String(r.slug ?? r.subdomain ?? "");
    const subdomain = slug.includes(".") ? slug : slug ? `${slug}.mightyed.ng` : "—";
    const statusRaw = String(r.status ?? (r.is_active === false ? "Suspended" : "Active"));
    const status =
      statusRaw.toLowerCase() === "trial"
        ? "Trial"
        : statusRaw.toLowerCase() === "suspended"
          ? "Suspended"
          : "Active";

    return {
      id: String(r.id ?? `ten-${idx + 1}`),
      name,
      subdomain,
      location: String(r.location ?? r.city ?? r.state ?? "Nigeria"),
      tier: String(r.plan ?? r.tier ?? "Standard"),
      students: Number(r.student_count ?? r.students ?? 0) || 0,
      staff: Number(r.staff_count ?? r.staff ?? 0) || 0,
      storageUsed: String(r.storage_used ?? "0 GB"),
      status,
      planAmount: Number(r.plan_amount ?? r.renewal_amount ?? 0) || 0,
      renewalDue: r.renewal_due ? String(r.renewal_due) : "",
    };
  });
}

function normalizeAudit(rawRows: Array<Record<string, unknown>>): AuditEvent[] {
  return rawRows.map((r, idx) => ({
    id: String(r.id ?? `aud-${idx + 1}`),
    action: String(r.action ?? r.event ?? "Platform event"),
    target: String(r.target ?? r.entity_id ?? "—"),
    actor: String(r.actor ?? r.actor_email ?? "System"),
    time: r.created_at
      ? new Date(String(r.created_at)).toLocaleString("en-GB", {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "—",
  }));
}

export default function SuperAdminDashboard() {
  const toast = useToast();
  const { user, tenant } = useAuth();

  const [tenants, setTenants] = useState<TenantRow[]>([]);
  const [auditEvents, setAuditEvents] = useState<AuditEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [healthNote, setHealthNote] = useState<string>("Checking API…");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const start = performance.now();

    try {
      const [tenantsRes, auditRes] = await Promise.all([
        apiFetch<{ tenants?: Array<Record<string, unknown>> } | Array<Record<string, unknown>>>(
          "/api/tenants"
        ),
        apiFetch<{ events?: Array<Record<string, unknown>>; logs?: Array<Record<string, unknown>> }>(
          "/api/audit"
        ).catch(() => ({ events: [] })),
      ]);

      const rawTenants = Array.isArray(tenantsRes)
        ? tenantsRes
        : tenantsRes.tenants ?? [];
      setTenants(normalizeTenants(rawTenants));

      const rawAudit =
        (auditRes as { events?: Array<Record<string, unknown>>; logs?: Array<Record<string, unknown>> })
          .events ??
        (auditRes as { logs?: Array<Record<string, unknown>> }).logs ??
        [];
      setAuditEvents(normalizeAudit(rawAudit));

      const latencyMs = Math.max(1, Math.round(performance.now() - start));
      setHealthNote(`API OK (${latencyMs}ms)`);
    } catch (err) {
      setTenants([]);
      setAuditEvents([]);
      setHealthNote("API Error");
      setError(err instanceof Error ? err.message : "Failed to load platform tenants");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const metrics = useMemo(() => {
    let active = 0;
    let trial = 0;
    let suspended = 0;
    let totalStudents = 0;
    let totalStaff = 0;
    let revenue = 0;

    for (const t of tenants) {
      if (t.status === "Active") active += 1;
      else if (t.status === "Trial") trial += 1;
      else suspended += 1;
      totalStudents += t.students;
      totalStaff += t.staff;
      revenue += t.planAmount ?? 0;
    }

    return {
      totalSchools: tenants.length,
      active,
      trial,
      suspended,
      totalSeats: totalStudents + totalStaff,
      totalStudents,
      totalStaff,
      revenue,
    };
  }, [tenants]);

  const upcomingRenewals = useMemo(
    () =>
      tenants
        .filter((t) => t.status === "Trial" || t.status === "Suspended" || Boolean(t.renewalDue))
        .slice(0, 4),
    [tenants]
  );

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Super Admin Control", to: "/super-admin" },
          { label: "Platform Overview" },
        ]}
      />

      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            MightyEd Multi-Tenant Control Plane
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Platform-wide oversight across onboarded schools—tenant provisioning, subscriptions,
            storage quotas, and audit governance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => void load()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <Link
            to="/super-admin/schools"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <Building2 className="h-4 w-4 text-[#3F01AD]" />
            Schools Directory
          </Link>
          <Link
            to="/super-admin/onboard"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <Plus className="h-4 w-4" />
            Onboard New School
          </Link>
        </div>
      </div>

      {/* Platform Operator Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.06)]">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#757575]">
              AUTHENTICATED PLATFORM OPERATOR
            </p>
            <div className="mt-0.5 flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-[#2D2D2D]">
                {user?.full_name ?? user?.email ?? "Operator"}
              </span>
              <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[11px] font-semibold text-[#3F01AD]">
                {user?.role ?? "SUPER_ADMIN"}
              </span>
              <span className="text-xs font-medium text-[#2E7D32]">
               {tenant?.branding.schoolName ?? tenant?.slug ?? "Root Tenancy"}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toast(healthNote)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-1.5 text-xs font-medium text-[#615E83] hover:border-[#BD4FFC]"
        >
          <Activity className="h-3.5 w-3.5 text-[#2E7D32]" />
          {healthNote}
        </button>
      </div>

      {error && (
        <div className="flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
          <span>Platform API error: {error}</span>
          <button
            type="button"
            onClick={() => void load()}
            className="rounded border border-rose-300 bg-white px-2.5 py-1 font-semibold"
          >
            Retry
          </button>
        </div>
      )}

      {/* 4 Platform KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                ONBOARDED SCHOOLS
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">
                {loading ? "…" : metrics.totalSchools}
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
              <Building2 className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#2E7D32]">
            {metrics.active} Active • {metrics.trial} Trial • {metrics.suspended} Suspended
          </p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                TOTAL ACTIVE SEATS
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">
                {loading ? "…" : metrics.totalSeats.toLocaleString()}
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#EBF1FF] text-[#3F01AD]">
              <Users className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#757575]">
            {metrics.totalStudents.toLocaleString()} Students • {metrics.totalStaff.toLocaleString()} Staff
          </p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                SUBSCRIPTION REVENUE
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">
                {loading ? "…" : fmtNaira(metrics.revenue)}
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#ECFDF3] text-[#2E7D32]">
              <CreditCard className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#757575]">Aggregated from /api/tenants</p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                STORAGE TELEMETRY
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">—</p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#F0E5FC] text-[#BD4FFC]">
              <HardDrive className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#757575]">Pending storage metrics endpoint</p>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="overflow-hidden rounded-lg border border-[#E5E5EF] bg-white shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[#E5E5EF] p-5">
            <div>
              <h2 className="text-base font-bold text-[#2D2D2D]">School Tenants Overview</h2>
              <p className="text-xs text-[#757575]">Live tenants from /api/tenants</p>
            </div>
            <Link
              to="/super-admin/schools"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#BD4FFC] hover:underline"
            >
              Manage All Schools <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#E5E5EF] bg-[#F8F9FC] text-[11px] font-bold uppercase tracking-wide text-[#757575]">
                <tr>
                  <th className="px-4 py-3">School &amp; Subdomain</th>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3 text-center">Students / Staff</th>
                  <th className="px-4 py-3">Storage</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5EF]">
                {loading && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-[#757575]">
                      Loading tenants…
                    </td>
                  </tr>
                )}
                {!loading && tenants.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-[#757575]">
                      No school tenants returned by /api/tenants.
                    </td>
                  </tr>
                )}
                {!loading &&
                  tenants.map((t) => {
                    const statusBadge =
                      t.status === "Active"
                        ? { cls: "bg-[#ECFDF3] text-[#2E7D32]", icon: CheckCircle2 }
                        : t.status === "Trial"
                          ? { cls: "bg-[#F0E5FC] text-[#3F01AD]", icon: Clock }
                          : { cls: "bg-[#FEF3F2] text-[#B42318]", icon: AlertCircle };
                    const StatusIcon = statusBadge.icon;

                    return (
                      <tr key={t.id} className="hover:bg-[#FAFBFD]">
                        <td className="px-4 py-3.5">
                          <p className="font-bold text-[#2D2D2D]">{t.name}</p>
                          <p className="text-[11px] text-[#757575]">
                            {t.subdomain} • {t.location}
                          </p>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[11px] font-semibold text-[#3F01AD]">
                            {t.tier}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-center font-medium text-[#2D2D2D]">
                          {t.students.toLocaleString()} / {t.staff.toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5 text-[#615E83]">{t.storageUsed}</td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusBadge.cls}`}
                          >
                            <StatusIcon className="h-3 w-3" />
                            {t.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#2D2D2D]">Renewal Watchlist</h2>
              <Link
                to="/super-admin/renewals"
                className="text-xs font-semibold text-[#BD4FFC] hover:underline"
              >
                Billing Queue
              </Link>
            </div>
            {upcomingRenewals.length === 0 ? (
              <p className="text-xs text-[#757575]">No trial or suspended tenants flagged.</p>
            ) : (
              <div className="space-y-2.5">
                {upcomingRenewals.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#3F01AD]">
                        {item.renewalDue || item.status}
                      </span>
                      <span className="font-bold text-[#2D2D2D]">
                        {item.planAmount ? fmtNaira(item.planAmount) : item.tier}
                      </span>
                    </div>
                    <p className="mt-1 font-bold text-[#2D2D2D]">{item.name}</p>
                    <p className="text-[11px] text-[#757575]">{item.subdomain}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#2D2D2D]">Platform Audit Feed</h2>
              <Link
                to="/super-admin/audit"
                className="text-xs font-semibold text-[#BD4FFC] hover:underline"
              >
                Full Log
              </Link>
            </div>
            {auditEvents.length === 0 ? (
              <p className="text-xs text-[#757575]">
                No audit events returned yet (optional <code>GET /api/audit</code>).
              </p>
            ) : (
              <div className="space-y-2.5">
                {auditEvents.slice(0, 5).map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3 text-xs"
                  >
                    <p className="font-bold text-[#2D2D2D]">{ev.action}</p>
                    <p className="mt-0.5 text-[11px] text-[#615E83]">{ev.target}</p>
                    <p className="mt-1 text-[10px] text-[#757575]">
                      {ev.actor} • {ev.time}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}