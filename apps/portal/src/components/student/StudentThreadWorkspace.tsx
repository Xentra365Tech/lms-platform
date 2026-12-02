import { useState } from "react";
import {
  Search,
  ShieldCheck,
  FileText,
  Download,
  Phone,
  FolderOpen,
  MoreVertical,
  Paperclip,
  Smile,
  Lock,
  Send,
  Megaphone,
} from "lucide-react";

export interface StudentMessageEntry {
  id: string;
  senderName: string;
  senderRole: string;
  timestamp: string;
  isStudent: boolean;
  body: string;
  attachment?: {
    filename: string;
    meta: string;
  };
}

export interface StudentFacultyThread {
  id: string;
  initials: string;
  name: string;
  badge: string;
  department: string;
  timeLabel: string;
  preview: string;
  unread?: boolean;
  isUrgentCircular?: boolean;
  messages: StudentMessageEntry[];
}

export interface FacultyDirectoryEntry {
  subject: string;
  teacher: string;
}

interface StudentThreadWorkspaceProps {
  threads: StudentFacultyThread[];
  facultyDirectory: FacultyDirectoryEntry[];
  onDownloadAttachment?: (filename: string) => void;
  onSendMessage?: (threadId: string, text: string) => void;
}

const QUICK_TEMPLATES = [
  "Lab Deadline Query",
  "CA Score Clarification",
  "Request Study Material",
  "Absence Note",
];

export default function StudentThreadWorkspace({
  threads,
  facultyDirectory,
  onDownloadAttachment,
  onSendMessage,
}: StudentThreadWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<"teachers" | "bulletins">("teachers");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(threads[0]?.id ?? "");
  const [draft, setDraft] = useState("");

  const filteredThreads = threads.filter((item) => {
    const matchesTab =
      activeTab === "teachers" ? !item.isUrgentCircular : Boolean(item.isUrgentCircular);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.badge.toLowerCase().includes(q) ||
      item.preview.toLowerCase().includes(q);
    return matchesTab && matchesQuery;
  });

  const activeThread =
    threads.find((t) => t.id === selectedId) ?? filteredThreads[0] ?? threads[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !activeThread) return;
    onSendMessage?.(activeThread.id, text);
    setDraft("");
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Left Column: Search, Tabs, Thread List, Audit Box, Faculty Directory */}
      <div className="space-y-4 lg:col-span-5">
        <div className="rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-center gap-2 rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-2 text-sm text-[#757575]">
            <Search className="h-4 w-4 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search teachers, subjects, or circulars..."
              className="w-full bg-transparent text-xs text-[#2D2D2D] outline-none placeholder:text-[#757575]"
            />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-lg bg-[#F8F9FC] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("teachers")}
              className={`rounded-md py-1.5 text-[11px] font-semibold uppercase tracking-wide transition ${
                activeTab === "teachers"
                  ? "bg-white text-[#3F01AD] shadow-xs"
                  : "text-[#615E83] hover:text-[#2D2D2D]"
              }`}
            >
              TEACHER CHATS ({threads.filter((t) => !t.isUrgentCircular).length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("bulletins")}
              className={`rounded-md py-1.5 text-[11px] font-semibold uppercase tracking-wide transition ${
                activeTab === "bulletins"
                  ? "bg-white text-[#3F01AD] shadow-xs"
                  : "text-[#615E83] hover:text-[#2D2D2D]"
              }`}
            >
              BULLETINS ({threads.filter((t) => t.isUrgentCircular).length})
            </button>
          </div>

          <div className="mt-3 space-y-2">
            {filteredThreads.map((item) => {
              const isSelected = activeThread?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition ${
                    isSelected
                      ? "border-[#BD4FFC]/40 bg-[#F5EEFF]"
                      : "border-transparent bg-white hover:border-[#E5E5EF] hover:bg-[#F8F9FC]"
                  }`}
                >
                  {item.isUrgentCircular ? (
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#101828] text-white">
                      <Megaphone className="h-4 w-4" />
                    </span>
                  ) : (
                    <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-[#1D2939] text-xs font-bold text-white">
                      {item.initials}
                      <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-white bg-[#2E7D32]" />
                    </span>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-bold text-[#2D2D2D]">{item.name}</p>
                      <span
                        className={`shrink-0 text-[10px] font-medium ${
                          isSelected ? "text-[#BD4FFC]" : "text-[#757575]"
                        }`}
                      >
                        {item.timeLabel}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                          item.isUrgentCircular
                            ? "bg-[#FEE4E2] text-[#B42318]"
                            : "bg-[#F0E5FC] text-[#3F01AD]"
                        }`}
                      >
                        {item.badge}
                      </span>
                      <span className="truncate text-[10px] text-[#757575]">
                        {item.department}
                      </span>
                    </div>

                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-[#615E83]">
                      {item.preview}
                    </p>
                  </div>

                  {item.unread && (
                    <span className="mt-4 size-2 shrink-0 rounded-full bg-[#BD4FFC]" />
                  )}
                </button>
              );
            })}

            {filteredThreads.length === 0 && (
              <p className="py-6 text-center text-xs text-[#757575]">
                No matching teacher updates or bulletins.
              </p>
            )}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3F01AD]" />
            <p className="text-[10px] font-medium uppercase leading-relaxed tracking-wide text-[#615E83]">
              ENCRYPTED &amp; AUDITED UNDER INSTITUTIONAL SAFEGUARDING &amp; NDPR STUDENT DATA
              GUIDELINES.
            </p>
          </div>
        </div>

        {/* Assigned Faculty Directory Card */}
        <div className="rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[11px] font-bold uppercase tracking-wide text-[#757575]">
              ASSIGNED FACULTY DIRECTORY
            </h3>
            <span className="text-xs font-semibold text-[#BD4FFC]">
              View All {facultyDirectory.length}
            </span>
          </div>

          <div className="divide-y divide-[#E5E5EF]">
            {facultyDirectory.map((entry) => (
              <div
                key={`${entry.subject}-${entry.teacher}`}
                className="flex items-center justify-between py-2 text-xs"
              >
                <span className="font-medium text-[#2D2D2D]">{entry.subject}</span>
                <span className="text-[#615E83]">{entry.teacher}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Active Thread, Logged Notice, Messages, Attachment, Composer */}
      <div className="flex flex-col rounded-lg border border-[#E5E5EF] bg-white shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-7">
        {activeThread && (
          <>
            {/* Thread Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EF] p-4">
              <div className="flex items-center gap-3">
                <span className="relative grid size-11 place-items-center rounded-full bg-[#1D2939] text-sm font-bold text-white">
                  {activeThread.initials}
                  <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-white bg-[#2E7D32]" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#2D2D2D]">{activeThread.name}</h2>
                  <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[10px] font-semibold text-[#3F01AD]">
                      {activeThread.badge}
                    </span>
                    <span className="text-xs text-[#757575]">{activeThread.department}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3 py-1.5 text-xs font-medium text-[#2D2D2D] hover:border-[#BD4FFC]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#3F01AD]" />
                  Academic Desk
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3 py-1.5 text-xs font-medium text-[#2D2D2D] hover:border-[#BD4FFC]"
                >
                  <FolderOpen className="h-3.5 w-3.5 text-[#615E83]" />
                  Subject Notes
                </button>
                <button
                  type="button"
                  aria-label="More options"
                  className="grid size-8 place-items-center rounded-lg border border-[#E5E5EF] text-[#615E83] hover:text-[#2D2D2D]"
                >
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Thread Body */}
            <div className="flex-1 space-y-4 bg-[#FAFBFD] p-4 sm:p-5">
              <div className="mx-auto flex max-w-lg items-center gap-2 rounded-lg border border-[#E5E5EF] bg-[#F5EEFF]/70 px-3.5 py-2 text-[11px] text-[#615E83]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#3F01AD]" />
                <span>
                  Official Institutional Academic Channel — All messages are logged for student
                  welfare, safeguarding, and academic governance.
                </span>
              </div>

              <div className="flex justify-center">
                <span className="rounded-full bg-[#EBF1FF] px-3.5 py-1 text-[11px] font-medium text-[#3F01AD]">
                  Today • Term 3 Active Session
                </span>
              </div>

              <div className="space-y-4">
                {activeThread.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.isStudent ? "items-end" : "items-start"}`}
                  >
                    <p className="mb-1 text-[11px] text-[#757575]">
                      <span className="font-semibold text-[#2D2D2D]">
                        {msg.senderName} ({msg.senderRole})
                      </span>{" "}
                      • {msg.timestamp}
                    </p>

                    <div
                      className={`max-w-xl rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-xs ${
                        msg.isStudent
                          ? "rounded-br-sm bg-[#BD4FFC] text-white"
                          : "rounded-bl-sm border border-[#E5E5EF] bg-white text-[#2D2D2D]"
                      }`}
                    >
                      <p>{msg.body}</p>

                      {msg.attachment && (
                        <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#E5E5EF] bg-[#F8F9FC] p-3 text-[#2D2D2D]">
                          <div className="flex items-center gap-2.5">
                            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#FEE4E2] text-[#B42318]">
                              <FileText className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-[#2D2D2D]">
                                {msg.attachment.filename}
                              </p>
                              <p className="text-[11px] text-[#757575]">{msg.attachment.meta}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onDownloadAttachment?.(msg.attachment!.filename)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#E5E5EF] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#3F01AD] hover:border-[#BD4FFC]"
                          >
                            <Download className="h-3.5 w-3.5" />
                            Download
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Templates & Composer */}
            <form onSubmit={handleSend} className="border-t border-[#E5E5EF] bg-white p-4">
              <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[10px] font-bold uppercase tracking-wide text-[#757575]">
                  QUICK TEMPLATES:
                </span>
                {QUICK_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl}
                    type="button"
                    onClick={() => setDraft(`Hello ${activeThread.name}, regarding ${tpl}: `)}
                    className="rounded-full border border-[#E5E5EF] bg-[#F8F9FC] px-2.5 py-1 text-[11px] font-medium text-[#2D2D2D] hover:border-[#BD4FFC] hover:text-[#3F01AD]"
                  >
                    {tpl}
                  </button>
                ))}
              </div>

              <textarea
                rows={2}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Type a message to ${activeThread.name} regarding coursework or class updates...`}
                className="w-full resize-none rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3 text-xs text-[#2D2D2D] outline-none focus:border-[#BD4FFC]"
              />

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3 text-[#757575]">
                  <Paperclip className="h-4 w-4" />
                  <Smile className="h-4 w-4" />
                  <span className="inline-flex items-center gap-1 rounded bg-[#F8F9FC] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#615E83]">
                    <Lock className="h-3 w-3 text-[#3F01AD]" />
                    SAFELISTED STUDENT ACCOUNT ACTIVE
                  </span>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
                >
                  Send Message
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}