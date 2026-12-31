import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Clock, AlertCircle, RefreshCw } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type InvoiceRow = Record<string, unknown>;

export default function SuperAdminRenewals() {
  const toast = useToast();
  const [renewals, setRenewals] = useState<InvoiceRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await lmsApi.getInvoices().catch(() => ({ invoices: [] }));
      setRenewals(res.invoices ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load renewal invoices");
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
          { label: "School Renewals & Invoices" },
        ]}
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            School Term Renewals &amp; Subscription Invoices
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Live invoices from <code>GET /api/invoices</code>. Connect{" "}
            <code>PATCH /api/super-admin/invoices/:id/verify</code> to confirm bank transfers and
            reactivate tenants.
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

      <div className="overflow-hidden rounded-lg border border-[#E5E5EF] bg-white shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#E5E5EF] bg-[#F8F9FC] text-[11px] font-bold uppercase tracking-wide text-[#757575]">
              <tr>
                <th className="px-4 py-3">Invoice Ref</th>
                <th className="px-4 py-3">School Tenant</th>
                <th className="px-4 py-3">Tier &amp; Term</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5EF]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#757575]">
                    Loading invoices…
                  </td>
                </tr>
              ) : !renewals.length ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#757575]">
                    No renewal invoices found.
                  </td>
                </tr>
              ) : (
                renewals.map((inv, idx) => {
                  const status = String(inv.status ?? "Pending");
                  const isPaid = status.toLowerCase() === "paid";
                  const isPending = status.toLowerCase().includes("pending");
                  const badge = isPaid
                    ? { cls: "bg-[#ECFDF3] text-[#2E7D32]", icon: CheckCircle2 }
                    : isPending
                      ? { cls: "bg-[#F0E5FC] text-[#3F01AD]", icon: Clock }
                      : { cls: "bg-[#FEF3F2] text-[#B42318]", icon: AlertCircle };
                  const StatusIcon = badge.icon;
                  const amount = Number(inv.amount ?? inv.amount_naira ?? 0);

                  return (
                    <tr key={String(inv.id ?? idx)} className="hover:bg-[#FAFBFD]">
                      <td className="px-4 py-3.5 font-bold text-[#3F01AD]">
                        {String(inv.reference ?? inv.id ?? "—")}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-bold text-[#2D2D2D]">
                          {String(inv.school_name ?? inv.tenant_name ?? inv.tenant_id ?? "—")}
                        </p>
                        <p className="text-[11px] text-[#757575]">
                          {inv.due_date ? `Due ${String(inv.due_date)}` : "—"}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[11px] font-semibold capitalize text-[#3F01AD]">
                          {String(inv.tier ?? inv.plan ?? "standard")}
                        </span>
                        <p className="mt-1 text-[11px] text-[#757575]">
                          {String(inv.term_label ?? inv.term ?? "—")}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 font-bold text-[#2D2D2D]">
                        ₦{amount.toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.cls}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {!isPaid ? (
                          <button
                            type="button"
                            onClick={() =>
                              toast(
                                `Connect PATCH /api/super-admin/invoices/${String(inv.id)}/verify`
                              )
                            }
                            className="rounded-lg bg-[#BD4FFC] px-3 py-1.5 text-[11px] font-semibold text-white hover:opacity-95"
                          >
                            Verify &amp; Activate
                          </button>
                        ) : (
                          <span className="text-[11px] font-semibold text-[#2E7D32]">
                            Cleared
                          </span>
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