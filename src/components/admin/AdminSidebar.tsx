"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Mail,
  Package,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/journal", label: "Journal", icon: BookOpen },
  { href: "/admin/submissions", label: "Submissions", icon: Mail },
];

export function AdminSidebar({
  userName,
  onSignOut,
}: {
  userName: string;
  onSignOut: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-border bg-[#0f0f0f] text-white">
      <div className="border-b border-white/10 px-6 py-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4" />
          <div>
            <p className="font-serif text-lg font-light leading-none">
              Acheampong
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/50">
              Admin
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {NAV.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2.5 text-[13px] transition-colors",
                active
                  ? "bg-white text-black"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.5} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 px-4 py-4">
        <p className="truncate px-3 text-[12px] text-white/50">{userName}</p>
        <Link
          href="/"
          target="_blank"
          className="mt-2 flex items-center gap-2 px-3 py-2 text-[12px] text-white/70 hover:text-white"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          View website
        </Link>
        <button
          type="button"
          onClick={onSignOut}
          className="mt-1 flex w-full items-center gap-2 px-3 py-2 text-[12px] text-white/70 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
