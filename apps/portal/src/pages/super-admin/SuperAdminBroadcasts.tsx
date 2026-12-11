import { useState } from "react";
import { Megaphone, Send } from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";
import {
  useSuperAdmin,
  type PlatformBroadcastItem,
} from "../../context/SuperAdminContext.tsx";

export default function SuperAdminBroadcasts() {
  const toast = useToast();
  const { broadcasts, publishBroadcast } = useSuperAdmin();

  const [title, setTitle] = useState("");
  const [audience, setAudience] =
    useState<PlatformBroadcastItem["audience"]>("All School Admins");
  const [severity, setSeverity] =
    useState<PlatformBroadcastItem["severity"]>("Info");
  const [message, setMessage] = useState("");

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) {
      toast("Enter both a headline and broadcast message.");
      return;
    }
    publishBroadcast(title.trim(), audience, severity, message.trim());
    setTitle("");
    setMessage("");
    toast("Platform announcement published to target school admins");
  };

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Super Admin Control", to: "/super-admin" },
          { label: "Platform Broadcasts" },
        ]}
      />

      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-[#2D2D2D]">
          Global Platform Broadcasts &amp; Notices
        </h1>
        <p className="mt-1 text-xs leading-relaxed text-[#757575]">
          Send release notes, scheduled maintenance notices, and term-start advisories directly
          to School Admins across tenants.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <form
          onSubmit={handlePublish}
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
              placeholder="e.g., Term 3 Broadsheet Export Upgrade"
              className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#2D2D2D]">Audience</label>
              <select
                value={audience}
                onChange={(e) =>
                  setAudience(e.target.value as PlatformBroadcastItem["audience"])
                }
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-2.5 py-2 text-xs text-[#2D2D2D] outline-none"
              >
                <option value="All School Admins">All School Admins</option>
                <option value="Trial Schools Only">Trial Schools Only</option>
                <option value="Enterprise Tier">Enterprise Tier</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2D2D2D]">Severity</label>
              <select
                value={severity}
                onChange={(e) =>
                  setSeverity(e.target.value as PlatformBroadcastItem["severity"])
                }
                className="mt-1.5 w-full rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-2.5 py-2 text-xs text-[#2D2D2D] outline-none"
              >
                <option value="Info">Info</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2D2D2D]">Message</label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write clear guidance for school administrators..."
              className="mt-1.5 w-full resize-none rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#BD4FFC] py-2.5 text-xs font-semibold text-white hover:opacity-95"
          >
            <Send className="h-3.5 w-3.5" />
            Publish Platform Broadcast
          </button>
        </form>

        <div className="space-y-3 rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-7">
          <h2 className="text-base font-bold text-[#2D2D2D]">
            Published Announcements ({broadcasts.length})
          </h2>

          <div className="space-y-3">
            {broadcasts.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-[#E5E5EF] bg-[#FAFBFD] p-4 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[10px] font-bold text-[#3F01AD]">
                      {item.severity}
                    </span>
                    <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[10px] font-semibold text-[#615E83]">
                      {item.audience}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#757575]">{item.publishedAt}</span>
                </div>
                <p className="mt-2 text-sm font-bold text-[#2D2D2D]">{item.title}</p>
                <p className="mt-1 leading-relaxed text-[#615E83]">{item.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}