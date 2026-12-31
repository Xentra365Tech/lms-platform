import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  Ban,
  Play,
  RefreshCw,
} from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type TenantRow = Record<string, unknown>;
type StatusFilter = "All" | "Active" | "Trial" | "Suspended";

const STATUS_FILTERS: StatusFilter[] = ["All", "Active", "Trial", "Suspended"];

function getTenantStatus(t: TenantRow): "Active" | "Trial" | "Suspended" {
  const raw = String(t.onboarding_status ?? t.status ?? "active").toLowerCase();
  if (raw === "suspended") return "Suspended";
  if (raw === "trial" || raw === "pending_payment") return "Trial";
  return "Active";
}

export default function SuperAdminSchools() {
  const toast = useToast();
  const [tenants, setTenants] = useState<TenantRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await lmsApi.getTenants();
      setTenants(res.tenants ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load schools");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleSetStatus = useCallback(
    async (id: string, name: string, nextStatus: "active" | "suspended") => {
      if (!id) return;
      setBusyId(id);
      try {
        await lmsApi.updateTenantStatus(id, nextStatus);
        toast(
          nextStatus === "active"
            ? `Unsuspended ${name || "school"}`
            : `Suspended ${name || "school"}`
        );
        await load();
      } catch (err) {
        toast(err instanceof Error ? err.message : "Failed to update tenant status");
      } finally {
        setBusyId(null);
      }
    },
    [load, toast]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tenants.filter((t) => {
      const status = getTenantStatus(t);
      if (statusFilter !== "All" && status !== statusFilter) return false;
      if (!q) return true;
      return `${t.name ?? ""} ${t.slug ?? ""} ${t.admin_email ?? ""} ${t.state ?? ""}`
        .toLowerCase()
        .includes(q);
    });
  }, [tenants, search, statusFilter]);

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
          <h1 className="text-2xl font-bold text-[#2D2D2D]">Onboarded Schools Directory</h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Live tenants from <code>GET /api/tenants</code>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void load()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <Link
            to="/super-admin/onboard"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <Plus className="h-4 w-4" />
            Onboard New School
          </Link>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="flex min-w-[240px] flex-1 items-center gap-2 rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-sm text-[#757575] sm:max-w-md">
          <Search className="h-4 w-4 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search school name, slug, state, or admin..."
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

      <div className="overflow-hidden rounded-lg border border-[#E5E5EF] bg-white shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E5E5EF] bg-[#F8F9FC] text-[11px] font-bold uppercase tracking-wide text-[#757575]">
              <tr>
                <th className="px-4 py-3">School &amp; Slug</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5EF]">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-[#757575]">
                    Loading tenants…
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-[#757575]">
                    No school tenants match your current search or filter.
                  </td>
                </tr>
              ) : (
                filtered.map((t) => {
                  const status = getTenantStatus(t);
                  const rawStatus = String(t.onboarding_status ?? t.status ?? "active");
                  const badge =
                    status === "Active"
                      ? { cls: "bg-[#ECFDF3] text-[#2E7D32]", icon: CheckCircle2 }
                      : status === "Trial"
                        ? { cls: "bg-[#F0E5FC] text-[#3F01AD]", icon: Clock }
                        : { cls: "bg-[#FEF3F2] text-[#B42318]", icon: AlertCircle };
                  const StatusIcon = badge.icon;
                  const id = String(t.id ?? "");
                  const name = String(t.name ?? "");
                  const slug = String(t.slug ?? "");
                  const isBusy = busyId === id;
                  const canUnsuspend = status !== "Active";

                  return (
                    <tr key={id} className="hover:bg-[#FAFBFD]">
                      <td className="px-4 py-3.5">
                        <p className="font-bold text-[#2D2D2D]">{name}</p>
                        <p className="text-[11px] text-[#757575]">
                          {slug ? `${slug}.mightyed.ng` : "—"}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[11px] font-bold capitalize text-[#3F01AD]">
                          {String(t.plan ?? "standard")}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.cls}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {rawStatus === "pending_payment" ? "Pending Payment" : status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {canUnsuspend ? (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleSetStatus(id, name, "active")}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#ECFDF3] px-2.5 py-1.5 text-[11px] font-semibold text-[#2E7D32] disabled:opacity-60"
                          >
                            <Play className="h-3 w-3" />
                            {isBusy ? "Updating…" : "Unsuspend"}
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => void handleSetStatus(id, name, "suspended")}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#FEF3F2] px-2.5 py-1.5 text-[11px] font-semibold text-[#B42318] disabled:opacity-60"
                          >
                            <Ban className="h-3 w-3" />
                            {isBusy ? "Updating…" : "Suspend"}
                          </button>
                        )}
                      </td>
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