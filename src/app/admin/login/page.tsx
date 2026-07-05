import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { BrandLogo } from "@/components/ui/BrandLogo";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-6">
      <div className="w-full max-w-md border border-border bg-background p-8 md:p-10">
        <BrandLogo variant="light" className="h-8" />
        <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          Acheampong Admin
        </p>
        <h1 className="mt-3 font-serif text-3xl font-light">Sign in</h1>
        <p className="mt-2 text-[14px] text-muted">
          Manage products, orders, and content for your store.
        </p>
        <div className="mt-8">
          <AdminLoginForm />
        </div>
      </div>
    </div>
  );
}
