import { z } from "zod";

export const Role = z.enum([
  "super_admin",
  "school_admin",
  "teacher",
  "student",
  "parent",
  "alumni",
]);
export type Role = z.infer<typeof Role>;

export const StudentStatus = z.enum([
  "active",
  "graduated",
  "transferred_out",
  "withdrawn",
]);
export type StudentStatus = z.infer<typeof StudentStatus>;

export const TenantBranding = z.object({
  schoolName: z.string(),
  logoUrl: z.string().url().nullable(),
  primary: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  secondary: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});
export type TenantBranding = z.infer<typeof TenantBranding>;

export const DEFAULT_BRANDING: TenantBranding = {
  schoolName: "School",
  logoUrl: null,
  primary: "#BD4FFC",
  secondary: "#3F01AD",
};


export const TenantConfig = z.object({
  tenantId: z.string(),
  slug: z.string(),
  domains: z.array(z.string()),
  branding: TenantBranding,
});
export type TenantConfig = z.infer<typeof TenantConfig>;

export const TENANT_HEADER = "x-tenant-id";