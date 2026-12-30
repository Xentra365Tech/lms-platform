import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, RefreshCw, Search } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { lmsApi } from "../../lib/lms.ts";
import { downloadCSV } from "../../utils.ts";

type Row = Record<string, unknown>;

export default function TransactionHistory() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const api = lmsApi as typeof lmsApi & {
        getTransactions?: () => Promise<{ transactions?: Row[] }>;
      };
      if (typeof api.getTransactions === "function") {
        const res = await api.getTransactions();
        setRows(res.transactions ?? []);
      } else {
        setRows([]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load transactions");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        if (statusFilter && String(r.status ?? "").toLowerCase() !== statusFilter) return false;
        if (q && !`${r.reference ?? ""} ${r.student_name ?? ""} ${r.invoice_ref ?? ""}`.toLowerCase().includes(q.toLowerCase())) return false;
        return true;
      }),
    [rows, q, statusFilter]
  );

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Transaction History" }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Transaction History & Reconciliation</h1>
        <div className="flex gap-2">
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
          <button
  className="btn btn-ghost"
  disabled={!filtered.length}
  onClick={() =>
    downloadCSV(
      "transactions.csv",
      filtered.map((t) => ({
        reference: String(t.reference ?? ""),
        student_name: String(t.student_name ?? ""),
        invoice_ref: String(t.invoice_ref ?? ""),
        amount: typeof t.amount === "number" || typeof t.amount === "string" ? t.amount : "",
        channel: String(t.channel ?? ""),
        status: String(t.status ?? ""),
      }))
    )
  }
>
  <Download size={14} /> Export CSV
</button>
        </div>
      </div>

      {error && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      <div className="card flex flex-wrap gap-3">
        <label className="flex flex-1 min-w-56 items-center gap-2 rounded-lg border px-3 py-2">
          <Search size={14} className="text-slate-400" />
          <input className="flex-1 bg-transparent text-sm outline-none" placeholder="Search reference, student, or invoice…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <select className="input text-sm" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All statuses</option>
          <option value="settled">Settled</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-[11px] uppercase text-slate-500">
              <th className="p-3">Reference</th>
              <th className="p-3">Student</th>
              <th className="p-3">Invoice</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Channel</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={6} className="p-6 text-center text-slate-500">Loading…</td></tr>
            ) : !filtered.length ? (
              <tr><td colSpan={6} className="p-6 text-center text-slate-500">No transactions yet. Connect GET /api/payments/transactions to display live ledger entries.</td></tr>
            ) : filtered.map((t, i) => (
              <tr key={String(t.id ?? t.reference ?? i)} className="border-t">
                <td className="p-3 font-mono text-xs">{String(t.reference ?? "—")}</td>
                <td className="p-3">{String(t.student_name ?? "—")}</td>
                <td className="p-3 font-mono text-xs">{String(t.invoice_ref ?? "—")}</td>
                <td className="p-3">{t.amount !== undefined ? String(t.amount) : "—"}</td>
                <td className="p-3 text-xs">{String(t.channel ?? "—")}</td>
                <td className="p-3 text-xs">{String(t.status ?? "—")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}