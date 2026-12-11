import { CheckCircle2, Clock, AlertCircle } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { useSuperAdmin } from "../../context/SuperAdminContext.tsx";

export default function SuperAdminRenewals() {
  const toast = useToast();
  const { renewals, markRenewalPaid } = useSuperAdmin();

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Super Admin Control", to: "/super-admin" },
          { label: "School Renewals & Invoices" },
        ]}
      />

      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-[#2D2D2D]">
          School Term Renewals &amp; Subscription Invoices
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#757575]">
          Track termly SaaS license renewals, verify school bank transfer receipts, and
          automatically restore suspended workspaces upon confirmation.
        </p>
      </div>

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
              {renewals.map((inv) => {
                const badge =
                  inv.status === "Paid"
                    ? { cls: "bg-[#ECFDF3] text-[#2E7D32]", icon: CheckCircle2 }
                    : inv.status === "Pending Verification"
                      ? { cls: "bg-[#F0E5FC] text-[#3F01AD]", icon: Clock }
                      : { cls: "bg-[#FEF3F2] text-[#B42318]", icon: AlertCircle };
                const StatusIcon = badge.icon;

                return (
                  <tr key={inv.id} className="hover:bg-[#FAFBFD]">
                    <td className="px-4 py-3.5 font-bold text-[#3F01AD]">{inv.reference}</td>
                    <td className="px-4 py-3.5">
                      <p className="font-bold text-[#2D2D2D]">{inv.schoolName}</p>
                      <p className="text-[11px] text-[#757575]">Due {inv.dueDate}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[11px] font-semibold text-[#3F01AD]">
                        {inv.tier}
                      </span>
                      <p className="mt-1 text-[11px] text-[#757575]">{inv.termLabel}</p>
                    </td>
                    <td className="px-4 py-3.5 font-bold text-[#2D2D2D]">
                      ₦{inv.amountNaira.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.cls}`}
                      >
                        <StatusIcon className="h-3 w-3" />
                        {inv.status}
                      </span>
                      <p className="mt-1 text-[10px] text-[#757575]">{inv.method}</p>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      {inv.status !== "Paid" ? (
                        <button
                          type="button"
                          onClick={() => {
                            markRenewalPaid(inv.id);
                            toast(`Verified payment for ${inv.schoolName}`);
                          }}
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
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}