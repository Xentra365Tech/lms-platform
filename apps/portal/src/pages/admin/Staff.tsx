import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Download, MoreVertical, Pencil, RefreshCw, Search, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Avatar from "../../components/Avatar.tsx";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import StaffDrawer from "../../components/StaffDrawer.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { ROLE_BADGE, type StaffMember } from "../../data/staff.ts";
import { lmsApi } from "../../lib/lms.ts";
import { downloadCSV } from "../../utils.ts";

function normalizeStaff(raw: Record<string, unknown>, idx: number): StaffMember {
  const role = String(raw.designation ?? raw.role ?? "");
  const isActive = raw.is_active !== false && String(raw.status ?? "").toLowerCase() !== "inactive";
  const dept = String(raw.department ?? "");
  const roleUpper = role.toUpperCase();
  const roleTone = roleUpper.includes("ADMIN") ? "admin" : roleUpper.includes("HOD") ? "hod" : "teacher";

  return {
    id: String(raw.employee_no ?? raw.id ?? idx),
    name: String(raw.full_name ?? raw.name ?? ""),
    email: String(raw.email ?? ""),
    role,
    roleTone,
    category: String(raw.category ?? (/teacher|hod|academic|science|humanities|ict/i.test(`${role} ${dept}`) ? "Academic" : "Admin")),
    dept,
    subjects: String(raw.subjects ?? ""),
    arm: String(raw.arm ?? ""),
    portal: String(raw.portal ?? ""),
    status: String(raw.status ?? (isActive ? "Active" : "Inactive")),
  } as StaffMember;
}

export default function Staff() {
  const nav = useNavigate();
  const toast = useToast();

  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [dept, setDept] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [drawer, setDrawer] = useState<StaffMember | null>(null);
  const [menu, setMenu] = useState<string | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const menuRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await lmsApi.getStaff();
      setStaff((res.staff ?? []).map((r, i) => normalizeStaff(r, i)));
    } catch (err) {
      setStaff([]);
      setError(err instanceof Error ? err.message : "Failed to load staff");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!(e.target instanceof Node) || !menuRef.current?.contains(e.target)) setMenu(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  const options = useMemo(() => {
    const uniq = (vals: string[]) => Array.from(new Set(vals.filter(Boolean))).sort();
    return {
      categories: uniq(staff.map((s) => s.category)),
      depts: uniq(staff.map((s) => s.dept)),
      roles: uniq(staff.map((s) => s.role)),
      statuses: uniq(staff.map((s) => s.status)),
    };
  }, [staff]);

  const rows = useMemo(
    () =>
      staff.filter((s) => {
        if (q && !`${s.name} ${s.id} ${s.email}`.toLowerCase().includes(q.toLowerCase())) return false;
        if (category && s.category !== category) return false;
        if (dept && s.dept !== dept) return false;
        if (roleFilter && s.role !== roleFilter) return false;
        if (statusFilter && s.status !== statusFilter) return false;
        return true;
      }),
    [staff, q, category, dept, roleFilter, statusFilter]
  );

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paged = rows.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleRow = (s: StaffMember) => {
    if (selected.has(s.id)) {
      setDrawer(null);
      setSelected(new Set());
    } else {
      setDrawer(s);
      setSelected(new Set([s.id]));
    }
  };

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Staff" }]} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Staff</h1>
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
          <button
            className="btn btn-ghost"
            onClick={() => downloadCSV("staff.csv", rows.map((s) => ({ id: s.id, name: s.name, role: s.role, dept: s.dept, email: s.email, status: s.status })))}
          >
            <Download size={14} /> Export
          </button>
          <button className="btn btn-primary" onClick={() => nav("/add-staff")}><UserPlus size={14} /> Add Staff</button>
        </div>
      </div>

      {error && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card"><p className="text-xs text-slate-500">Total</p><p className="text-xl font-bold">{loading ? "…" : staff.length}</p></div>
        <div className="card"><p className="text-xs text-slate-500">Active</p><p className="text-xl font-bold text-green-600">{loading ? "…" : staff.filter((s) => s.status.toLowerCase() === "active").length}</p></div>
        <div className="card"><p className="text-xs text-slate-500">Filtered</p><p className="text-xl font-bold text-brand">{loading ? "…" : rows.length}</p></div>
      </div>

      <div className="card flex flex-wrap gap-3">
        <label className="flex min-w-52 flex-1 items-center gap-2 rounded-lg border px-3 py-2">
          <Search size={14} className="text-slate-400" />
          <input className="flex-1 bg-transparent text-sm outline-none" placeholder="Search name, ID, email…" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} />
        </label>
        <select className="input" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
          <option value="">All categories</option>
          {options.categories.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <select className="input" value={dept} onChange={(e) => { setDept(e.target.value); setPage(1); }}>
          <option value="">All departments</option>
          {options.depts.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <select className="input" value={roleFilter} onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}>
          <option value="">All roles</option>
          {options.roles.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <select className="input" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {options.statuses.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>

      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 text-left text-[11px] uppercase text-slate-500">
                <th className="p-3">
                  <input
                    type="checkbox"
                    checked={rows.length > 0 && selected.size === rows.length}
                    onChange={() => setSelected(selected.size === rows.length ? new Set() : new Set(rows.map((s) => s.id)))}
                  />
                </th>
                <th className="p-3">Staff</th>
                <th className="p-3">Role / Dept</th>
                <th className="p-3">Allocation</th>
                <th className="p-3">Email</th>
                <th className="p-3">Status</th>
                <th className="p-3" />
              </tr>
            </thead>
            <tbody>
              {loading && <tr><td colSpan={7} className="p-6 text-center text-slate-500">Loading…</td></tr>}
              {!loading && !paged.length && <tr><td colSpan={7} className="p-6 text-center text-slate-500">No staff records found.</td></tr>}
              {!loading && paged.map((s) => (
                <tr
                  key={s.id}
                  onClick={() => toggleRow(s)}
                  className={`cursor-pointer border-t hover:bg-slate-50 ${selected.has(s.id) ? "bg-indigo-50/70" : ""}`}
                >
                  <td className="p-3" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" checked={selected.has(s.id)} onChange={() => toggleRow(s)} />
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar student={s} size={34} selected={selected.has(s.id)} />
                      <div>
                        <p className="font-medium">{s.name || "—"}</p>
                        <code className="text-xs text-slate-400">{s.id}</code>
                      </div>
                    </div>
                  </td>
                  <td className="p-3">
                    {s.role && (
                      <span className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${ROLE_BADGE[s.roleTone] ?? "bg-slate-100 text-slate-700"}`}>
                        {s.role}
                      </span>
                    )}
                    {s.dept && <p className="mt-1 text-xs text-slate-500">{s.dept}</p>}
                  </td>
                  <td className="p-3 text-xs">
                    <p>{s.subjects || "—"}</p>
                    {s.arm && <p className="text-slate-400">{s.arm}</p>}
                  </td>
                  <td className="p-3 text-xs">{s.email || "—"}</td>
                  <td className="p-3 text-xs">{s.status || "—"}</td>
                  <td className="p-3" onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-end gap-1">
                      <button className="icon-btn" onClick={() => toast("Connect PATCH /api/staff/:id")}><Pencil size={14} /></button>
                      <div ref={menu === s.id ? menuRef : null} className="relative">
                        <button className="icon-btn" onClick={() => setMenu(menu === s.id ? null : s.id)}><MoreVertical size={14} /></button>
                        {menu === s.id && (
                          <div className="pop min-w-36 text-ink">
                            <button className="pop-item" onClick={() => { setMenu(null); setDrawer(s); setSelected(new Set([s.id])); }}>View</button>
                            <button className="pop-item text-red-600" onClick={() => { setMenu(null); toast("Connect PATCH /api/staff/:id/status"); }}>Deactivate</button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t p-3 text-xs text-slate-500">
          <span>{rows.length} staff</span>
          <div className="flex items-center gap-2">
            <select className="rounded border px-2 py-1" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}>
              {[10, 25, 50].map((n) => <option key={n} value={n}>{n}/page</option>)}
            </select>
            <button className="btn btn-ghost" disabled={safePage <= 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
            <button className="btn btn-ghost" disabled={safePage >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
          </div>
        </div>
      </div>

      {drawer && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => { setDrawer(null); setSelected(new Set()); }} />
          <StaffDrawer staff={drawer} onClose={() => { setDrawer(null); setSelected(new Set()); }} />
        </>
      )}
    </div>
  );
}