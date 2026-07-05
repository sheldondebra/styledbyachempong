import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { JournalManager } from "@/components/admin/JournalManager";

export default async function AdminJournalPage() {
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
      title="Journal"
      description="Publish stories and editorial content."
    >
      <JournalManager />
    </AdminShell>
  );
}
