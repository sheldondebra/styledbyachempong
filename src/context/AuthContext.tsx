"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { User } from "@supabase/supabase-js";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

type CustomerProfile = {
  id: string;
  email: string | null;
  phone: string | null;
  full_name: string | null;
  role: string;
};

type AuthContextValue = {
  configured: boolean;
  user: User | null;
  profile: CustomerProfile | null;
  loading: boolean;
  refresh: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const configured = isSupabaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<CustomerProfile | null>(null);
  const [loading, setLoading] = useState(configured);

  const loadProfile = useCallback(async (nextUser: User | null) => {
    if (!configured || !nextUser) {
      setProfile(null);
      return;
    }

    try {
      const supabase = createClient();
      const { data } = await supabase
        .from("profiles")
        .select("id, email, phone, full_name, role")
        .eq("id", nextUser.id)
        .single();

      setProfile(data as CustomerProfile | null);
    } catch {
      setProfile(null);
    }
  }, [configured]);

  const refresh = useCallback(async () => {
    if (!configured) {
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();
      const {
        data: { user: nextUser },
      } = await supabase.auth.getUser();
      setUser(nextUser);
      await loadProfile(nextUser);
    } finally {
      setLoading(false);
    }
  }, [configured, loadProfile]);

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }

    refresh();

    const supabase = createClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      void loadProfile(nextUser);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [configured, loadProfile, refresh]);

  const signOut = useCallback(async () => {
    if (!configured) return;
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  }, [configured]);

  const value = useMemo(
    () => ({
      configured,
      user,
      profile,
      loading,
      refresh,
      signOut,
    }),
    [configured, user, profile, loading, refresh, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
