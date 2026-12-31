import { supabase } from "./supabase";

const TENANT_STORAGE_KEY = "lms_active_tenant_id";

function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value
  );
}

export function setActiveTenantId(tenantId: string | null | undefined) {
  if (typeof window === "undefined") return;
  if (tenantId && tenantId !== "dev") {
    window.localStorage.setItem(TENANT_STORAGE_KEY, tenantId);
  } else {
    window.localStorage.removeItem(TENANT_STORAGE_KEY);
  }
}

export function getActiveTenantId(): string {
  if (typeof window !== "undefined") {
    const fromQuery = new URLSearchParams(window.location.search).get("tenant");
    if (fromQuery && fromQuery !== "dev") return fromQuery;

    const fromStorage = window.localStorage.getItem(TENANT_STORAGE_KEY);
    if (fromStorage && fromStorage !== "dev") return fromStorage;
  }
  const envDefault = import.meta.env.VITE_DEFAULT_TENANT_ID;
  return envDefault && envDefault !== "dev" ? envDefault : "";
}

function apiUrl(path: string): string {
  const base = (import.meta.env.VITE_API_URL ?? "http://localhost:4000").replace(
    /\/+$/,
    ""
  );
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
  if (tenantId && isUuid(tenantId)) {
    headers.set("x-tenant-id", tenantId);
  }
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