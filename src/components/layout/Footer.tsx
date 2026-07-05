"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe, Mail } from "lucide-react";
import {
  COLLECTION_CATEGORIES,
  FOOTER_HELP,
  FOOTER_SHOP,
} from "@/lib/constants";
import { BRAND_TAGLINE, SOCIAL } from "@/lib/social";
import { CONTACT } from "@/lib/contact";
import { SocialLinks } from "@/components/ui/SocialLinks";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M16.5 3c.6 3.1 2.6 5.5 5.5 5.8v4.1c-2 0-3.9-.6-5.5-1.7v7.2c0 4.2-3.4 7.6-7.6 7.6S1.3 22.6 1.3 18.4s3.4-7.6 7.6-7.6c.4 0 .8 0 1.2.1v4.4c-.4-.2-.8-.3-1.2-.3-1.8 0-3.2 1.4-3.2 3.2s1.4 3.2 3.2 3.2 3.2-1.4 3.2-3.2V3h3.4z" />
    </svg>
  );
}

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function FooterIconLink({
  href,
  icon: Icon,
  label,
  external,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  external?: boolean;
}) {
  return (
    <li>
      <Link
        href={href}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className="group flex items-center gap-3 text-[14px] text-white/65 transition-colors hover:text-white"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/50 transition-colors group-hover:border-white/30 group-hover:text-white">
          <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
        </span>
        <span className="min-w-0 flex-1 leading-snug">{label}</span>
        {external && (
          <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
        )}
      </Link>
    </li>
  );
}

function FooterLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const className =
    "group inline-flex items-center gap-1 text-[14px] text-white/65 transition-colors hover:text-white";

  if (external) {
    return (
      <li>
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {children}
          <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
        </Link>
      </li>
    );
  }

  return (
    <li>
      <Link href={href} className={className}>
        {children}
      </Link>
    </li>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);
  const [subscribeMessage, setSubscribeMessage] = useState("");

  async function handleNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;

    setSubscribing(true);
    setSubscribeMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setSubscribeMessage("You're subscribed. Thank you!");
      setEmail("");
    } catch (err) {
      setSubscribeMessage(
        err instanceof Error ? err.message : "Subscription failed"
      );
    } finally {
      setSubscribing(false);
    }
  }

  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,420px)] lg:items-end lg:gap-16">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/45">
                Newsletter
              </p>
              <h2 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-[2.5rem] md:leading-tight">
                Be first to know
              </h2>
              <p className="mt-4 max-w-md text-[14px] leading-relaxed text-white/55">
                New drops, lookbooks and studio notes — delivered to your inbox.
              </p>
            </div>

            <form
              onSubmit={handleNewsletter}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="min-w-0 flex-1 border border-white/20 bg-transparent px-4 py-3.5 text-[14px] text-white outline-none transition-colors placeholder:text-white/35 focus:border-white/50"
              />
              <button
                type="submit"
                disabled={subscribing}
                className="shrink-0 bg-background px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.1em] text-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {subscribing ? "…" : "Subscribe"}
              </button>
            </form>
            {subscribeMessage && (
              <p className="mt-3 text-[13px] text-white/60">{subscribeMessage}</p>
            )}
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/logo.png"
                alt="Styled by Acheampong"
                width={1024}
                height={286}
                className="h-11 w-auto shrink-0 object-contain object-left brightness-0 invert sm:h-12"
              />
            </Link>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-white/55">
              {BRAND_TAGLINE}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <SocialLinks variant="light" />
              <div className="hidden h-4 w-px bg-white/15 sm:block" />
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-white/45">
                <span>{SOCIAL.tiktok.followers} TikTok followers</span>
                <span className="hidden sm:inline">·</span>
                <span>{SOCIAL.tiktok.likes.toLocaleString()} likes</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <FooterColumn title="Shop">
              {FOOTER_SHOP.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </FooterColumn>

            <FooterColumn title="Collections">
              {COLLECTION_CATEGORIES.map((cat) => (
                <FooterLink key={cat.slug} href={cat.href}>
                  {cat.label}
                </FooterLink>
              ))}
            </FooterColumn>

            <FooterColumn title="Customer Care">
              {FOOTER_HELP.map((link) => (
                <FooterLink key={link.label} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </FooterColumn>

            <FooterColumn title="Connect">
              <FooterIconLink
                href={`mailto:${CONTACT.email}`}
                icon={Mail}
                label={CONTACT.email}
              />
              <FooterIconLink
                href={SOCIAL.instagram.url}
                icon={InstagramIcon}
                label={SOCIAL.instagram.handle}
                external
              />
              <FooterIconLink
                href={SOCIAL.tiktok.url}
                icon={TikTokIcon}
                label={SOCIAL.tiktok.handle}
                external
              />
              <FooterIconLink
                href={SOCIAL.website.url}
                icon={Globe}
                label={SOCIAL.website.label}
                external
              />
            </FooterColumn>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-6 py-6 text-[12px] text-white/40 sm:gap-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <p className="text-center lg:text-left">
            © {new Date().getFullYear()} Acheampong Clothings. All rights
            reserved.
          </p>

          <Image
            src="/payments/paystack-secured.png"
            alt="Secured by Paystack"
            width={972}
            height={227}
            className="h-auto w-full max-w-[180px] shrink-0 object-contain opacity-80 sm:max-w-[200px]"
            sizes="200px"
          />

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:justify-end">
            <Link href="/privacy" className="transition-colors hover:text-white/70">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white/70">
              Terms
            </Link>
            <span className="hidden h-3 w-px bg-white/15 sm:block" />
            <span className="uppercase tracking-[0.14em] text-white/55">
              #StyleInnovator
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
