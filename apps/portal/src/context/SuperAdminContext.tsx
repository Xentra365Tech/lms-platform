import { createContext, useContext, useState, type ReactNode } from "react";

export type PlanTier = "Starter" | "Standard" | "Enterprise";
export type TenantStatus = "Active" | "Trial" | "Suspended";
export type SchoolScope =
  | "Creche – Nursery – Primary"
  | "JSS 1 – JSS 3"
  | "SS 1 – SS 3"
  | "JSS 1 – SS 3"
  | "Creche – SS 3";

export interface SchoolTenant {
  id: string;
  name: string;
  subdomain: string;
  state: string;
  lga: string;
  scope: SchoolScope;
  tier: PlanTier;
  studentsCount: number;
  seatLimit: number;
  staffCount: number;
  storageUsedGb: number;
  storageLimitGb: number;
  status: TenantStatus;
  adminName: string;
  adminEmail: string;
  renewalDate: string;
  features: {
    videoLessons: boolean;
    cbtSelfTests: boolean;
    customDomain: boolean;
    bursaryModule: boolean;
  };
}

export interface SubscriptionPlanConfig {
  tier: PlanTier;
  termPriceNaira: number;
  maxStudents: number;
  storageGb: number;
  description: string;
  includedFeatures: string[];
}


export interface RenewalInvoiceItem {
  id: string;
  reference: string;
  schoolId: string;
  schoolName: string;
  tier: PlanTier;
  termLabel: string;
  amountNaira: number;
  status: "Paid" | "Pending Verification" | "Overdue";
  dueDate: string;
  method: string;
}

export interface PlatformBroadcastItem {
  id: string;
  title: string;
  audience: "All School Admins" | "Trial Schools Only" | "Enterprise Tier";
  severity: "Info" | "Maintenance" | "Urgent";
  message: string;
  publishedAt: string;
}

export interface PlatformAuditItem {
  id: string;
  action: string;
  target: string;
  actor: string;
  timestamp: string;
  category: "Provisioning" | "Billing" | "Security" | "Feature Flag";
}

const INITIAL_TENANTS: SchoolTenant[] = [
  {
    id: "ten-1",
    name: "Al-Mustapha Model Secondary School",
    subdomain: "almustapha.mightyed.ng",
    state: "Kwara",
    lga: "Ilorin West",
    scope: "JSS 1 – SS 3",
    tier: "Enterprise",
    studentsCount: 1240,
    seatLimit: 2000,
    staffCount: 78,
    storageUsedGb: 42.6,
    storageLimitGb: 150,
    status: "Active",
    adminName: "Mallam S. Abdulkadir",
    adminEmail: "principal@almustaphaschool.edu.ng",
    renewalDate: "15 Jan 2027",
    features: {
      videoLessons: true,
      cbtSelfTests: true,
      customDomain: true,
      bursaryModule: true,
    },
  },
  {
    id: "ten-2",
    name: "MightyEd International School",
    subdomain: "mightyed.mightyed.ng",
    state: "Kwara",
    lga: "Ilorin South",
    scope: "JSS 1 – SS 3",
    tier: "Standard",
    studentsCount: 685,
    seatLimit: 1000,
    staffCount: 46,
    storageUsedGb: 18.2,
    storageLimitGb: 50,
    status: "Active",
    adminName: "Mrs. B. Ogunleye",
    adminEmail: "admin@mightyed.ng",
    renewalDate: "20 Dec 2026",
    features: {
      videoLessons: true,
      cbtSelfTests: true,
      customDomain: false,
      bursaryModule: true,
    },
  },
  {
    id: "ten-3",
    name: "Lekki Crystal Spring College",
    subdomain: "crystalspring.mightyed.ng",
    state: "Lagos",
    lga: "Eti-Osa",
    scope: "SS 1 – SS 3",
    tier: "Standard",
    studentsCount: 510,
    seatLimit: 1000,
    staffCount: 39,
    storageUsedGb: 12.4,
    storageLimitGb: 50,
    status: "Trial",
    adminName: "Dr. T. Adeyemi",
    adminEmail: "registry@crystalspring.ng",
    renewalDate: "15 Dec 2026",
    features: {
      videoLessons: true,
      cbtSelfTests: true,
      customDomain: false,
      bursaryModule: false,
    },
  },
  {
    id: "ten-4",
    name: "Maldino Divine Academy",
    subdomain: "maldino.mightyed.ng",
    state: "Niger",
    lga: "Bosso",
    scope: "JSS 1 – JSS 3",
    tier: "Starter",
    studentsCount: 240,
    seatLimit: 300,
    staffCount: 21,
    storageUsedGb: 4.8,
    storageLimitGb: 20,
    status: "Suspended",
    adminName: "Mr. P. Nwachukwu",
    adminEmail: "office@maldinoacademy.ng",
    renewalDate: "05 Dec 2026",
    features: {
      videoLessons: false,
      cbtSelfTests: true,
      customDomain: false,
      bursaryModule: false,
    },
  },
];

export const SUBSCRIPTION_PLANS: SubscriptionPlanConfig[] = [
  {
    tier: "Starter",
    termPriceNaira: 85000,
    maxStudents: 300,
    storageGb: 20,
    description: "Built for growing private junior or single-wing secondary schools.",
    includedFeatures: [
      "Up to 300 student seats",
      "20 GB teacher PDF & module storage",
      "Subject registration & timetable engine",
      "Term report cards & CBT self-tests",
    ],
  },
  {
    tier: "Standard",
    termPriceNaira: 180000,
    maxStudents: 1000,
    storageGb: 50,
    description: "Full JSS 1 – SS 3 multi-stream operations with recorded video lessons.",
    includedFeatures: [
      "Up to 1,000 student seats",
      "50 GB R2 video & textbook storage",
      "Video lessons streaming + CBT bank",
      "School bursary & fee oversight module",
    ],
  },
  {
    tier: "Enterprise",
    termPriceNaira: 350000,
    maxStudents: 2500,
    storageGb: 150,
    description: "High-capacity multi-arm schools with custom domains and priority SLA.",
    includedFeatures: [
      "Up to 2,500 student seats",
      "150 GB dedicated R2 media storage",
      "Custom school domain (portal.school.edu.ng)",
      "Priority onboarding & daily off-site backups",
    ],
  },
];

const INITIAL_RENEWALS: RenewalInvoiceItem[] = [
  {
    id: "inv-1",
    reference: "MED-2026-0891",
    schoolId: "ten-3",
    schoolName: "Lekki Crystal Spring College",
    tier: "Standard",
    termLabel: "2026/2027 • Term 3",
    amountNaira: 180000,
    status: "Pending Verification",
    dueDate: "15 Dec 2026",
    method: "Bank Transfer Receipt",
  },
  {
    id: "inv-2",
    reference: "MED-2026-0884",
    schoolId: "ten-4",
    schoolName: "Maldino Divine Academy",
    tier: "Starter",
    termLabel: "2026/2027 • Term 3",
    amountNaira: 85000,
    status: "Overdue",
    dueDate: "05 Dec 2026",
    method: "Invoice Issued",
  },
  {
    id: "inv-3",
    reference: "MED-2026-0872",
    schoolId: "ten-1",
    schoolName: "Al-Mustapha Model Secondary School",
    tier: "Enterprise",
    termLabel: "2026/2027 • Term 3",
    amountNaira: 350000,
    status: "Paid",
    dueDate: "01 Dec 2026",
    method: "Paystack Verified",
  },
];

const INITIAL_BROADCASTS: PlatformBroadcastItem[] = [
  {
    id: "brd-1",
    title: "Term 3 Report Card & WAEC Grade Export Update (v3.4)",
    audience: "All School Admins",
    severity: "Info",
    message:
      "All school admins can now batch-export term broadsheets and A1–F9 / A–F report cards directly from Exam & Report Card Generator.",
    publishedAt: "2 days ago",
  },
  {
    id: "brd-2",
    title: "Scheduled Database Backup & Index Optimization Window",
    audience: "All School Admins",
    severity: "Maintenance",
    message:
      "Automated PostgreSQL maintenance runs Sunday 02:00 – 02:20 AM WAT. Zero student or teacher downtime expected.",
    publishedAt: "5 days ago",
  },
];

const INITIAL_AUDITS: PlatformAuditItem[] = [
  {
    id: "aud-1",
    action: "Provisioned new school tenant workspace",
    target: "Lekki Crystal Spring College (crystalspring.mightyed.ng)",
    actor: "Darkieson (Super Admin)",
    timestamp: "35 mins ago",
    category: "Provisioning",
  },
  {
    id: "aud-2",
    action: "Verified Paystack term renewal payment",
    target: "Al-Mustapha Model Secondary School • ₦350,000",
    actor: "System Webhook",
    timestamp: "3 hours ago",
    category: "Billing",
  },
  {
    id: "aud-3",
    action: "Toggled Video Lessons & CBT Self-Tests flags",
    target: "Citadel of Knowledge International School",
    actor: "Darkieson (Super Admin)",
    timestamp: "Yesterday",
    category: "Feature Flag",
  },
  {
    id: "aud-4",
    action: "Suspended overdue tenant access",
    target: "Maldino Divine Academy (maldino.mightyed.ng)",
    actor: "Darkieson (Super Admin)",
    timestamp: "3 days ago",
    category: "Security",
  },
];

interface NewSchoolPayload {
  name: string;
  subdomain: string;
  state: string;
  lga: string;
  scope: SchoolScope;
  tier: PlanTier;
  adminName: string;
  adminEmail: string;
}

interface SuperAdminContextValue {
  tenants: SchoolTenant[];
  renewals: RenewalInvoiceItem[];
  broadcasts: PlatformBroadcastItem[];
  audits: PlatformAuditItem[];
  onboardSchool: (payload: NewSchoolPayload) => SchoolTenant;
  toggleTenantSuspension: (tenantId: string) => void;
  toggleTenantFeature: (
    tenantId: string,
    feature: keyof SchoolTenant["features"]
  ) => void;
  markRenewalPaid: (renewalId: string) => void;
  publishBroadcast: (
    title: string,
    audience: PlatformBroadcastItem["audience"],
    severity: PlatformBroadcastItem["severity"],
    message: string
  ) => void;
  logImpersonation: (tenant: SchoolTenant) => void;
}

const SuperAdminContext = createContext<SuperAdminContextValue | null>(null);

export function SuperAdminProvider({ children }: { children: ReactNode }) {
  const [tenants, setTenants] = useState<SchoolTenant[]>(INITIAL_TENANTS);
  const [renewals, setRenewals] = useState<RenewalInvoiceItem[]>(INITIAL_RENEWALS);
  const [broadcasts, setBroadcasts] = useState<PlatformBroadcastItem[]>(INITIAL_BROADCASTS);
  const [audits, setAudits] = useState<PlatformAuditItem[]>(INITIAL_AUDITS);

  const pushAudit = (
    action: string,
    target: string,
    category: PlatformAuditItem["category"]
  ) => {
    setAudits((prev) => [
      {
        id: `aud-${Date.now()}`,
        action,
        target,
        actor: "Darkieson (Super Admin)",
        timestamp: "Just now",
        category,
      },
      ...prev,
    ]);
  };

  const onboardSchool = (payload: NewSchoolPayload): SchoolTenant => {
    const planConfig =
      SUBSCRIPTION_PLANS.find((p) => p.tier === payload.tier) ?? SUBSCRIPTION_PLANS[1];

    const cleanSlug = payload.subdomain
      .toLowerCase()
      .replace(/\.mightyed\.ng$/i, "")
      .replace(/[^a-z0-9-]/g, "");

    const created: SchoolTenant = {
      id: `ten-${Date.now()}`,
      name: payload.name.trim(),
      subdomain: `${cleanSlug || "newschool"}.mightyed.ng`,
      state: payload.state,
      lga: payload.lga,
      scope: payload.scope,
      tier: payload.tier,
      studentsCount: 0,
      seatLimit: planConfig.maxStudents,
      staffCount: 1,
      storageUsedGb: 0.1,
      storageLimitGb: planConfig.storageGb,
      status: "Trial",
      adminName: payload.adminName.trim(),
      adminEmail: payload.adminEmail.trim(),
      renewalDate: "25 Dec 2026",
      features: {
        videoLessons: payload.tier !== "Starter",
        cbtSelfTests: true,
        customDomain: payload.tier === "Enterprise",
        bursaryModule: payload.tier !== "Starter",
      },
    };

    setTenants((prev) => [created, ...prev]);
    pushAudit(
      "Provisioned new school tenant workspace",
      `${created.name} (${created.subdomain})`,
      "Provisioning"
    );
    return created;
  };

  const toggleTenantSuspension = (tenantId: string) => {
    setTenants((prev) =>
      prev.map((t) => {
        if (t.id !== tenantId) return t;
        const nextStatus: TenantStatus =
          t.status === "Suspended" ? "Active" : "Suspended";
        pushAudit(
          nextStatus === "Suspended"
            ? "Suspended school tenant access"
            : "Reactivated school tenant access",
          `${t.name} (${t.subdomain})`,
          "Security"
        );
        return { ...t, status: nextStatus };
      })
    );
  };

  const toggleTenantFeature = (
    tenantId: string,
    feature: keyof SchoolTenant["features"]
  ) => {
    setTenants((prev) =>
      prev.map((t) => {
        if (t.id !== tenantId) return t;
        const nextVal = !t.features[feature];
        pushAudit(
          `${nextVal ? "Enabled" : "Disabled"} ${feature} feature flag`,
          t.name,
          "Feature Flag"
        );
        return {
          ...t,
          features: { ...t.features, [feature]: nextVal },
        };
      })
    );
  };

  const markRenewalPaid = (renewalId: string) => {
    const target = renewals.find((r) => r.id === renewalId);
    setRenewals((prev) =>
      prev.map((r) =>
        r.id === renewalId
          ? { ...r, status: "Paid", method: "Verified by Super Admin" }
          : r
      )
    );
    if (target) {
      setTenants((prev) =>
        prev.map((t) =>
          t.id === target.schoolId ? { ...t, status: "Active" } : t
        )
      );
      pushAudit(
        "Verified school term subscription payment",
        `${target.schoolName} • ₦${target.amountNaira.toLocaleString()}`,
        "Billing"
      );
    }
  };

  const publishBroadcast = (
    title: string,
    audience: PlatformBroadcastItem["audience"],
    severity: PlatformBroadcastItem["severity"],
    message: string
  ) => {
    setBroadcasts((prev) => [
      {
        id: `brd-${Date.now()}`,
        title,
        audience,
        severity,
        message,
        publishedAt: "Just now",
      },
      ...prev,
    ]);
    pushAudit(`Published platform broadcast: ${title}`, audience, "Security");
  };

  const logImpersonation = (tenant: SchoolTenant) => {
    pushAudit(
      "Started audited support impersonation session",
      `${tenant.name} (${tenant.adminEmail})`,
      "Security"
    );
  };

  return (
    <SuperAdminContext.Provider
      value={{
        tenants,
        renewals,
        broadcasts,
        audits,
        onboardSchool,
        toggleTenantSuspension,
        toggleTenantFeature,
        markRenewalPaid,
        publishBroadcast,
        logImpersonation,
      }}
    >
      {children}
    </SuperAdminContext.Provider>
  );
}

export function useSuperAdmin() {
  const ctx = useContext(SuperAdminContext);
  if (!ctx) {
    throw new Error("useSuperAdmin must be used within a SuperAdminProvider");
  }
  return ctx;
}