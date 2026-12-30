import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";
import { Download, MoreVertical, Pencil, RefreshCw, Search, Upload, UserPlus } from "lucide-react";
import Avatar from "../../components/Avatar.tsx";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import ProfileDrawer from "../../components/ProfileDrawer.tsx";
import StudentForm from "../../components/StudentForm.tsx";
import { useApp } from "../../context/AppContext.tsx";
import { idToSlug, levelOf, type Student } from "../../data/students.ts";
import { lmsApi } from "../../lib/lms.ts";
import { downloadCSV, parseCSV } from "../../utils.ts";

const VALID_GENDERS = new Set(["Male", "Female"]);
const VALID_FEES = new Set(["Paid", "Partial", "Defaulter", "Scholarship"]);

function normalizeStudent(raw: Record<string, unknown>, idx: number): Student {
  const cls = String(raw.class_name ?? raw.cls ?? raw.class ?? "");
  const name = String(raw.full_name ?? raw.name ?? "");
  const id = String(raw.admission_no ?? raw.admission_number ?? raw.student_code ?? raw.id ?? idx);
  const dob = raw.date_of_birth ? new Date(String(raw.date_of_birth)) : null;
  const age =
    dob && !Number.isNaN(dob.getTime())
      ? Math.max(0, Math.floor((Date.now() - dob.getTime()) / (1000 * 60 * 60 * 24 * 365.25)))
      : Number(raw.age) || 0;
  const gender = String(raw.gender ?? "");
  const fee = String(raw.fee_status ?? raw.fee ?? "");

  return {
    id,
    name,
    cls,
    lvl: String(raw.lvl ?? (cls ? levelOf(cls) : "")),
    gender: (VALID_GENDERS.has(gender) ? gender : "") as Student["gender"],
    age,
    parent: String(raw.guardian_name ?? raw.parent ?? ""),
    phone: String(raw.guardian_phone ?? raw.phone ?? ""),
    fee: (VALID_FEES.has(fee) ? fee : "") as Student["fee"],
    status: raw.is_active === false || String(raw.status).toLowerCase() === "inactive" ? "Inactive" : "Active",
  } as Student;
}

export default function Students() {
  const { toast } = useApp();
  const nav = useNavigate();
  const [params] = useSearchParams();

  const [students, setStudents] = useState<Student[]>([]);
  const [sessions, setSessions] = useState<Array<Record<string, unknown>>>([]);
  const [sessionId, setSessionId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [globalFilter, setGlobalFilter] = useState(params.get("q") || "");
  useEffect(() => setGlobalFilter(params.get("q") || ""), [params]);

  const [klass, setKlass] = useState("");
  const [fee, setFee] = useState("");
  const [gender, setGender] = useState("");
  const [sorting, setSorting] = useState<SortingState>([]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [form, setForm] = useState<"new" | Student | null>(null);
  const [menu, setMenu] = useState<string | null>(null);
  const [drawer, setDrawer] = useState<Student | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [stuRes, sesRes] = await Promise.all([
        lmsApi.getStudents(),
        lmsApi.getSessions().catch(() => ({ sessions: [] })),
      ]);
      const rows = (stuRes.students ?? []).map((r, i) => normalizeStudent(r, i));
      const sesRows = sesRes.sessions ?? [];
      setStudents(rows);
      setSessions(sesRows);
      if (!sessionId && sesRows[0]?.id) setSessionId(String(sesRows[0].id));
    } catch (err) {
      setStudents([]);
      setError(err instanceof Error ? err.message : "Failed to load students");
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => { void load(); }, [load]);

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!(e.target instanceof Node) || !menuRef.current?.contains(e.target)) setMenu(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  const classOptions = useMemo(
    () => Array.from(new Set(students.map((s) => s.cls).filter(Boolean))).sort(),
    [students]
  );

  const data = useMemo(
    () =>
      students.filter(
        (s) =>
          (!klass || s.cls === klass) &&
          (!fee || s.fee === fee) &&
          (!gender || s.gender === gender)
      ),
    [students, klass, fee, gender]
  );

  const columns = useMemo<ColumnDef<Student>[]>(
    () => [
      {
        id: "select",
        enableSorting: false,
        header: ({ table }) => (
          <input
            type="checkbox"
            aria-label="Select all"
            checked={table.getIsAllPageRowsSelected()}
            onChange={table.getToggleAllPageRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            aria-label={`Select ${row.original.name}`}
            checked={row.getIsSelected()}
            onChange={(e) => {
              row.getToggleSelectedHandler()(e);
              setDrawer(e.target.checked ? row.original : null);
            }}
          />
        ),
      },
      {
        accessorKey: "name",
        header: "Student",
        cell: ({ row }) => (
          <div className="flex items-center gap-2.5">
            <Avatar student={row.original} selected={row.getIsSelected()} />
            <div>
              <p className="font-medium">{row.original.name || "—"}</p>
              <code className="text-xs text-slate-500">{row.original.id}</code>
            </div>
          </div>
        ),
      },
      { accessorKey: "cls", header: "Class", cell: ({ getValue }) => String(getValue() || "—") },
      {
        id: "bio",
        header: "Gender / Age",
        cell: ({ row }) => `${row.original.gender || "—"}${row.original.age ? `, ${row.original.age} yrs` : ""}`,
      },
      {
        accessorKey: "parent",
        header: "Guardian",
        cell: ({ row }) => (
          <div>
            <p>{row.original.parent || "—"}</p>
            <p className="text-xs text-slate-500">{row.original.phone || ""}</p>
          </div>
        ),
      },
      { accessorKey: "fee", header: "Fee", cell: ({ getValue }) => String(getValue() || "—") },
      { accessorKey: "status", header: "Status" },
      {
        id: "actions",
        header: "",
        enableSorting: false,
        cell: ({ row }) => {
          const s = row.original;
          return (
            <div className="flex justify-end gap-1">
              <button className="icon-btn" aria-label={`Edit ${s.name}`} onClick={() => setForm(s)}>
                <Pencil size={14} />
              </button>
              <div ref={menu === s.id ? menuRef : null} className="relative">
                <button className="icon-btn" aria-label="More actions" onClick={() => setMenu(menu === s.id ? null : s.id)}>
                  <MoreVertical size={14} />
                </button>
                {menu === s.id && (
                  <div className="pop min-w-36 text-ink">
                    <button className="pop-item" onClick={() => { setMenu(null); setDrawer(s); }}>View profile</button>
                    <Link className="pop-item" to={`/students/${idToSlug(s.id)}`} onClick={() => setMenu(null)}>Full profile</Link>
                    <button className="pop-item text-red-600" onClick={() => { setMenu(null); toast("Connect DELETE /api/students/:id"); }}>
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        },
      },
    ],
    [menu, toast]
  );

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter, sorting, rowSelection },
    getRowId: (r) => r.id,
    initialState: { pagination: { pageSize: 10 } },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    globalFilterFn: (row, _id, v) =>
      `${row.original.name} ${row.original.id} ${row.original.parent}`.toLowerCase().includes(String(v).toLowerCase()),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const onImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const parsed = parseCSV(await file.text()).filter((r) => r.name);
    if (!parsed.length) return toast("No valid rows found in CSV");
    toast(`Parsed ${parsed.length} rows — connect POST /api/students/import to persist`);
  };

  const activeCount = students.filter((s) => s.status === "Active").length;
  const paidCount = students.filter((s) => s.fee === "Paid").length;

  return (
    <div className="space-y-4">
      {form && (
        <StudentForm
          student={form === "new" ? null : form}
          onSave={() => {
            setForm(null);
            toast("Connect POST/PATCH /api/students to persist changes");
          }}
          onClose={() => setForm(null)}
        />
      )}

      <Breadcrumb trail={[{ label: "Students" }]} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Students</h1>
        <div className="flex flex-wrap gap-2">
          <input ref={fileRef} type="file" accept=".csv" hidden onChange={onImport} />
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
          <button className="btn btn-ghost" onClick={() => fileRef.current?.click()}><Upload size={14} /> Import</button>
          <button
            className="btn btn-ghost"
            onClick={() => downloadCSV("students.csv", table.getFilteredRowModel().rows.map((r) => r.original))}
          >
            <Download size={14} /> Export
          </button>
          <button className="btn btn-primary" onClick={() => nav("/enroll")}><UserPlus size={14} /> Enroll</button>
        </div>
      </div>

      {error && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card"><p className="text-xs text-slate-500">Total</p><p className="text-xl font-bold">{loading ? "…" : students.length}</p></div>
        <div className="card"><p className="text-xs text-slate-500">Active</p><p className="text-xl font-bold text-green-600">{loading ? "…" : activeCount}</p></div>
        <div className="card"><p className="text-xs text-slate-500">Paid</p><p className="text-xl font-bold text-brand">{loading ? "…" : paidCount}</p></div>
      </div>

      <div className="card flex flex-wrap gap-3">
        <label className="flex flex-1 min-w-48 items-center gap-2 rounded-lg border px-3 py-2">
          <Search size={14} className="text-slate-400" />
          <input className="flex-1 bg-transparent text-sm outline-none" placeholder="Search name, ID, guardian…" value={globalFilter} onChange={(e) => setGlobalFilter(e.target.value)} />
        </label>
        <select className="input" value={sessionId} onChange={(e) => setSessionId(e.target.value)}>
          <option value="">All sessions</option>
          {sessions.map((s) => <option key={String(s.id)} value={String(s.id)}>{String(s.name)} {String(s.active_term ?? "")}</option>)}
        </select>
        <select className="input" value={klass} onChange={(e) => setKlass(e.target.value)}>
          <option value="">All classes</option>
          {classOptions.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="input" value={fee} onChange={(e) => setFee(e.target.value)}>
          <option value="">All fee states</option>
          {Array.from(VALID_FEES).map((f) => <option key={f} value={f}>{f}</option>)}
        </select>
        <select className="input" value={gender} onChange={(e) => setGender(e.target.value)}>
          <option value="">All genders</option>
          {Array.from(VALID_GENDERS).map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id} className="bg-slate-50 text-left text-[11px] uppercase text-slate-500">
                  {hg.headers.map((h) => (
                    <th key={h.id} onClick={h.column.getToggleSortingHandler()} className="cursor-pointer p-3 select-none">
                      {flexRender(h.column.columnDef.header, h.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {loading && <tr><td colSpan={8} className="p-6 text-center text-slate-500">Loading…</td></tr>}
              {!loading && table.getRowModel().rows.length === 0 && (
                <tr><td colSpan={8} className="p-6 text-center text-slate-500">No students found.</td></tr>
              )}
              {!loading && table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="border-t hover:bg-slate-50">
                  {row.getVisibleCells().map((c) => (
                    <td key={c.id} className="p-3 align-middle">{flexRender(c.column.columnDef.cell, c.getContext())}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t p-3 text-xs text-slate-500">
          <span>{table.getFilteredRowModel().rows.length} records</span>
          <div className="flex gap-2">
            <button className="btn btn-ghost" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}>Prev</button>
            <button className="btn btn-ghost" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}>Next</button>
          </div>
        </div>
      </div>

      {drawer && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setDrawer(null)} />
          <ProfileDrawer student={drawer} onClose={() => setDrawer(null)} />
        </>
      )}
    </div>
  );
}