"use client";

import { useRouter } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { createClient } from "@/lib/supabase/client";

export function AdminShell({
  userName,
  title,
  description,
  children,
}: {
  userName: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-surface">
      <AdminSidebar userName={userName} onSignOut={handleSignOut} />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-border bg-background px-8 py-6">
          <h1 className="font-serif text-2xl font-light tracking-tight">
            {title}
          </h1>
          {description && (
            <p className="mt-1 text-[14px] text-muted">{description}</p>
          )}
        </header>
        <main className="flex-1 px-8 py-8">{children}</main>
      </div>
    </div>
  );
}
