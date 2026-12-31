import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Session } from "@supabase/supabase-js";
import type { TenantConfig } from "@lms/shared";
import { supabase } from "../lib/supabase";
import { apiFetch, getActiveTenantId, setActiveTenantId } from "../lib/api";

export interface PortalUser {
  id: string;
  auth_user_id: string;
  tenant_id: string | null;
  role: "SUPER_ADMIN" | "SCHOOL_ADMIN" | "TEACHER" | "STUDENT" | "PARENT";
  full_name: string;
  email: string;
  is_active: boolean;
}

export interface AuthMeResponse {
  user: PortalUser;
  tenant: TenantConfig | null;
  studentProfile: Record<string, unknown> | null;
  staffProfile: Record<string, unknown> | null;
  wards: Array<Record<string, unknown>>;
}

interface AuthContextValue {
  session: Session | null;
  profile: AuthMeResponse | null;
  user: PortalUser | null;
  tenant: TenantConfig | null;
  branding: TenantConfig["branding"] | null;
  tenantId: string;
  loading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<AuthMeResponse | null>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<AuthMeResponse | null>(null);
  const [branding, setBranding] = useState<TenantConfig["branding"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const user = profile?.user ?? null;
  const tenant = profile?.tenant ?? null;

  const tenantId = useMemo(
    () => profile?.tenant?.tenantId ?? profile?.user?.tenant_id ?? getActiveTenantId(),
    [profile?.tenant?.tenantId, profile?.user?.tenant_id]
  );

  const hydrate = useCallback(
    async (activeSession: Session | null): Promise<AuthMeResponse | null> => {
      setError(null);

      if (!activeSession) {
        setProfile(null);
        setBranding(null);
        setLoading(false);
        return null;
      }

      setLoading(true);
      try {
        const currentTenant = getActiveTenantId();
        const [me, tenantBranding] = await Promise.all([
          apiFetch<AuthMeResponse>("/api/auth/me", {}, currentTenant),
          apiFetch<TenantConfig["branding"]>("/v1/tenant/branding", {}, currentTenant).catch(
            () => null
          ),
        ]);

        const resolvedTenantId = me.tenant?.tenantId ?? me.user.tenant_id;
        if (me.user.role === "SUPER_ADMIN" && !resolvedTenantId) {
          setActiveTenantId(null);
        } else if (resolvedTenantId) {
          setActiveTenantId(resolvedTenantId);
        }

        setProfile(me);
        setBranding(tenantBranding ?? me.tenant?.branding ?? null);
        return me;
      } catch (err) {
        setProfile(null);
        setError(err instanceof Error ? err.message : "Failed to load session profile");
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      void hydrate(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession);
      void hydrate(nextSession);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [hydrate]);

  const signIn = useCallback(
    async (email: string, password: string): Promise<AuthMeResponse | null> => {
      setError(null);
      setLoading(true);
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (authError) {
        setLoading(false);
        throw authError;
      }
      setSession(data.session);
      return await hydrate(data.session);
    },
    [hydrate]
  );

  const signOut = useCallback(async () => {
    setError(null);
    await supabase.auth.signOut();
    setActiveTenantId(null);
    setSession(null);
    setProfile(null);
    setBranding(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    await hydrate(session);
  }, [hydrate, session]);

  const value = useMemo(
    () => ({
      session,
      profile,
      user,
      tenant,
      branding,
      tenantId,
      loading,
      error,
      signIn,
      signOut,
      refreshProfile,
    }),
    [session, profile, user, tenant, branding, tenantId, loading, error, signIn, signOut, refreshProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}