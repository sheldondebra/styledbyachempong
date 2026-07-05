"use client";

import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import { useCompare } from "@/context/CompareContext";

export function CompareBar() {
  const { count, clearCompare } = useCompare();

  if (count === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[54] border-t border-border bg-background/95 px-4 py-3 backdrop-blur-md pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <p className="text-[13px] text-muted">
          <span className="font-medium text-foreground">{count}</span>{" "}
          product{count === 1 ? "" : "s"} selected to compare
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex h-9 items-center gap-1.5 px-3 text-[11px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            Clear
          </button>
          <Link
            href="/compare"
            className="inline-flex h-9 items-center gap-1.5 bg-foreground px-4 text-[11px] font-medium uppercase tracking-[0.08em] text-background transition-opacity hover:opacity-90"
          >
            Compare
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </div>
  );
}
