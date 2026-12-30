import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, RefreshCw, Trash2 } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;

interface FeeItem {
  id: string;
  name: string;
  amount: number;
  classId: string;
  mandatory: boolean;
}

const fmt = (n: number) => `₦${n.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function FeeStructure() {
  const toast = useToast();
  const [classes, setClasses] = useState<Row[]>([]);
  const [sessions, setSessions] = useState<Row[]>([]);
  const [sessionId, setSessionId] = useState("");
  const [items, setItems] = useState<FeeItem[]>([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [classId, setClassId] = useState("");
  const [mandatory, setMandatory] = useState(true);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [cls, ses] = await Promise.all([
        lmsApi.getClasses().catch(() => ({ classes: [] })),
        lmsApi.getSessions().catch(() => ({ sessions: [] })),
      ]);
      setClasses(cls.classes ?? []);
      const sRows = ses.sessions ?? [];
      setSessions(sRows);
      if (!sessionId && sRows[0]?.id) setSessionId(String(sRows[0].id));
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => { void load(); }, [load]);

  const classMap = useMemo(
    () => new Map(classes.map((c) => [String(c.id ?? ""), String(c.name ?? "")])),
    [classes]
  );

  const addItem = () => {
    const val = Number(amount);
    if (!name.trim() || !val) return toast("Enter a fee name and amount");
    setItems((prev) => [
      ...prev,
      { id: crypto.randomUUID(), name: name.trim(), amount: val, classId, mandatory },
    ]);
    setName("");
    setAmount("");
  };

  const total = items.reduce((acc, it) => acc + it.amount, 0);

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Fee Structure & Billing" }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Fee Structure</h1>
        <div className="flex gap-2">
          <select className="input" value={sessionId} onChange={(e) => setSessionId(e.target.value)}>
            <option value="">Select session</option>
            {sessions.map((s) => (
              <option key={String(s.id)} value={String(s.id)}>
                {String(s.name)} {String(s.active_term ?? "")}
              </option>
            ))}
          </select>
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
        </div>
      </div>

      <div className="card flex flex-wrap gap-3">
        <input className="input flex-1 min-w-44" placeholder="Fee item name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="input w-36" type="number" min={0} placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <select className="input" value={classId} onChange={(e) => setClassId(e.target.value)}>
          <option value="">All classes</option>
          {classes.map((c) => <option key={String(c.id)} value={String(c.id)}>{String(c.name)}</option>)}
        </select>
        <label className="flex items-center gap-2 text-xs">
          <input type="checkbox" checked={mandatory} onChange={(e) => setMandatory(e.target.checked)} />
          Mandatory
        </label>
        <button className="btn btn-primary" onClick={addItem}><Plus size={14} /> Add</button>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 text-left text-[11px] uppercase text-slate-500">
              <th className="p-3">Item</th>
              <th className="p-3">Class</th>
              <th className="p-3">Type</th>
              <th className="p-3 text-right">Amount</th>
              <th className="p-3" />
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="p-6 text-center text-slate-500">Loading…</td></tr>
            ) : !items.length ? (
              <tr><td colSpan={5} className="p-6 text-center text-slate-500">No fee items added yet.</td></tr>
            ) : items.map((it) => (
              <tr key={it.id} className="border-t">
                <td className="p-3 font-medium">{it.name}</td>
                <td className="p-3 text-xs">{it.classId ? classMap.get(it.classId) || it.classId : "All classes"}</td>
                <td className="p-3 text-xs">{it.mandatory ? "Mandatory" : "Elective"}</td>
                <td className="p-3 text-right font-semibold">{fmt(it.amount)}</td>
                <td className="p-3 text-right">
                  <button className="icon-btn text-red-600" onClick={() => setItems((prev) => prev.filter((x) => x.id !== it.id))}>
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold">Total Structure: {fmt(total)}</p>
        <button
          className="btn btn-primary"
          disabled={!items.length || !sessionId}
          onClick={() => toast("Connect POST /api/fee-structures to publish")}
        >
          Publish Fee Structure
        </button>
      </div>
    </div>
  );
}