import type { FastifyRequest } from "fastify";
import { DEFAULT_BRANDING, TENANT_HEADER, type TenantConfig } from "@lms/shared";

// STUB: replace with a lookup in the control-plane database later.
const DEV_TENANTS: TenantConfig[] = [
  {
    tenantId: "dev",
    slug: "dev",
    domains: ["localhost"],
    branding: { ...DEFAULT_BRANDING, schoolName: "Dev School" },
  },
];

export async function resolveTenant(req: FastifyRequest): Promise<TenantConfig | null> {
  const header = req.headers[TENANT_HEADER];
  if (typeof header === "string") {
    return DEV_TENANTS.find((t) => t.tenantId === header) ?? null;
  }
  const host = (req.headers.host ?? "").split(":")[0];
  return DEV_TENANTS.find((t) => t.domains.includes(host)) ?? null;
}