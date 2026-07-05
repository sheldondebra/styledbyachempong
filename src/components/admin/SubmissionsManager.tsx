"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import type {
  DbContactSubmission,
  DbNewsletterSubscriber,
  DbSalesSignup,
} from "@/lib/db/types";

type SubmissionsData = {
  contacts: DbContactSubmission[];
  newsletter: DbNewsletterSubscriber[];
  sales: DbSalesSignup[];
};

export function SubmissionsManager() {
  const [data, setData] = useState<SubmissionsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"contacts" | "newsletter" | "sales">(
    "contacts"
  );

  useEffect(() => {
    fetch("/api/admin/submissions")
      .then((res) => res.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  if (!data) return <p className="text-red-600">Failed to load submissions.</p>;

  const tabs = [
    { id: "contacts" as const, label: "Contact", count: data.contacts.length },
    {
      id: "newsletter" as const,
      label: "Newsletter",
      count: data.newsletter.length,
    },
    { id: "sales" as const, label: "VIP Sales", count: data.sales.length },
  ];

  return (
    <div>
      <div className="mb-6 flex gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-4 py-2 text-[12px] uppercase tracking-[0.08em] ${
              tab === item.id
                ? "bg-foreground text-background"
                : "border border-border bg-background"
            }`}
          >
            {item.label} ({item.count})
          </button>
        ))}
      </div>

      {tab === "contacts" && (
        <List
          empty="No contact messages yet."
          items={data.contacts.map((item) => ({
            id: item.id,
            title: item.name,
            subtitle: item.email,
            body: item.message,
            date: item.created_at,
          }))}
        />
      )}

      {tab === "newsletter" && (
        <List
          empty="No newsletter subscribers yet."
          items={data.newsletter.map((item) => ({
            id: item.id,
            title: item.email,
            date: item.created_at,
          }))}
        />
      )}

      {tab === "sales" && (
        <List
          empty="No VIP sale signups yet."
          items={data.sales.map((item) => ({
            id: item.id,
            title: item.phone,
            date: item.created_at,
          }))}
        />
      )}
    </div>
  );
}

function List({
  items,
  empty,
}: {
  items: {
    id: string;
    title: string;
    subtitle?: string;
    body?: string;
    date: string;
  }[];
  empty: string;
}) {
  if (!items.length) {
    return <p className="py-12 text-center text-muted">{empty}</p>;
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.id} className="border border-border bg-background p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-medium">{item.title}</p>
              {item.subtitle && (
                <p className="mt-1 text-[12px] text-muted">{item.subtitle}</p>
              )}
              {item.body && (
                <p className="mt-3 text-[13px] leading-relaxed text-muted">
                  {item.body}
                </p>
              )}
            </div>
            <p className="shrink-0 text-[12px] text-muted">
              {new Date(item.date).toLocaleString("en-GH")}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
