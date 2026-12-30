import { Fragment, useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw, Search, ChevronDown, Send } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type Channel = "portal" | "email" | "sms";

interface BroadcastRow {
  id: string;
  title: string;
  audience: string;
  channels: Channel[];
  date: string;
  body: string;
}

export default function BroadcastAnnouncements() {
  const toast = useToast();
  const [rows, setRows] = useState<BroadcastRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [q, setQ] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [channels, setChannels] = useState<Record<Channel, boolean>>({ portal: true, email: false, sms: false });
  const [publishNow, setPublishNow] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await lmsApi.getAnnouncements();
      setRows(
        (res.announcements ?? []).map((r, i) => ({
          id: String(r.id ?? i),
          title: String(r.title ?? r.subject ?? ""),
          audience: String(r.target_role ?? r.audience ?? ""),
          channels: Array.isArray(r.channels)
            ? r.channels.map((c) => String(c).toLowerCase()).filter((c): c is Channel => c === "portal" || c === "email" || c === "sms")
            : [],
          date: r.published_at || r.created_at
            ? new Date(String(r.published_at ?? r.created_at)).toLocaleString()
            : "",
          body: String(r.body ?? r.message ?? ""),
        }))
      );
    } catch (err) {
      setRows([]);
      setError(err instanceof Error ? err.message : "Failed to load announcements");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const filtered = useMemo(
    () =>
      rows.filter((r) =>
        !q || `${r.title} ${r.audience} ${r.body}`.toLowerCase().includes(q.toLowerCase())
      ),
    [rows, q]
  );

  const send = async () => {
    if (!title.trim() || !body.trim()) return toast("Enter a title and message");
    const selectedChannels = (Object.entries(channels) as Array<[Channel, boolean]>)
      .filter(([, on]) => on)
      .map(([k]) => k);
    if (!selectedChannels.length) return toast("Select at least one channel");

    setSaving(true);
    try {
      await lmsApi.createAnnouncement({
        title: title.trim(),
        body: body.trim(),
        target_role: targetRole.trim() || null,
        channels: selectedChannels,
        publish_now: publishNow,
      });
      setTitle("");
      setBody("");
      setTargetRole("");
      toast(publishNow ? "Announcement published" : "Announcement saved as draft");
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to save announcement");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <Breadcrumb trail={[{ label: "Broadcast & Announcements" }]} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Broadcast & Announcements</h1>
        <button className="btn btn-ghost" onClick={() => void load()}>
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <section className="card overflow-hidden p-0">
          <div className="flex items-center gap-3 border-b p-3">
            <label className="flex flex-1 items-center gap-2 rounded-lg border px-2.5 py-1.5">
              <Search size={14} className="text-slate-400" />
              <input className="flex-1 bg-transparent text-sm outline-none" placeholder="Search announcements…" value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
            <span className="text-xs text-slate-500">{filtered.length}</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 text-left text-[11px] uppercase text-slate-500">
                  <th className="p-3">Title</th>
                  <th className="p-3">Audience</th>
                  <th className="p-3">Channels</th>
                  <th className="p-3">Date</th>
                  <th className="p-3" />
                </tr>
              </thead>
              <tbody>
                {loading && <tr><td colSpan={5} className="p-6 text-center text-slate-500">Loading…</td></tr>}
                {!loading && !filtered.length && <tr><td colSpan={5} className="p-6 text-center text-slate-500">No announcements yet.</td></tr>}
                {!loading && filtered.map((r) => (
                  <Fragment key={r.id}>
                    <tr className="border-t hover:bg-slate-50">
                      <td className="p-3 font-medium">{r.title}</td>
                      <td className="p-3 text-xs">{r.audience || "—"}</td>
                      <td className="p-3 text-xs capitalize">{r.channels.join(", ") || "—"}</td>
                      <td className="p-3 text-xs text-slate-500">{r.date || "Draft"}</td>
                      <td className="p-3">
                        <button className="icon-btn" onClick={() => setExpandedId((cur) => (cur === r.id ? null : r.id))}>
                          <ChevronDown size={14} />
                        </button>
                      </td>
                    </tr>
                    {expandedId === r.id && (
                      <tr className="bg-slate-50">
                        <td colSpan={5} className="p-3 text-xs text-slate-600">{r.body}</td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="card flex h-fit flex-col gap-3">
          <h2 className="font-semibold">Compose Announcement</h2>
          <input className="input w-full text-sm" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input className="input w-full text-sm" placeholder="Target audience / role (optional)" value={targetRole} onChange={(e) => setTargetRole(e.target.value)} />
          <div className="flex flex-wrap gap-2 text-xs">
            {(["portal", "email", "sms"] as const).map((k) => (
              <label key={k} className="flex cursor-pointer items-center gap-1.5 rounded border px-2.5 py-1.5 capitalize">
                <input type="checkbox" checked={channels[k]} onChange={() => setChannels((prev) => ({ ...prev, [k]: !prev[k] }))} />
                {k}
              </label>
            ))}
          </div>
          <textarea rows={5} className="input w-full text-sm" placeholder="Message body…" value={body} onChange={(e) => setBody(e.target.value)} />
          <label className="flex items-center gap-2 text-xs">
            <input type="checkbox" checked={publishNow} onChange={(e) => setPublishNow(e.target.checked)} />
            Publish immediately
          </label>
          <button className="btn btn-primary justify-center disabled:opacity-50" disabled={saving} onClick={() => void send()}>
            <Send size={14} /> {saving ? "Sending…" : publishNow ? "Dispatch" : "Save Draft"}
          </button>
        </aside>
      </div>
    </div>
  );
}