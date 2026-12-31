import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Info } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";

export default function ContactPage() {
  const { content } = useSiteContent();
  const { schoolInfo } = content;
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-5 py-12">
      <div>
        <p className="text-[11px] font-semibold text-slate-400">
          <Link to="/" className="hover:text-[#881337]">
            Home
          </Link>{" "}
          / Contact
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
          Contact {schoolInfo.shortName}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Reach our Admissions Office, Bursary, or Head of School&apos;s
          Secretariat in {schoolInfo.location}.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5">
          <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 text-xs">
            <div className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 text-[#881337]" />
              <div>
                <p className="font-bold text-slate-900">Campus Address</p>
                <p className="text-slate-500">{schoolInfo.address}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone size={16} className="mt-0.5 text-[#881337]" />
              <div>
                <p className="font-bold text-slate-900">Phone Numbers</p>
                <p className="text-slate-500">
                  <a
                    href={`tel:${schoolInfo.admissionsPhone.replace(/\s+/g, "")}`}
                    className="hover:text-[#881337]"
                  >
                    {schoolInfo.admissionsPhone} (Admissions)
                  </a>
                </p>
                <p className="text-slate-500">
                  <a
                    href={`tel:${schoolInfo.frontDeskPhone.replace(/\s+/g, "")}`}
                    className="hover:text-[#881337]"
                  >
                    {schoolInfo.frontDeskPhone} (Front Desk)
                  </a>
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail size={16} className="mt-0.5 text-[#881337]" />
              <div>
                <p className="font-bold text-slate-900">Email</p>
                <p className="text-slate-500">
                  <a
                    href={`mailto:${schoolInfo.admissionsEmail}`}
                    className="break-all hover:text-[#881337]"
                  >
                    {schoolInfo.admissionsEmail}
                  </a>
                </p>
                <p className="text-slate-500">
                  <a
                    href={`mailto:${schoolInfo.infoEmail}`}
                    className="break-all hover:text-[#881337]"
                  >
                    {schoolInfo.infoEmail}
                  </a>
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock size={16} className="mt-0.5 text-[#881337]" />
              <div>
                <p className="font-bold text-slate-900">Opening Hours</p>
                <p className="text-slate-500">{schoolInfo.weekdayHours}</p>
                <p className="text-slate-500">{schoolInfo.saturdayHours}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-5 text-xs">
            <div className="flex items-center justify-between font-bold text-slate-900">
              <span>{schoolInfo.location} Campus Map</span>
              <span className="text-[11px] font-normal text-slate-500">
                6.5811° N, 3.3566° E
              </span>
            </div>
            <div className="mt-3 rounded-lg bg-white p-6 text-center">
              <p className="text-lg font-extrabold text-[#881337]">mh</p>
              <p className="mt-1 text-slate-500">{schoolInfo.address}</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-xs"
        >
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Send Us a Message
            </h2>
            <p className="mt-0.5 text-slate-500">
              Have a question about transport routes, boarding, or campus
              visits? This demo form does not deliver messages yet; please
              contact us by phone or email.
            </p>
          </div>

          {sent && (
            <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-900">
              <Info size={16} />
              <span>
                Demo only: this message was not sent. Please use the phone or
                email details listed on this page.
              </span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1 font-semibold text-slate-700">
              Your Name
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Mrs. Ngozi Eze"
                className="rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#881337]"
              />
            </label>
            <label className="grid gap-1 font-semibold text-slate-700">
              Phone Number
              <input
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+234 805 000 0000"
                className="rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#881337]"
              />
            </label>
          </div>

          <label className="grid gap-1 font-semibold text-slate-700">
            Email Address
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#881337]"
            />
          </label>

          <label className="grid gap-1 font-semibold text-slate-700">
            Message
            <textarea
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="How can our school office help you?"
              className="rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-[#881337]"
            />
          </label>

          <button
            type="submit"
            className="rounded-lg bg-[#881337] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#70102d]"
          >
            Submit Demo Message
          </button>
        </form>
      </div>
    </div>
  );
}