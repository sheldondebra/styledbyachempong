"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, LogOut, ShoppingBag } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { OrderHistory } from "@/components/account/OrderHistory";
import { RewardsPanel } from "@/components/account/RewardsPanel";
import { BrandLogo } from "@/components/ui/BrandLogo";
import type { CustomerOrder } from "@/lib/account-server";

type AccountDashboardProps = {
  rewards: {
    points_balance: number;
    lifetime_points: number;
    transactions: {
      id: string;
      type: "earn" | "redeem" | "adjust";
      points: number;
      description: string;
      created_at: string;
    }[];
  };
  orders: CustomerOrder[];
};

export function AccountDashboard({ rewards, orders }: AccountDashboardProps) {
  const { profile, signOut } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    await signOut();
    window.location.href = "/";
  }

  const displayName =
    profile?.full_name?.trim() ||
    profile?.email ||
    profile?.phone ||
    "Member";

  const contact = profile?.email ?? profile?.phone ?? "";

  return (
    <div className="border-t border-border bg-background">
      <div className="border-b border-border bg-surface/40 pt-28 pb-10 md:pt-32 md:pb-12">
        <div className="mx-auto flex max-w-5xl flex-wrap items-start justify-between gap-6 px-6 lg:px-10">
          <div>
            <BrandLogo variant="light" className="mb-4 h-7" />
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              My account
            </p>
            <h1 className="mt-2 font-serif text-3xl font-light tracking-tight sm:text-4xl">
              {displayName}
            </h1>
            {contact ? (
              <p className="mt-1.5 text-[14px] text-muted">{contact}</p>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 border border-border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            >
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
              Shop
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="inline-flex items-center gap-2 border border-border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:border-foreground hover:text-foreground disabled:opacity-50"
            >
              {signingOut ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
              )}
              Sign out
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-12 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:px-10 lg:py-14">
        <div>
          <RewardsPanel
            pointsBalance={rewards.points_balance}
            lifetimePoints={rewards.lifetime_points}
            transactions={rewards.transactions}
          />
        </div>
        <div>
          <OrderHistory orders={orders} />
        </div>
      </div>
    </div>
  );
}
