import { useState } from "react";
import { CheckCircle2, ChevronRight, Download, Search } from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import ChildSwitcher, { CHILDREN_LIST } from "../../components/ChildSwitcher.tsx";

interface Receipt {
  receipt: string;
  date: string;
  desc: string;
  channel: string;
  amount: string;
}

const RECEIPTS_BY_CHILD: Record<string, Receipt[]> = {
  samuel: [
    { receipt: "MIS-REC-2026-612", date: "14 July 2026, 02:45 PM", desc: "2025/2026 Term 3 Tuition & Olympiad Registration", channel: "Bank Transfer • GTBank", amount: "₦180,000.00" },
    { receipt: "MIS-REC-2026-309", date: "19 Apr 2026, 09:30 AM", desc: "2025/2026 Term 2 Tuition & Bus Route 4", channel: "Paystack • Mastercard •••• 8821", amount: "₦195,000.00" },
  ],
  grace: [
    { receipt: "MIS-REC-2026-981", date: "22 Sept 2026, 10:14 AM", desc: "2026/2027 Term 1 Full Tuition & Science Levy", channel: "Paystack • Visa •••• 4019", amount: "₦165,000.00" },
  ],
};

export default function PaymentHistoryReceipt() {
  const toast = useToast();
  const [childId, setChildId] = useState(CHILDREN_LIST[0].id);
  const [multiMode, setMultiMode] = useState(false);
  const [query, setQuery] = useState("");

  const child = CHILDREN_LIST.find((candidate) => candidate.id === childId) ?? CHILDREN_LIST[0];
  const normalizedQuery = query.trim().toLowerCase();
  const rows = (RECEIPTS_BY_CHILD[child.id] ?? []).filter((receipt) => (
    !normalizedQuery
    || receipt.receipt.toLowerCase().includes(normalizedQuery)
    || receipt.desc.toLowerCase().includes(normalizedQuery)
  ));

  return (
    <div className="-m-4 sm:-m-6">
      <div className="border-b border-slate-100 bg-white px-6 py-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Financial Mgt. &amp; Fee Payments</span>
          <ChevronRight size={14} />
          <b className="text-ink">Payment History &amp; Receipt</b>
        </div>
      </div>

      <div className="min-h-screen space-y-5 bg-indigo-50/50 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Payment History &amp; Receipt</h1>
            <p className="mt-1 text-sm text-slate-500">
              Past payments and downloadable receipts for {child.name}.
            </p>
          </div>
          <label className="flex w-full max-w-xs items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-400">
            <Search size={14} />
            <input
              aria-label="Search receipt ID or description"
              className="flex-1 bg-transparent text-xs text-ink outline-none"
              placeholder="Search receipt ID or description..."
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
        </div>

        <ChildSwitcher
          selectedId={child.id}
          onSelect={setChildId}
          showMultiOption={multiMode}
          onToggleMultiOption={() => setMultiMode((current) => !current)}
        />

        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-175 border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold uppercase text-slate-500">
                  <th className="py-3.5 pl-5 text-left">RECEIPT NO.</th>
                  <th className="py-3.5 text-left">DATE</th>
                  <th className="py-3.5 text-left">DESCRIPTION</th>
                  <th className="py-3.5 text-left">METHOD</th>
                  <th className="py-3.5 text-right">AMOUNT</th>
                  <th className="py-3.5 pr-5 text-right">RECEIPT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((receipt) => (
                  <tr key={receipt.receipt} className="hover:bg-slate-50">
                    <td className="py-4 pl-5 font-mono font-bold text-brand">#{receipt.receipt}</td>
                    <td className="py-4 text-slate-500">{receipt.date}</td>
                    <td className="py-4 font-medium text-ink">{receipt.desc}</td>
                    <td className="py-4 text-slate-500">{receipt.channel}</td>
                    <td className="py-4 text-right font-bold text-ink">
                      <span className="mr-2 inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] text-brand">
                        <CheckCircle2 size={11} /> Paid
                      </span>
                      {receipt.amount}
                    </td>
                    <td className="py-4 pr-5 text-right">
                      <button
                        type="button"
                        className="btn btn-ghost py-1 text-xs"
                        onClick={() => toast(`Downloading ${receipt.receipt}.pdf...`)}
                      >
                        <Download size={12} /> Download
                      </button>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-8 text-center text-slate-500">
                      No receipts match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
