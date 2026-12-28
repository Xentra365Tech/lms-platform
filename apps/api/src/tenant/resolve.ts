import type { FastifyRequest } from "fastify";
import { DEFAULT_BRANDING, TENANT_HEADER, type TenantConfig } from "@lms/shared";

const DEV_TENANTS: TenantConfig[] = [
  {
    tenantId: "dev",
    slug: "dev",
    domains: ["localhost"],
    branding: { ...DEFAULT_BRANDING, schoolName: "Dev School" },
  },
];

export async function resolveTenant(req: FastifyRequest): Promise<TenantConfig | null> {
  // 1. Explicit tenant (mobile app, or a web client that sends the header)
  const header = req.headers[TENANT_HEADER];
  if (typeof header === "string") {
    return DEV_TENANTS.find((t) => t.tenantId === header) ?? null;
  }

  // 2. Tenant from the website address (custom domain / subdomain)
  const host = (req.headers.host ?? "").split(":")[0];
  const byHost = DEV_TENANTS.find((t) => t.domains.includes(host));
  if (byHost) return byHost;

  // 3. TEMPORARY: fallback tenant while there is only one school.
  //    Remove once real tenant lookup exists, because it weakens isolation.
  const fallbackId = process.env.DEFAULT_TENANT_ID;
  if (fallbackId) return DEV_TENANTS.find((t) => t.tenantId === fallbackId) ?? null;

  return null;
}