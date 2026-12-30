import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Printer, RefreshCw } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";
import { downloadCSV } from "../../utils.ts";

type Row = Record<string, unknown>;
type DocType = "id" | "transfer" | "transcripts" | "testimonials";

const DOC_TYPES: Array<{ key: DocType; label: string }> = [
  { key: "id", label: "ID Card" },
  { key: "transfer", label: "Transfer Certificate" },
  { key: "transcripts", label: "Academic Transcript" },
  { key: "testimonials", label: "Testimonial / Award" },
];

export default function DocumentBuilder() {
  const toast = useToast();
  const [students, setStudents] = useState<Row[]>([]);
  const [classes, setClasses] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [docType, setDocType] = useState<DocType>("id");
  const [classFilter, setClassFilter] = useState("");
  const [idx, setIdx] = useState(0);
  const [issueDate, setIssueDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [signatory, setSignatory] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [sRes, cRes] = await Promise.all([
        lmsApi.getStudents().catch(() => ({ students: [] })),
        lmsApi.getClasses().catch(() => ({ classes: [] })),
      ]);
      setStudents(sRes.students ?? []);
      setClasses(cRes.classes ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load students");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const filtered = useMemo(
    () =>
      students.filter((s) => {
        if (!classFilter) return true;
        return String(s.current_class_id ?? s.class_id ?? s.class_name ?? "") === classFilter;
      }),
    [students, classFilter]
  );

  const current = filtered[idx] ?? null;

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Document Builder" }]} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Document & Certificate Builder</h1>
        <div className="flex gap-2">
          <button className="btn btn-ghost" onClick={() => void load()}><RefreshCw size={14} /> Refresh</button>
          <button
            className="btn btn-ghost"
            disabled={!filtered.length}
            onClick={() => downloadCSV("document-batch.csv", filtered as unknown as Parameters<typeof downloadCSV>[1])}
          >
            <Download size={14} /> Export CSV
          </button>
          <button className="btn btn-primary" disabled={!current} onClick={() => window.print()}>
            <Printer size={14} /> Print
          </button>
        </div>
      </div>

      {error && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div>}

      <div className="flex flex-wrap gap-2">
        {DOC_TYPES.map((t) => (
          <button
            key={t.key}
            onClick={() => setDocType(t.key)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${docType === t.key ? "bg-brand text-white" : "bg-slate-100 text-slate-700"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[320px_1fr]">
        <aside className="card space-y-3">
          <select className="input w-full text-sm" value={classFilter} onChange={(e) => { setClassFilter(e.target.value); setIdx(0); }}>
            <option value="">All classes</option>
            {classes.map((c) => <option key={String(c.id)} value={String(c.id)}>{String(c.name)}</option>)}
          </select>
          <input type="date" className="input w-full text-sm" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
          <input type="text" className="input w-full text-sm" placeholder="Valid until (optional)" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} />
          <input type="text" className="input w-full text-sm" placeholder="Authorizing officer" value={signatory} onChange={(e) => setSignatory(e.target.value)} />
          <button
            className="btn btn-primary w-full justify-center"
            disabled={!filtered.length}
            onClick={() => toast(`Queued ${filtered.length} documents — connect POST /api/documents/render`)}
          >
            Render Batch ({filtered.length})
          </button>
        </aside>

        <section className="card flex flex-col items-center justify-between gap-4">
          {loading ? (
            <p className="py-12 text-sm text-slate-500">Loading students…</p>
          ) : !current ? (
            <p className="py-12 text-sm text-slate-500">No students found for this filter.</p>
          ) : (
            <div className="w-full max-w-md rounded-xl border-2 border-slate-200 bg-white p-6 text-sm shadow-sm space-y-2">
              <p className="text-xs font-semibold uppercase text-brand">{DOC_TYPES.find((t) => t.key === docType)?.label}</p>
              <p className="text-lg font-bold">{String(current.full_name ?? current.name ?? "")}</p>
              <p className="text-xs text-slate-500">ID: {String(current.admission_no ?? current.admission_number ?? current.id ?? "")}</p>
              {Boolean(current.class_name) && <p className="text-xs text-slate-500">Class: {String(current.class_name)}</p>}
              {issueDate && <p className="text-xs text-slate-500">Issued: {issueDate}</p>}
              {expiryDate && <p className="text-xs text-slate-500">Valid until: {expiryDate}</p>}
              {signatory && <p className="pt-4 text-xs font-semibold border-t">Signed: {signatory}</p>}
            </div>
          )}

          <div className="flex w-full items-center justify-between border-t pt-3 text-xs">
            <button className="btn btn-ghost" disabled={idx <= 0} onClick={() => setIdx((i) => Math.max(0, i - 1))}>
              <ChevronLeft size={14} /> Prev
            </button>
            <span className="text-slate-500">{filtered.length ? `${idx + 1} / ${filtered.length}` : "0 / 0"}</span>
            <button className="btn btn-ghost" disabled={idx >= filtered.length - 1} onClick={() => setIdx((i) => i + 1)}>
              Next <ChevronRight size={14} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}