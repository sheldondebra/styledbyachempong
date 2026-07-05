"use client";

import Link from "next/link";
import { User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

type HeaderAccountLinkProps = {
  transparent?: boolean;
};

export function HeaderAccountLink({ transparent = false }: HeaderAccountLinkProps) {
  const { user, loading, configured } = useAuth();

  const href = !configured || loading || !user ? "/account/login" : "/account";
  const label = user ? "My account" : "Sign in";

  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(
        "hidden transition-colors sm:block",
        transparent
          ? "text-white/65 hover:text-white"
          : "text-muted hover:text-foreground"
      )}
    >
      <User className="h-[17px] w-[17px]" strokeWidth={1.5} />
    </Link>
  );
}
