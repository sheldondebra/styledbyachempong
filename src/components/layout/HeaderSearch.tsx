"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Loader2, Search, X } from "lucide-react";
import { useCurrency } from "@/context/CurrencyContext";
import type { SearchResult } from "@/lib/search";
import { cn } from "@/lib/utils";

type HeaderSearchProps = {
  open: boolean;
  onClose: () => void;
};

export function HeaderSearch({ open, onClose }: HeaderSearchProps) {
  const { formatAmount } = useCurrency();
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (open) {
      setQuery("");
      setResults([]);
      setSearched(false);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(e: MouseEvent) {
      const target = e.target as Node;
      if (panelRef.current && !panelRef.current.contains(target)) {
        onClose();
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open, onClose]);

  const runSearch = useCallback(async (value: string) => {
    const trimmed = value.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSearched(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
      const data = await res.json();
      setResults(data.results ?? []);
      setSearched(true);
    } catch {
      setResults([]);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    const timer = window.setTimeout(() => {
      runSearch(query);
    }, 200);

    return () => window.clearTimeout(timer);
  }, [query, open, runSearch]);

  if (!open) return null;

  const showEmpty =
    searched && !loading && query.trim().length >= 2 && results.length === 0;
  const showHint = query.trim().length < 2 && !loading;

  return (
    <div className="fixed inset-0 z-[60] bg-foreground/20 backdrop-blur-[2px]">
      <div
        ref={panelRef}
        role="dialog"
        aria-label="Search products"
        className="absolute inset-x-0 top-0 border-b border-border bg-background shadow-[0_16px_48px_rgba(0,0,0,0.12)]"
      >
        <div className="mx-auto max-w-2xl px-6 py-4 lg:px-10">
          <div className="flex items-center gap-3 border border-border bg-surface/30 px-4 py-3">
            <Search className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.5} />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pieces…"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted"
            />
            {loading && (
              <Loader2 className="h-4 w-4 shrink-0 animate-spin text-muted" />
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="shrink-0 text-muted transition-colors hover:text-foreground"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          {showHint && (
            <p className="mt-3 text-[12px] text-muted">
              Try a piece name like JIJI, Floralkiki, or She
            </p>
          )}

          {results.length > 0 && (
            <ul className="mt-3 divide-y divide-border border border-border bg-background">
              {results.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/shop/${item.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface/40"
                  >
                    <div className="relative h-12 w-10 shrink-0 overflow-hidden bg-surface">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-medium">
                        {item.name}
                      </p>
                      <p className="text-[12px] text-muted">{item.category}</p>
                    </div>
                    <span className="shrink-0 text-[13px] tabular-nums">
                      {formatAmount(item.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {results.length > 0 && query.trim().length >= 2 && (
            <Link
              href={`/shop?q=${encodeURIComponent(query.trim())}`}
              onClick={onClose}
              className="mt-3 inline-flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
            >
              View all results in shop
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          )}

          {showEmpty && (
            <div className="mt-4 border border-border bg-surface/30 px-5 py-6">
              <p className="font-serif text-lg font-light">
                No pieces match &ldquo;{query.trim()}&rdquo;
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                We can create something bespoke for you. Acheampong designs and
                sews one-of-one garments in our Accra studio — tailored to your
                vision and measurements.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/bespoke"
                  onClick={onClose}
                  className="inline-flex items-center justify-center bg-foreground px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.1em] text-background transition-opacity hover:opacity-90"
                >
                  Explore bespoke
                </Link>
                <Link
                  href="/contact"
                  onClick={onClose}
                  className="inline-flex items-center justify-center border border-border px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.1em] transition-colors hover:border-foreground"
                >
                  Request a design
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function HeaderSearchButton({
  onClick,
  transparent,
  className,
}: {
  onClick: () => void;
  transparent?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label="Search"
      onClick={onClick}
      className={cn(
        "transition-colors",
        transparent
          ? "text-white/65 hover:text-white"
          : "text-muted hover:text-foreground",
        className
      )}
    >
      <Search className="h-[17px] w-[17px]" strokeWidth={1.5} />
    </button>
  );
}
