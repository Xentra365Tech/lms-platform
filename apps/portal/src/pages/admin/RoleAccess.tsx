import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw, Search } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;
type PermKey = "view" | "create" | "edit" | "delete" | "export";
const PERM_KEYS: PermKey[] = ["view", "create", "edit", "delete", "export"];

export default function RoleAccess() {
  const toast = useToast();
  const [staff, setStaff] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeRole, setActiveRole] = useState("");
  const [q, setQ] = useState("");
  const [customRole, setCustomRole] = useState("");
  const [extraRoles, setExtraRoles] = useState<string[]>([]);
  const [matrix, setMatrix] = useState<Record<string, Record<string, Record<PermKey, boolean>>>>({});

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await lmsApi.getStaff();
      setStaff(res.staff ?? []);
    } catch (err) {
      setStaff([]);
      setError(err instanceof Error ? err.message : "Failed to load staff roles");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const roles = useMemo(() => {
    const fromApi = staff.map((s) => String(s.role ?? s.designation ?? "").trim()).filter(Boolean);
    return Array.from(new Set([...fromApi, ...extraRoles])).sort();
  }, [staff, extraRoles]);

  useEffect(() => {
    if (!activeRole && roles[0]) setActiveRole(roles[0]);
  }, [activeRole, roles]);

  const assigned = useMemo(
    () =>
      staff.filter((s) => {
        const r = String(s.role ?? s.designation ?? "");
        const matchRole = !activeRole || r === activeRole;
        const matchQ = !q || `${s.full_name ?? s.name ?? ""} ${s.email ?? ""}`.toLowerCase().includes(q.toLowerCase());
        return matchRole && matchQ;
      }),
    [staff, activeRole, q]
  );

  const addRole = () => {
    const name = customRole.trim();
    if (!name || roles.includes(name)) return;
    setExtraRoles((prev) => [...prev, name]);
    setActiveRole(name);
    setCustomRole("");
  };

  const modules = ["students", "staff", "invoices", "timetables", "announcements", "grades", "attendance"];
  const currentPerms = matrix[activeRole] ?? {};

  const toggle = (mod: string, key: PermKey) => {
    if (!activeRole) return;
    setMatrix((prev) => {
      const current = prev[activeRole]?.[mod];
      const nextPerms: Record<PermKey, boolean> = {
  ...(current ?? {}),
  view: false,
  create: false,
  edit: false,
  delete: false,
  export: false,
  [key]: !(current?.[key] ?? false),
};
      nextPerms[key] = !current?.[key];
      return {
        ...prev,
        [activeRole]: {
          ...(prev[activeRole] ?? {}),
          [mod]: nextPerms,
        },
      };
    });
  };

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Role-Based Access Control" }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Role-Based Access Control</h1>
        <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
      </div>

      {error && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      <div className="card flex flex-wrap gap-2">
        {roles.map((r) => (
          <button
            key={r}
            onClick={() => setActiveRole(r)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${activeRole === r ? "bg-brand text-white" : "bg-slate-100 text-slate-700"}`}
          >
            {r}
          </button>
        ))}
        <div className="ml-auto flex gap-2">
          <input className="input py-1.5 text-xs" placeholder="New role name…" value={customRole} onChange={(e) => setCustomRole(e.target.value)} />
          <button className="btn btn-ghost text-xs" onClick={addRole}>+ Add Role</button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_320px]">
        <section className="card overflow-x-auto p-0">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-left text-[11px] uppercase text-slate-500">
                <th className="p-3">Module</th>
                {PERM_KEYS.map((k) => <th key={k} className="p-3 text-center">{k}</th>)}
              </tr>
            </thead>
            <tbody>
              {!activeRole ? (
                <tr><td colSpan={6} className="p-6 text-center text-slate-500">Add or select a role to configure permissions.</td></tr>
              ) : modules.map((mod) => (
                <tr key={mod} className="border-t">
                  <td className="p-3 font-medium capitalize">{mod}</td>
                  {PERM_KEYS.map((k) => (
                    <td key={k} className="p-3 text-center">
                      <input type="checkbox" checked={Boolean(currentPerms[mod]?.[k])} onChange={() => toggle(mod, k)} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex justify-end border-t p-3">
            <button className="btn btn-primary" disabled={!activeRole} onClick={() => toast("Connect POST /api/roles/permissions to persist")}>
              Save Permissions
            </button>
          </div>
        </section>

        <aside className="card space-y-3">
          <h2 className="text-sm font-semibold">Assigned Staff ({assigned.length})</h2>
          <label className="flex items-center gap-2 rounded-lg border px-2.5 py-1.5">
            <Search size={14} className="text-slate-400" />
            <input className="flex-1 bg-transparent text-xs outline-none" placeholder="Filter staff…" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          {loading ? (
            <p className="text-xs text-slate-500">Loading…</p>
          ) : !assigned.length ? (
            <p className="text-xs text-slate-500">No staff assigned to this role.</p>
          ) : (
            <ul className="space-y-2 text-xs">
              {assigned.map((s, i) => (
                <li key={String(s.id ?? i)} className="rounded-lg border p-2.5">
                  <p className="font-semibold">{String(s.full_name ?? s.name ?? "")}</p>
                  <p className="text-slate-500">{String(s.email ?? "")}</p>
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>
    </div>
  );
}