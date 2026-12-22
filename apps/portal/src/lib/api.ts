// apps/portal/src/lib/api.ts
import { supabase } from "./supabase";

export function getActiveTenantId(): string {
  const fromQuery = new URLSearchParams(window.location.search).get("tenant");
  if (fromQuery) return fromQuery;
  return import.meta.env.VITE_DEFAULT_TENANT_ID ?? "dev";
}

function apiUrl(path: string): string {
  const base = (import.meta.env.VITE_API_URL ?? "http://localhost:4000").replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
  tenantId = getActiveTenantId()
): Promise<T> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (tenantId) headers.set("x-tenant-id", tenantId);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const res = await fetch(apiUrl(path), { ...init, headers });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error ?? `Request failed (${res.status})`);
  }

  return res.json() as Promise<T>;
}