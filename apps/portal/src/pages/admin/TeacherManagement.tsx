import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, RefreshCw, Search, Trash2, Users } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;

export default function TeacherManagement() {
  const navigate = useNavigate();
  const toast = useToast();
  const [staff, setStaff] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await lmsApi.getStaff().catch(() => ({ staff: [] }));
      setStaff(res.staff ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load teachers");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return staff.filter((t) => `${t.full_name ?? t.name ?? ""} ${t.email ?? ""}`.toLowerCase().includes(s));
  }, [staff, q]);

  return (
    <div className="space-y-5">
      <Breadcrumb trail={[{ label: "Teacher Management" }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Users size={18} className="text-brand" />
          <h1 className="text-xl font-bold">Teacher Management</h1>
          <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-brand">{staff.length}</span>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
          <button className="btn btn-primary" onClick={() => navigate("/add-teacher")}><Plus size={15} /> Register Teacher</button>
        </div>
      </div>

      {error && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      <div className="card space-y-4">
        <label className="flex items-center gap-2 rounded-lg border px-3 py-2 max-w-sm">
          <Search size={14} className="text-slate-400" />
          <input className="flex-1 bg-transparent text-sm outline-none" placeholder="Search name or email…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-left text-[11px] uppercase text-slate-500">
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role / Designation</th>
                <th className="p-3" />
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={4} className="p-6 text-center text-slate-500">Loading…</td></tr>
              ) : !filtered.length ? (
                <tr><td colSpan={4} className="p-6 text-center text-slate-500">No teachers found.</td></tr>
              ) : filtered.map((t) => (
                <tr key={String(t.id)} className="border-t">
                  <td className="p-3 font-medium">{String(t.full_name ?? t.name ?? "")}</td>
                  <td className="p-3 text-xs">{String(t.email ?? "—")}</td>
                  <td className="p-3 text-xs">{String(t.designation ?? t.role ?? "—")}</td>
                  <td className="p-3 text-right">
                    <button className="icon-btn text-red-600" onClick={() => toast("Connect DELETE /api/staff/:id")}>
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}