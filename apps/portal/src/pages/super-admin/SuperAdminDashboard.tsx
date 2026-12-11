import { Link } from "react-router-dom";
import {
  Building2,
  Users,
  CreditCard,
  HardDrive,
  Plus,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Activity,
} from "lucide-react";
import Breadcrumb from "../../components/Breadcrumb.tsx";
import { useToast } from "../../context/AppContext.tsx";

interface TenantSnapshot {
  id: string;
  name: string;
  subdomain: string;
  location: string;
  tier: "Starter" | "Standard" | "Enterprise";
  students: number;
  staff: number;
  storageUsed: string;
  status: "Active" | "Trial" | "Suspended";
}

const TENANT_SNAPSHOTS: TenantSnapshot[] = [
  {
    id: "ten-1",
    name: "Al-Mustapha Model Secondary School",
    subdomain: "almustapha.mightyed.ng",
    location: "Ilorin, Kwara",
    tier: "Enterprise",
    students: 1240,
    staff: 78,
    storageUsed: "42.6 GB / 150 GB",
    status: "Active",
  },
  {
    id: "ten-2",
    name: "Citadel of Knowledge International School",
    subdomain: "citadel.mightyed.ng",
    location: "Ilorin, Kwara",
    tier: "Standard",
    students: 685,
    staff: 46,
    storageUsed: "18.2 GB / 50 GB",
    status: "Active",
  },
  {
    id: "ten-3",
    name: "Lekki Crystal Spring College",
    subdomain: "crystalspring.mightyed.ng",
    location: "Lekki, Lagos",
    tier: "Standard",
    students: 510,
    staff: 39,
    storageUsed: "12.4 GB / 50 GB",
    status: "Trial",
  },
  {
    id: "ten-4",
    name: "Maldino Divine Academy",
    subdomain: "maldino.mightyed.ng",
    location: "Minna, Niger",
    tier: "Starter",
    students: 240,
    staff: 21,
    storageUsed: "4.8 GB / 20 GB",
    status: "Suspended",
  },
];

const UPCOMING_RENEWALS = [
  {
    school: "Lekki Crystal Spring College",
    plan: "Standard (14-Day Trial)",
    due: "Expires in 4 days",
    amount: "₦180,000 / term",
  },
  {
    school: "Citadel of Knowledge International",
    plan: "Standard Term Renewal",
    due: "Due in 9 days",
    amount: "₦180,000 / term",
  },
  {
    school: "Maldino Divine Academy",
    plan: "Starter Overdue Invoice",
    due: "Overdue 5 days",
    amount: "₦85,000 / term",
  },
];

const RECENT_AUDIT_EVENTS = [
  {
    id: "aud-1",
    action: "Provisioned new tenant workspace",
    target: "Lekki Crystal Spring College (crystalspring.mightyed.ng)",
    actor: "Darkieson (Super Admin)",
    time: "35 mins ago",
  },
  {
    id: "aud-2",
    action: "Verified Paystack term renewal payment",
    target: "Al-Mustapha Model Secondary School • ₦350,000",
    actor: "System Webhook",
    time: "3 hours ago",
  },
  {
    id: "aud-3",
    action: "Enabled Video Lessons & CBT Self-Tests flags",
    target: "Citadel of Knowledge International School",
    actor: "Darkieson (Super Admin)",
    time: "Yesterday",
  },
];

export default function SuperAdminDashboard() {
  const toast = useToast();

  return (
    <div className="space-y-5 text-[#2D2D2D]">
      <Breadcrumb
        trail={[
          { label: "Super Admin Control", to: "/super-admin" },
          { label: "Platform Overview" },
        ]}
      />

      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold text-[#2D2D2D]">
            MightyEd Multi-Tenant Control Plane
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-[#757575]">
            Platform-wide oversight across all onboarded Nigerian secondary schools—manage tenant
            provisioning, SaaS subscription renewals, storage quotas, feature flags, and NDPR
            security governance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/super-admin/schools"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-white px-3.5 py-2 text-xs font-semibold text-[#2D2D2D] hover:border-[#BD4FFC]"
          >
            <Building2 className="h-4 w-4 text-[#3F01AD]" />
            Schools Directory
          </Link>
          <Link
            to="/super-admin/onboard"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#BD4FFC] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
          >
            <Plus className="h-4 w-4" />
            Onboard New School
          </Link>
        </div>
      </div>

      {/* Platform Operator Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E5E5EF] bg-white p-4 shadow-[0_2px_6px_rgba(13,10,44,0.06)]">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wide text-[#757575]">
              AUTHENTICATED PLATFORM OPERATOR
            </p>
            <div className="mt-0.5 flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-[#2D2D2D]">Darkieson</span>
              <span className="rounded bg-[#F0E5FC] px-2 py-0.5 text-[11px] font-semibold text-[#3F01AD]">
                SUPER_ADMIN • ROOT TENANCY
              </span>
              <span className="text-xs font-medium text-[#2E7D32]">
                All API &amp; PostgreSQL Clusters Healthy
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-lg bg-[#EBF1FF] px-3 py-1.5 font-semibold text-[#3F01AD]">
            2026/2027 • Term 3 Active
          </span>
          <button
            type="button"
            onClick={() => toast("API Latency: 38ms • R2 Object Storage: Operational")}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] px-3 py-1.5 font-medium text-[#615E83] hover:border-[#BD4FFC]"
          >
            <Activity className="h-3.5 w-3.5 text-[#2E7D32]" />
            System Health: 99.98%
          </button>
        </div>
      </div>

      {/* 4 Platform KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                ONBOARDED SCHOOLS
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">14</p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#F0E5FC] text-[#3F01AD]">
              <Building2 className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#2E7D32]">11 Active • 2 Trial • 1 Suspended</p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                TOTAL ACTIVE SEATS
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">8,940</p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#EBF1FF] text-[#3F01AD]">
              <Users className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#757575]">8,310 Students • 630 Teachers &amp; Admins</p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                TERM SUBSCRIPTION REVENUE
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">₦2,480,000</p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#ECFDF3] text-[#2E7D32]">
              <CreditCard className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#2E7D32]">+18.4% vs Term 2 collections</p>
        </div>

        <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#757575]">
                R2 MEDIA &amp; DB STORAGE
              </p>
              <p className="mt-2 text-2xl font-bold text-[#2D2D2D]">148.2 GB</p>
            </div>
            <span className="grid size-10 place-items-center rounded-lg bg-[#F0E5FC] text-[#BD4FFC]">
              <HardDrive className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-xs text-[#757575]">Teacher PDFs, videos &amp; Postgres snapshots</p>
        </div>
      </div>

      {/* Main Split: School Tenants Table + Renewals & Audit Feed */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left 8 Cols: Active School Tenants */}
        <div className="overflow-hidden rounded-lg border border-[#E5E5EF] bg-white shadow-[0_2px_6px_rgba(13,10,44,0.08)] lg:col-span-8">
          <div className="flex items-center justify-between border-b border-[#E5E5EF] p-5">
            <div>
              <h2 className="text-base font-bold text-[#2D2D2D]">School Tenants Overview</h2>
              <p className="text-xs text-[#757575]">
                Isolated multi-tenant school workspaces and resource utilization
              </p>
            </div>
            <Link
              to="/super-admin/schools"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#BD4FFC] hover:underline"
            >
              Manage All Schools <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#E5E5EF] bg-[#F8F9FC] text-[11px] font-bold uppercase tracking-wide text-[#757575]">
                <tr>
                  <th className="px-4 py-3">School &amp; Subdomain</th>
                  <th className="px-4 py-3">Plan</th>
                  <th className="px-4 py-3 text-center">Students / Staff</th>
                  <th className="px-4 py-3">Storage</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5EF]">
                {TENANT_SNAPSHOTS.map((t) => {
                  const statusBadge =
                    t.status === "Active"
                      ? { cls: "bg-[#ECFDF3] text-[#2E7D32]", icon: CheckCircle2 }
                      : t.status === "Trial"
                        ? { cls: "bg-[#F0E5FC] text-[#3F01AD]", icon: Clock }
                        : { cls: "bg-[#FEF3F2] text-[#B42318]", icon: AlertCircle };
                  const StatusIcon = statusBadge.icon;

                  return (
                    <tr key={t.id} className="hover:bg-[#FAFBFD]">
                      <td className="px-4 py-3.5">
                        <p className="font-bold text-[#2D2D2D]">{t.name}</p>
                        <p className="text-[11px] text-[#757575]">
                          {t.subdomain} • {t.location}
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded bg-[#EBF1FF] px-2 py-0.5 text-[11px] font-semibold text-[#3F01AD]">
                          {t.tier}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-center font-medium text-[#2D2D2D]">
                        {t.students.toLocaleString()} / {t.staff}
                      </td>
                      <td className="px-4 py-3.5 text-[#615E83]">{t.storageUsed}</td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusBadge.cls}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 4 Cols: Subscription Renewals + Recent Audit Log */}
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#2D2D2D]">Upcoming Renewals</h2>
              <Link
                to="/super-admin/renewals"
                className="text-xs font-semibold text-[#BD4FFC] hover:underline"
              >
                Billing Queue
              </Link>
            </div>

            <div className="space-y-2.5">
              {UPCOMING_RENEWALS.map((item) => (
                <div
                  key={item.school}
                  className="rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#3F01AD]">{item.due}</span>
                    <span className="font-bold text-[#2D2D2D]">{item.amount}</span>
                  </div>
                  <p className="mt-1 font-bold text-[#2D2D2D]">{item.school}</p>
                  <p className="text-[11px] text-[#757575]">{item.plan}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#E5E5EF] bg-white p-5 shadow-[0_2px_6px_rgba(13,10,44,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#2D2D2D]">Platform Audit Feed</h2>
              <Link
                to="/super-admin/audit"
                className="text-xs font-semibold text-[#BD4FFC] hover:underline"
              >
                Full Log
              </Link>
            </div>

            <div className="space-y-2.5">
              {RECENT_AUDIT_EVENTS.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-lg border border-[#E5E5EF] bg-[#F8F9FC] p-3 text-xs"
                >
                  <p className="font-bold text-[#2D2D2D]">{ev.action}</p>
                  <p className="mt-0.5 text-[11px] text-[#615E83]">{ev.target}</p>
                  <p className="mt-1 text-[10px] text-[#757575]">
                    {ev.actor} • {ev.time}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}