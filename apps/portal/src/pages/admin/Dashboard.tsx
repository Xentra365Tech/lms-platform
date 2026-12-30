import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Download, Wallet, GraduationCap, ListChecks, UserPlus, FileText, Megaphone, TrendingUp, RefreshCw } from "lucide-react";
import StatCard from "../../components/StatCard.tsx";
import Badge from "../../components/Badge.tsx";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { TermFeeIcon, StaffRosterIcon } from "../../components/icons.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { downloadCSV } from "../../utils.ts";
import { lmsApi } from "../../lib/lms.ts";

type Row = Record<string, unknown>;
const num = (v: unknown) => Number(v) || 0;
const naira = (n: number) => `₦${Math.max(0, n).toLocaleString("en-NG", { maximumFractionDigits: 0 })}`;

const quickOps = [
  { label: "New Student", to: "/students", icon: UserPlus },
  { label: "Issue Invoice", to: "/invoices", icon: FileText },
  { label: "Broadcast", to: "/broadcast", icon: Megaphone },
  { label: "Promotion", to: "/enrollment", icon: TrendingUp },
];

export default function Dashboard() {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [students, setStudents] = useState<Row[]>([]);
  const [invoices, setInvoices] = useState<Row[]>([]);
  const [classes, setClasses] = useState<Row[]>([]);
  const [sessions, setSessions] = useState<Row[]>([]);
  const [announcements, setAnnouncements] = useState<Row[]>([]);
  const [attendance, setAttendance] = useState<Row[]>([]);
  const [chartMode, setChartMode] = useState<"class" | "status">("class");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [sRes, iRes, cRes, sesRes, aRes, attRes] = await Promise.all([
        lmsApi.getStudents().catch(() => ({ students: [] })),
        lmsApi.getInvoices().catch(() => ({ invoices: [] })),
        lmsApi.getClasses().catch(() => ({ classes: [] })),
        lmsApi.getSessions().catch(() => ({ sessions: [] })),
        lmsApi.getAnnouncements().catch(() => ({ announcements: [] })),
        lmsApi.getAttendance().catch(() => ({ records: [] })),
      ]);
      setStudents(sRes.students ?? []);
      setInvoices(iRes.invoices ?? []);
      setClasses(cRes.classes ?? []);
      setSessions(sesRes.sessions ?? []);
      setAnnouncements(aRes.announcements ?? []);
      setAttendance(attRes.records ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const { collectedTotal, outstandingTotal } = useMemo(() => {
    let collected = 0;
    let outstanding = 0;
    for (const inv of invoices) {
      const amt = num(inv.total_amount ?? inv.amount);
      const paid = num(inv.amount_paid ?? (String(inv.status).toLowerCase() === "paid" ? amt : 0));
      collected += paid;
      outstanding += Math.max(0, amt - paid);
    }
    return { collectedTotal: collected, outstandingTotal: outstanding };
  }, [invoices]);

  const chartData = useMemo(() => {
    if (chartMode === "status") {
      const map = new Map<string, number>();
      for (const inv of invoices) {
        const k = String(inv.status || "pending");
        map.set(k, (map.get(k) ?? 0) + num(inv.total_amount ?? inv.amount));
      }
      return Array.from(map, ([name, amount]) => ({ name, amount }));
    }

    const stuClass = new Map(students.map((s) => [String(s.id ?? ""), String(s.current_class_id ?? "")]));
    const byClass = new Map<string, { name: string; collected: number; outstanding: number }>();
    for (const c of classes) {
      const id = String(c.id ?? "");
      if (id) byClass.set(id, { name: String(c.name ?? id), collected: 0, outstanding: 0 });
    }
    for (const inv of invoices) {
      const cid = String(inv.class_id ?? stuClass.get(String(inv.student_id ?? "")) ?? "");
      const bucket = byClass.get(cid) ?? { name: cid || "Unassigned", collected: 0, outstanding: 0 };
      const amt = num(inv.total_amount ?? inv.amount);
      const paid = num(inv.amount_paid ?? (String(inv.status).toLowerCase() === "paid" ? amt : 0));
      bucket.collected += paid;
      bucket.outstanding += Math.max(0, amt - paid);
      byClass.set(cid, bucket);
    }
    return Array.from(byClass.values());
  }, [chartMode, invoices, classes, students]);

  const attendanceCounts = useMemo(() => {
    let present = 0;
    let absent = 0;
    for (const r of attendance) {
      const st = String(r.status ?? "").toLowerCase();
      if (st === "present" || st === "late" || st === "excused") present += 1;
      else if (st === "absent") absent += 1;
    }
    return { present, absent };
  }, [attendance]);

  const currentSession = useMemo(
    () => sessions.find((s) => s.is_current) ?? sessions[0] ?? null,
    [sessions]
  );

  const exportLedger = () => {
    downloadCSV("daily-ledger.csv", [
      { metric: "Students", value: students.length },
      { metric: "Classes", value: classes.length },
      { metric: "Invoices", value: invoices.length },
      { metric: "Collected", value: collectedTotal },
      { metric: "Outstanding", value: outstandingTotal },
    ]);
    toast("Ledger exported");
  };

  const pieData = [
    { name: "Present", value: attendanceCounts.present, color: "#4f46e5" },
    { name: "Absent", value: attendanceCounts.absent, color: "#e11d48" },
  ].filter((d) => d.value > 0);

  return (
    <div className="space-y-5">
      <Breadcrumb trail={[{ label: "Overview" }]} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold">Dashboard</h1>
          {currentSession && (
            <Badge tone="purple">
              {String(currentSession.name ?? "")} {String(currentSession.active_term ?? "")}
            </Badge>
          )}
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
          <button className="btn btn-ghost" onClick={() => window.print()}><Download size={14} /> Print</button>
          <button className="btn btn-primary" onClick={exportLedger}><Wallet size={14} /> Export Ledger</button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Students" value={loading ? "…" : String(students.length)} icon={GraduationCap} />
        <StatCard label="Collected" value={loading ? "…" : naira(collectedTotal)} icon={TermFeeIcon} />
        <StatCard label="Classes" value={loading ? "…" : String(classes.length)} icon={ListChecks} />
        <StatCard label="Invoices" value={loading ? "…" : String(invoices.length)} icon={StaffRosterIcon} />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-5">
          <section className="card">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold">Fee Breakdown</h2>
              <div className="flex gap-1 rounded-lg bg-slate-100 p-1 text-xs">
                <button className={`rounded px-2.5 py-1 ${chartMode === "class" ? "bg-white font-semibold" : ""}`} onClick={() => setChartMode("class")}>By Class</button>
                <button className={`rounded px-2.5 py-1 ${chartMode === "status" ? "bg-white font-semibold" : ""}`} onClick={() => setChartMode("status")}>By Status</button>
              </div>
            </div>
            {chartData.length === 0 ? (
              <p className="py-10 text-center text-sm text-slate-500">No invoice data yet.</p>
            ) : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid vertical={false} strokeDasharray="4 4" />
                    <XAxis dataKey="name" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    {chartMode === "class" ? (
                      <>
                        <Bar dataKey="collected" name="Collected" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="outstanding" name="Outstanding" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                      </>
                    ) : (
                      <Bar dataKey="amount" name="Amount" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                    )}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </section>

          <section className="card">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold">Attendance</h2>
              <Link to="/students" className="link text-xs">Students →</Link>
            </div>
            {pieData.length === 0 ? (
              <p className="text-sm text-slate-500">No attendance records yet ({students.length} students).</p>
            ) : (
              <div className="flex flex-wrap items-center gap-6">
                <div className="size-36">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} dataKey="value" innerRadius={38} outerRadius={58} stroke="none">
                        {pieData.map((d) => <Cell key={d.name} fill={d.color} />)}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-1 text-sm">
                  {pieData.map((d) => <p key={d.name}>{d.name}: <b>{d.value}</b></p>)}
                  <p className="text-slate-500">Enrolled: <b>{students.length}</b></p>
                </div>
              </div>
            )}
          </section>
        </div>

        <aside className="flex min-w-0 flex-col gap-5">
          <section className="card">
            <h2 className="mb-3 font-semibold">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2.5">
              {quickOps.map(({ label, to, icon: Icon }) => (
                <Link key={label} to={to} className="flex flex-col gap-1 rounded-xl bg-slate-50 p-3 hover:bg-indigo-50">
                  <Icon size={16} className="text-brand" />
                  <span className="text-xs font-semibold">{label}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="card">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-semibold">Announcements</h2>
              <Link className="link text-xs" to="/broadcast">All ({announcements.length})</Link>
            </div>
            {announcements.length === 0 ? (
              <p className="text-sm text-slate-500">No announcements yet.</p>
            ) : (
              <ul className="space-y-3">
                {announcements.slice(0, 5).map((a, i) => (
                  <li key={String(a.id ?? i)} className="rounded-lg bg-slate-50 p-2.5">
                    <p className="text-sm font-medium">{String(a.title ?? a.subject ?? "")}</p>
                    {Boolean(a.target_role ?? a.audience) && (
                      <p className="text-xs text-slate-500">{String(a.target_role ?? a.audience)}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}