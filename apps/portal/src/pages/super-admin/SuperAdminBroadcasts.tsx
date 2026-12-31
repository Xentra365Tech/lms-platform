import { useCallback, useEffect, useState } from "react";
import { Megaphone, RefreshCw, Send } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import { lmsApi } from "../../lib/lms.ts";

type AnnouncementRow = Record<string, unknown>;

export default function SuperAdminBroadcasts() {
  const toast = useToast();
  const [broadcasts, setBroadcasts] = useState<AnnouncementRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [title, setTitle] = useState("");
  const [targetRole, setTargetRole] = useState("SCHOOL_ADMIN");
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await lmsApi.getAnnouncements().catch(() => ({ announcements: [] }));
      setBroadcasts(res.announcements ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) {
      toast("Enter both a headline and broadcast message.");
      return;
    }
    setSubmitting(true);
    try {
      await lmsApi.createAnnouncement({
        title: title.trim(),
        body: message.trim(),
        target_role: targetRole === "ALL" ? null : targetRole,
        channels: ["portal"],
        publish_now: true,
      });
      setTitle("");
      setMessage("");
      toast("Platform announcement published");
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Failed to publish announcement");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Super Admin Control", to: "/super-admin" },
          { label: "Platform Broadcasts" },
        ]}
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            Global Platform Broadcasts &amp; Notices
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Publish live announcements persisted via <code>POST /api/announcements</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <form
          onSubmit={(e) => void handlePublish(e)}
          className="space-y-4 rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-5"
        >
          <div className="flex items-center gap-2 border-b border-[#E5E5EF] pb-3">
            <Megaphone className="h-4 w-4 text-[#BD4FFC]" />
            <h2 className="text-base font-bold text-[#2D2D2D]">Compose Notice</h2>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2D2D2D]">Headline</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Scheduled Maintenance Window"
              className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2D2D2D]">Target Role</label>
            <select
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-2.5 py-2 text-xs text-[#2D2D2D] outline-none"
            >
              <option value="SCHOOL_ADMIN">All School Admins</option>
              <option value="TEACHER">Teachers</option>
              <option value="STUDENT">Students</option>
              <option value="ALL">All Users</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2D2D2D]">Message</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write clear guidance for recipients..."
              className="mt-1.5 w-full resize-none rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#BD4FFC] py-2.5 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-60"
          >
            <Send className="h-3.5 w-3.5" />
            {submitting ? "Publishing…" : "Publish Platform Broadcast"}
          </button>
        </form>

        <div className="space-y-3 rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-7">
          <h2 className="text-base font-bold text-[#2D2D2D]">
            Published Announcements ({broadcasts.length})
          </h2>

          <div className="space-y-3">
            {loading ? (
              <p className="text-xs text-[#757575]">Loading announcements…</p>
            ) : !broadcasts.length ? (
              <p className="text-xs text-[#757575]">No announcements published yet.</p>
            ) : (
              broadcasts.map((item, idx) => (
                <div
                  key={String(item.id ?? idx)}
                  className="rounded-lg border border-[#E5E5EF] bg-[#FAFBFD] p-4 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[10px] font-semibold text-[#615E83]">
                      {String(item.target_role ?? "All Users")}
                    </span>
                    <span className="text-[11px] text-[#757575]">
                      {item.published_at
                        ? new Date(String(item.published_at)).toLocaleString("en-GB")
                        : "Draft"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-[#2D2D2D]">
                    {String(item.title ?? "")}
                  </p>
                  <p className="mt-1 leading-relaxed text-[#615E83]">
                    {String(item.body ?? "")}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}