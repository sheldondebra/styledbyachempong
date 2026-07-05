"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type HeaderCountLinkProps = {
  href: string;
  label: string;
  count: number;
  transparent?: boolean;
  icon: LucideIcon;
  className?: string;
};

export function HeaderCountLink({
  href,
  label,
  count,
  transparent = false,
  icon: Icon,
  className,
}: HeaderCountLinkProps) {
  return (
    <Link
      href={href}
      aria-label={count > 0 ? `${label} (${count})` : label}
      className={cn(
        "relative transition-colors",
        transparent
          ? "text-white/65 hover:text-white"
          : "text-muted hover:text-foreground",
        className
      )}
    >
      <Icon className="h-[17px] w-[17px]" strokeWidth={1.5} />
      {count > 0 && (
        <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[10px] font-medium text-background">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
