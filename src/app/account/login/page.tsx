import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AccountLoginLayout } from "@/components/account/AccountLoginLayout";
import { AuthForm } from "@/components/account/AuthForm";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign in",
};

export const dynamic = "force-dynamic";

function AuthFormFallback() {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-8 w-48 rounded bg-surface" />
      <div className="h-4 w-full max-w-sm rounded bg-surface" />
      <div className="mt-8 h-64 rounded border border-border bg-surface/30" />
    </div>
  );
}

export default async function AccountLoginPage() {
  if (!isSupabaseConfigured()) {
    return (
      <AccountLoginLayout>
        <div className="text-center">
          <h1 className="font-serif text-2xl font-light">Sign-in unavailable</h1>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">
            Customer accounts require Supabase to be configured in this environment.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block text-[13px] font-medium underline-offset-4 hover:underline"
          >
            Contact us instead
          </Link>
        </div>
      </AccountLoginLayout>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) redirect("/account");

  return (
    <AccountLoginLayout>
      <Suspense fallback={<AuthFormFallback />}>
        <AuthForm />
      </Suspense>
    </AccountLoginLayout>
  );
}
