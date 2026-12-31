import type { FastifyRequest } from "fastify";
import { DEFAULT_BRANDING, TENANT_HEADER, type TenantConfig } from "@lms/shared";
import { pool } from "../db/pool.js";

const DEV_TENANT: TenantConfig = {
  tenantId: "dev",
  slug: "dev",
  domains: ["localhost"],
  branding: { ...DEFAULT_BRANDING, schoolName: "Dev School" },
};

function mapTenantRow(row: {
  id: string;
  slug: string;
  name: string;
  logo_url: string | null;
  theme_preference: string | null;
}): TenantConfig {
  return {
    tenantId: row.id,
    slug: row.slug,
    domains: [],
    branding: {
      ...DEFAULT_BRANDING,
      schoolName: row.name,
      logoUrl: row.logo_url ?? DEFAULT_BRANDING.logoUrl,
    },
  };
}

async function findTenantByIdOrSlug(value: string): Promise<TenantConfig | null> {
  if (value === "dev") return DEV_TENANT;

  const isUuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);

  const { rows } = await pool.query<{
    id: string;
    slug: string;
    name: string;
    logo_url: string | null;
    theme_preference: string | null;
  }>(
    isUuid
      ? `select id, slug, name, logo_url, theme_preference
         from public.tenants
         where id = $1::uuid
         limit 1`
      : `select id, slug, name, logo_url, theme_preference
         from public.tenants
         where slug = $1
         limit 1`,
    [value]
  );

  return rows[0] ? mapTenantRow(rows[0]) : null;
}

async function findTenantByHostname(hostname: string): Promise<TenantConfig | null> {
  const { rows } = await pool.query<{
    id: string;
    slug: string;
    name: string;
    logo_url: string | null;
    theme_preference: string | null;
  }>(
    `select t.id, t.slug, t.name, t.logo_url, t.theme_preference
     from public.tenant_domains td
     join public.tenants t on t.id = td.tenant_id
     where lower(td.hostname) = lower($1)
     limit 1`,
    [hostname]
  );

  return rows[0] ? mapTenantRow(rows[0]) : null;
}

export async function resolveTenant(req: FastifyRequest): Promise<TenantConfig | null> {
  // 1. Explicit tenant header (UUID or slug)
  const header = req.headers[TENANT_HEADER];
  if (typeof header === "string" && header.trim()) {
    return findTenantByIdOrSlug(header.trim());
  }

  // 2. Hostname lookup in public.tenant_domains
  const host = (req.headers.host ?? "").split(":")[0]?.trim();
  if (host) {
    const byHost = await findTenantByHostname(host);
    if (byHost) return byHost;
  }

  // 3. Optional env fallback (only used if explicitly configured)
  const fallbackId = process.env.DEFAULT_TENANT_ID?.trim();
  if (fallbackId) {
    return findTenantByIdOrSlug(fallbackId);
  }

  return null;
}