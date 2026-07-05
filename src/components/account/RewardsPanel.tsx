"use client";

import { Gift, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type RewardTransaction = {
  id: string;
  type: "earn" | "redeem" | "adjust";
  points: number;
  description: string;
  created_at: string;
};

type RewardsPanelProps = {
  pointsBalance: number;
  lifetimePoints: number;
  transactions: RewardTransaction[];
};

export function RewardsPanel({
  pointsBalance,
  lifetimePoints,
  transactions,
}: RewardsPanelProps) {
  return (
    <section className="border border-border bg-surface/30 p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
            Acheampong Rewards
          </p>
          <p className="mt-3 font-serif text-4xl font-light tabular-nums">
            {pointsBalance.toLocaleString()}
            <span className="ml-2 text-lg text-muted">pts</span>
          </p>
          <p className="mt-2 text-[13px] text-muted">
            {lifetimePoints.toLocaleString()} lifetime points earned
          </p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background">
          <Gift className="h-5 w-5 text-muted" strokeWidth={1.25} />
        </div>
      </div>

      <div className="mt-6 border-t border-border pt-5">
        <div className="flex items-center gap-2 text-[12px] text-muted">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
          Earn 1 point for every ₵10 spent · 25 welcome bonus on signup
        </div>
      </div>

      {transactions.length > 0 && (
        <div className="mt-6 border-t border-border pt-5">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted">
            Recent activity
          </h3>
          <ul className="mt-4 space-y-3">
            {transactions.map((tx) => (
              <li
                key={tx.id}
                className="flex items-center justify-between gap-3 text-[13px]"
              >
                <span className="min-w-0 truncate text-muted">{tx.description}</span>
                <span
                  className={cn(
                    "shrink-0 tabular-nums font-medium",
                    tx.type === "redeem" ? "text-muted" : "text-foreground"
                  )}
                >
                  {tx.type === "redeem" ? "−" : "+"}
                  {tx.points}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
