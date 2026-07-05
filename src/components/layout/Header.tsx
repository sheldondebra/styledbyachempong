"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { HEADER_NAV } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { HeaderCartButton } from "@/components/layout/HeaderCartButton";
import { HeaderAccountLink } from "@/components/layout/HeaderAccountLink";
import {
  HeaderCompareLink,
  HeaderWishlistLink,
} from "@/components/layout/HeaderListLinks";
import { HeaderSearch, HeaderSearchButton } from "@/components/layout/HeaderSearch";
import { PromoBar } from "@/components/layout/PromoBar";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useCompare } from "@/context/CompareContext";
import { useWishlist } from "@/context/WishlistContext";

function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function HeaderNavLink({
  href,
  label,
  pathname,
  transparent,
}: {
  href: string;
  label: string;
  pathname: string;
  transparent: boolean;
}) {
  const active = isNavActive(pathname, href);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative py-1 text-[13px] transition-colors",
        transparent
          ? "text-white/65 hover:text-white"
          : active
            ? "text-foreground"
            : "text-muted hover:text-foreground"
      )}
    >
      {label}
      <span
        aria-hidden
        className={cn(
          "absolute -bottom-0.5 left-0 h-px bg-current transition-[width] duration-300 ease-out",
          active ? "w-4" : "w-0",
          "group-hover:w-full"
        )}
      />
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [promoVisible, setPromoVisible] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const { count: wishlistCount } = useWishlist();
  const { count: compareCount } = useCompare();
  const isHome = pathname === "/";

  const syncHeaderHeight = useCallback(() => {
    const height = headerRef.current?.offsetHeight;
    if (height == null) return;
    document.documentElement.style.setProperty("--site-header-h", `${height}px`);
  }, []);

  const handlePromoVisibility = useCallback(
    (visible: boolean) => {
      setPromoVisible(visible);
      requestAnimationFrame(syncHeaderHeight);
    },
    [syncHeaderHeight]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    syncHeaderHeight();
    const node = headerRef.current;
    if (!node) return;

    const observer = new ResizeObserver(syncHeaderHeight);
    observer.observe(node);
    return () => observer.disconnect();
  }, [syncHeaderHeight, promoVisible]);

  const transparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>

      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          transparent
            ? "bg-transparent"
            : "border-b border-border bg-background/95 backdrop-blur-md"
        )}
      >
        <PromoBar onVisibilityChange={handlePromoVisibility} />
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:h-[72px] lg:px-10">
          <Link href="/" className="relative z-10 flex items-center">
            <BrandLogo
              variant={transparent ? "dark" : "light"}
              priority
            />
          </Link>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 lg:flex">
            {HEADER_NAV.map((link) => (
              <HeaderNavLink
                key={link.href}
                href={link.href}
                label={link.label}
                pathname={pathname}
                transparent={transparent}
              />
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden md:block">
              <SocialLinks
                size="sm"
                variant={transparent ? "light" : "default"}
              />
            </div>
            <HeaderSearchButton
              onClick={() => setSearchOpen(true)}
              transparent={transparent}
            />
            <HeaderWishlistLink transparent={transparent} />
            <HeaderCompareLink transparent={transparent} />
            <HeaderAccountLink transparent={transparent} />
            <HeaderCartButton transparent={transparent} />
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={cn(
                "lg:hidden",
                transparent && !mobileOpen ? "text-white" : "text-foreground"
              )}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      <HeaderSearch open={searchOpen} onClose={() => setSearchOpen(false)} />

      <div
        className={cn(
          "fixed inset-0 z-40 bg-background transition-opacity duration-300 lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <nav className="flex h-full flex-col items-center justify-center gap-8">
          {HEADER_NAV.map((link) => {
            const active = isNavActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative font-serif text-3xl font-light",
                  active ? "text-foreground" : "text-muted"
                )}
              >
                {link.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute -bottom-1 left-1/2 h-px -translate-x-1/2 bg-current transition-[width] duration-300 ease-out",
                    active ? "w-8" : "w-0",
                    "group-hover:w-full"
                  )}
                />
              </Link>
            );
          })}
          <Link
            href="/account"
            className="font-serif text-3xl font-light text-muted"
          >
            Account
          </Link>
          <Link
            href="/favorites"
            className="font-serif text-3xl font-light text-muted"
          >
            Favorites
            {wishlistCount > 0 ? (
              <span className="ml-2 align-top text-base tabular-nums text-foreground/70">
                ({wishlistCount})
              </span>
            ) : null}
          </Link>
          <Link
            href="/compare"
            className="font-serif text-3xl font-light text-muted"
          >
            Compare
            {compareCount > 0 ? (
              <span className="ml-2 align-top text-base tabular-nums text-foreground/70">
                ({compareCount})
              </span>
            ) : null}
          </Link>
        </nav>
      </div>
    </>
  );
}
