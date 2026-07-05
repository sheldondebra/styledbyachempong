import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  INSTAGRAM_POSTS,
  SOCIAL,
  instagramPostUrl,
} from "@/lib/social";
import { JOURNAL_SOCIAL_PROOF } from "@/lib/journal-seo";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function JournalSocialStrip() {
  return (
    <section className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:items-start lg:gap-16">
          <div>
            <SectionLabel>From social</SectionLabel>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-4xl">
              Style inspiration daily
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
              {JOURNAL_SOCIAL_PROOF.instagram.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6">
              <SocialLinks />
              <div className="flex gap-8 text-[13px]">
                <div>
                  <p className="font-medium tabular-nums">
                    {JOURNAL_SOCIAL_PROOF.tiktok.followers.toLocaleString()}+
                  </p>
                  <p className="text-muted">TikTok followers</p>
                </div>
                <div>
                  <p className="font-medium tabular-nums">
                    {JOURNAL_SOCIAL_PROOF.tiktok.likes.toLocaleString()}+
                  </p>
                  <p className="text-muted">TikTok likes</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={SOCIAL.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 border border-border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] transition-all hover:border-foreground hover:bg-foreground hover:text-background"
              >
                {JOURNAL_SOCIAL_PROOF.instagram.handle}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={SOCIAL.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 border border-border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] transition-all hover:border-foreground hover:bg-foreground hover:text-background"
              >
                {JOURNAL_SOCIAL_PROOF.tiktok.handle}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="border border-border bg-foreground p-6 text-background lg:p-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/50">
              TikTok
            </p>
            <p className="mt-2 font-serif text-xl font-light">
              {JOURNAL_SOCIAL_PROOF.tiktok.displayName}
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-white/70">
              {JOURNAL_SOCIAL_PROOF.tiktok.bio}
            </p>
            <Link
              href={SOCIAL.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-white px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-950 transition-opacity hover:opacity-90"
            >
              Watch on TikTok
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5 lg:mt-12 lg:gap-3">
          {INSTAGRAM_POSTS.slice(0, 10).map((post, index) => (
            <Link
              key={post.id}
              href={instagramPostUrl(post.shortcode)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${SOCIAL.instagram.handle} post ${index + 1}`}
              className="group relative block aspect-square overflow-hidden rounded-md bg-background"
            >
              <Image
                src={post.image}
                alt={`${SOCIAL.instagram.handle} editorial ${index + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 20vw"
              />
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/30" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
