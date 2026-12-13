import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Download,
  ShieldCheck,
} from "lucide-react";
import { useToast } from "../../context/AppContext.tsx";
import ChildSwitcher, { CHILDREN_LIST } from "../../components/ChildSwitcher.tsx";

interface FeeItem {
  item: string;
  ref: string;
  amount: number;
  due: string;
  status: "Unpaid" | "Cleared";
}

interface ChildFees {
  outstanding: string;
  paid: string;
  deadline: string;
  blockActive: boolean;
  items: FeeItem[];
}

const FEES_BY_CHILD: Record<string, ChildFees> = {
  samuel: {
    outstanding: "₦185,000.00",
    paid: "₦0.00",
    deadline: "09 Oct 2026",
    blockActive: true,
    items: [
      { item: "Term 1 Tuition & Academic Levy", ref: "INV-2026-8841", amount: 145000, due: "09 Oct 2026", status: "Unpaid" },
      { item: "ICT, STEM Lab & Robotics Assessment", ref: "INV-2026-8842", amount: 40000, due: "09 Oct 2026", status: "Unpaid" },
    ],
  },
  grace: {
    outstanding: "₦0.00",
    paid: "₦165,000.00",
    deadline: "Cleared",
    blockActive: false,
    items: [
      { item: "Term 1 Tuition & Junior Science Levy", ref: "INV-2026-8710", amount: 165000, due: "25 Sep 2026", status: "Cleared" },
    ],
  },
};

const PAYMENT_METHODS = [
  "Paystack / Card",
  "Bank Transfer (Virtual Account)",
  "Flutterwave",
] as const;

type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export default function TuitionBillsPayment() {
  const toast = useToast();
  const [childId, setChildId] = useState(CHILDREN_LIST[0].id);
  const [multiMode, setMultiMode] = useState(false);
  const [payMethod, setPayMethod] = useState<PaymentMethod>(PAYMENT_METHODS[0]);

  const child = CHILDREN_LIST.find((candidate) => candidate.id === childId) ?? CHILDREN_LIST[0];
  const data = FEES_BY_CHILD[child.id];

  return (
    <div className="-m-4 sm:-m-6">
      <div className="border-b border-slate-100 bg-white px-6 py-3">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Financial Mgt. &amp; Fee Payments</span>
          <ChevronRight size={14} />
          <b className="text-ink">Tuition, Bills &amp; Payment</b>
        </div>
      </div>

      <div className="min-h-screen space-y-5 bg-indigo-50/50 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Tuition, Bills &amp; Payment</h1>
            <p className="mt-1 text-sm text-slate-500">
              View termly fee bills, check exam clearance status, and pay online for {child.name}.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost text-xs"
            onClick={() => toast(`Downloading fee schedule for ${child.name}...`)}
          >
            <Download size={13} /> Download Bill PDF
          </button>
        </div>

        <ChildSwitcher
          selectedId={child.id}
          onSelect={setChildId}
          showMultiOption={multiMode}
          onToggleMultiOption={() => setMultiMode((current) => !current)}
        />

        {data.blockActive && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50/80 px-4 py-3 text-xs">
            <div className="flex items-center gap-2.5">
              <AlertTriangle size={16} className="text-red-600" />
              <div>
                <p className="font-bold text-red-600">
                  Mid-Term Clearance Notice — {child.name} ({child.classLabel})
                </p>
                <p className="text-slate-600">
                  Balance of {data.outstanding} is due before {data.deadline} for Mid-Term CA clearance.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="rounded-lg bg-red-600 px-3.5 py-2 font-semibold text-white hover:bg-red-700"
              onClick={() => toast(`Starting payment of ${data.outstanding} for ${child.name}...`)}
            >
              Pay {data.outstanding} Now →
            </button>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="card">
            <p className="text-[10px] font-bold uppercase text-slate-400">OUTSTANDING BALANCE</p>
            <p className={`mt-1 text-2xl font-extrabold ${data.blockActive ? "text-red-600" : "text-ink"}`}>
              {data.outstanding}
            </p>
            <p className="mt-1 text-xs text-slate-500">{child.name} • {child.classLabel}</p>
          </div>
          <div className="card">
            <p className="text-[10px] font-bold uppercase text-slate-400">PAID THIS TERM</p>
            <p className="mt-1 text-2xl font-extrabold text-brand">{data.paid}</p>
            <p className="mt-1 text-xs text-slate-500">2026/2027 Session • Term 1</p>
          </div>
          <div className="card">
            <p className="text-[10px] font-bold uppercase text-slate-400">CLEARANCE DEADLINE</p>
            <p className="mt-1 text-2xl font-extrabold text-ink">{data.deadline}</p>
            <p className="mt-1 text-xs text-slate-500">Bursary Auto-Verification</p>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
          <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="border-b border-slate-100 px-5 py-4">
              <h2 className="text-sm font-bold">Fee Items — {child.name}</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-135 border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold uppercase text-slate-500">
                    <th className="py-3 pl-5 text-left">FEE ITEM</th>
                    <th className="py-3 text-left">INVOICE</th>
                    <th className="py-3 text-left">DUE DATE</th>
                    <th className="py-3 text-right">AMOUNT</th>
                    <th className="py-3 pr-5 text-right">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.items.map((row) => (
                    <tr key={row.ref} className="hover:bg-slate-50">
                      <td className="py-3.5 pl-5 font-semibold text-ink">{row.item}</td>
                      <td className="py-3.5 font-mono text-slate-400">{row.ref}</td>
                      <td className="py-3.5 text-slate-500">{row.due}</td>
                      <td className="py-3.5 text-right font-bold text-ink">₦{row.amount.toLocaleString()}</td>
                      <td className="py-3.5 pr-5 text-right">
                        {row.status === "Cleared" ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 font-bold text-brand">
                            <CheckCircle2 size={12} /> Cleared
                          </span>
                        ) : (
                          <span className="rounded-full bg-red-50 px-2.5 py-0.5 font-bold text-red-600">
                            Unpaid
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="card space-y-4">
            <h2 className="text-sm font-bold">💳 Quick Payment</h2>
            <div className="rounded-xl border border-indigo-100 bg-indigo-50/60 p-3.5 text-xs">
              <p className="text-slate-500">Amount Due ({child.name.split(" ")[0]})</p>
              <p className="mt-0.5 text-2xl font-extrabold text-brand">{data.outstanding}</p>
            </div>

            <div className="space-y-2 text-xs">
              {PAYMENT_METHODS.map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPayMethod(method)}
                  className={`flex w-full items-center justify-between rounded-xl border p-3 text-left font-medium ${
                    payMethod === method ? "border-brand bg-indigo-50/60 text-brand" : "border-slate-200"
                  }`}
                >
                  <span>{method}</span>
                  <span>{payMethod === method ? "●" : "○"}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-primary w-full justify-center text-xs"
              onClick={() => toast(`Paying ${data.outstanding} via ${payMethod}...`)}
            >
              <CreditCard size={14} /> Pay Now
            </button>

            <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck size={14} className="text-brand" /> Official receipt is generated immediately after payment.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
