import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { SubmissionsManager } from "@/components/admin/SubmissionsManager";

export default async function AdminSubmissionsPage() {
  if (!isSupabaseConfigured()) redirect("/admin/setup");

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, email")
    .eq("id", user.id)
    .single();

  return (
    <AdminShell
      userName={profile?.full_name ?? user.email ?? "Admin"}
      title="Submissions"
      description="Contact messages, newsletter signups, and VIP sale leads."
    >
      <SubmissionsManager />
    </AdminShell>
  );
}
