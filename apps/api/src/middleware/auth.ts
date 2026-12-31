import type { FastifyReply, FastifyRequest } from "fastify";
import { DEFAULT_BRANDING, type TenantConfig } from "@lms/shared";
import { supabaseAdmin } from "../db/supabase.js";
import { pool } from "../db/pool.js";

export type UserRole =
  | "SUPER_ADMIN"
  | "SCHOOL_ADMIN"
  | "TEACHER"
  | "STUDENT"
  | "PARENT";

export interface AuthUser {
  id: string;
  auth_user_id: string;
  tenant_id: string | null;
  role: UserRole;
  full_name: string;
  email: string;
  is_active: boolean;
}

declare module "fastify" {
  interface FastifyRequest {
    authUser: AuthUser | null;
    tenant?: TenantConfig | null;
  }
}

export async function requireAuth(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const authHeader = request.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return reply.code(401).send({ error: "MISSING_BEARER_TOKEN" });
  }

  const token = authHeader.slice("Bearer ".length).trim();
  const { data, error } = await supabaseAdmin.auth.getUser(token);

  if (error || !data.user) {
    return reply.code(401).send({ error: "INVALID_SESSION_TOKEN" });
  }

  const { rows } = await pool.query<AuthUser>(
    `SELECT id, auth_user_id, tenant_id, role, full_name, email, is_active
     FROM public.users
     WHERE auth_user_id = $1
     LIMIT 1`,
    [data.user.id]
  );

  const user = rows[0];
  if (!user || !user.is_active) {
    return reply.code(403).send({ error: "ACCOUNT_INACTIVE_OR_UNPROVISIONED" });
  }

  const explicitTenantHeader =
    typeof request.headers["x-tenant-id"] === "string"
      ? request.headers["x-tenant-id"].trim()
      : "";

  const resolvedTenantId =
    (request.tenant as (TenantConfig & { id?: string }) | null | undefined)?.tenantId ??
    (request.tenant as (TenantConfig & { id?: string }) | null | undefined)?.id ??
    null;

  if (user.role !== "SUPER_ADMIN") {
    if (!user.tenant_id) {
      return reply.code(403).send({ error: "TENANT_UNASSIGNED" });
    }

    if (explicitTenantHeader && resolvedTenantId && user.tenant_id !== resolvedTenantId) {
      return reply.code(403).send({
        error: "TENANT_MISMATCH",
        user_tenant_id: user.tenant_id,
        resolved_tenant_id: resolvedTenantId,
      });
    }

    if (!request.tenant) {
      const { rows: tenantRows } = await pool.query<{
        id: string;
        slug: string;
        name: string;
        logo_url: string | null;
      }>(
        `SELECT id, slug, name, logo_url
         FROM public.tenants
         WHERE id = $1::uuid
         LIMIT 1`,
        [user.tenant_id]
      );

      if (!tenantRows.length) {
        return reply.code(404).send({ error: "TENANT_NOT_FOUND" });
      }

      const t = tenantRows[0];
      request.tenant = {
        tenantId: t.id,
        slug: t.slug,
        domains: [],
        branding: {
          ...DEFAULT_BRANDING,
          schoolName: t.name,
          logoUrl: t.logo_url ?? DEFAULT_BRANDING.logoUrl,
        },
      };
    } else {
      request.tenant = {
        ...request.tenant,
        tenantId: user.tenant_id,
      };
    }
  }

  request.authUser = user;
}

export function requireRoles(...allowedRoles: UserRole[]) {
  return async function roleGuard(
    request: FastifyRequest,
    reply: FastifyReply
  ) {
    if (!request.authUser) {
      return reply.code(401).send({ error: "UNAUTHENTICATED" });
    }
    if (!allowedRoles.includes(request.authUser.role)) {
      return reply.code(403).send({
        error: "FORBIDDEN_ROLE",
        required: allowedRoles,
      });
    }
  };
}