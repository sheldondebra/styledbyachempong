import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admin Setup",
  robots: { index: false, follow: false },
};

export default function AdminSetupPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
      <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
        Setup required
      </p>
      <h1 className="mt-3 font-serif text-3xl font-light">
        Connect Supabase to enable your dashboard
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">
        Your custom admin dashboard runs on Supabase for products, orders,
        journal posts, and customer submissions. Follow these steps to get started.
      </p>

      <ol className="mt-8 space-y-6 text-[14px] leading-relaxed">
        <li>
          <strong>1. Create a Supabase project</strong> at{" "}
          <a
            href="https://supabase.com/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            supabase.com/dashboard
          </a>
        </li>
        <li>
          <strong>2. Run the migration</strong> — copy{" "}
          <code className="rounded bg-surface px-1.5 py-0.5 text-[13px]">
            supabase/migrations/20260704180000_initial_schema.sql
          </code>{" "}
          into the Supabase SQL editor and run it.
        </li>
        <li>
          <strong>3. Add environment variables</strong> to{" "}
          <code className="rounded bg-surface px-1.5 py-0.5 text-[13px]">
            .env.local
          </code>
          :
          <pre className="mt-3 overflow-x-auto border border-border bg-surface p-4 text-[12px]">
{`NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
PAYSTACK_SECRET_KEY=sk_test_...`}
          </pre>
        </li>
        <li>
          <strong>4. Create an admin user</strong> in Supabase Auth → Users →
          Add user (email + password).
        </li>
        <li>
          <strong>5. Restart the dev server</strong> and sign in at{" "}
          <Link href="/admin/login" className="underline">
            /admin/login
          </Link>
        </li>
      </ol>
    </div>
  );
}
