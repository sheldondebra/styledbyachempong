import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { AdminShell } from "@/components/admin/AdminShell";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function NewProductPage() {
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
      title="New product"
      description="Create a new item for your shop."
    >
      <ProductForm />
    </AdminShell>
  );
}
