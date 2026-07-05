import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  INSTAGRAM_POSTS,
  SOCIAL,
  instagramPostUrl,
} from "@/lib/social";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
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

export function SocialSection() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="section-padding mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
            <div>
              <SectionLabel>Follow Us</SectionLabel>
              <h2 className="mt-3 font-serif text-3xl font-light tracking-tight md:text-4xl">
                Stay connected
              </h2>
              <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
                {SOCIAL.tiktok.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <SocialLinks />
                <div className="flex gap-8 text-[13px]">
                  <div>
                    <p className="font-medium tabular-nums">
                      {SOCIAL.tiktok.followers.toLocaleString()}
                    </p>
                    <p className="text-muted">TikTok followers</p>
                  </div>
                  <div>
                    <p className="font-medium tabular-nums">
                      {SOCIAL.tiktok.likes.toLocaleString()}
                    </p>
                    <p className="text-muted">TikTok likes</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={SOCIAL.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 border border-border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] transition-all hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  {SOCIAL.instagram.handle}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href={SOCIAL.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 border border-border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] transition-all hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  {SOCIAL.tiktok.handle}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden border border-border bg-foreground p-8 text-background lg:p-10">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/50">
                TikTok
              </p>
              <p className="mt-3 font-serif text-2xl font-light">
                {SOCIAL.tiktok.displayName}
              </p>
              <p className="mt-4 text-[14px] leading-relaxed text-white/70">
                Watch lookbooks, behind-the-scenes and styling tips from the
                studio.
              </p>
              <Link
                href={SOCIAL.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 bg-white px-6 py-3 text-[12px] font-medium uppercase tracking-[0.08em] text-foreground transition-opacity hover:opacity-90"
              >
                Watch on TikTok
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:mt-16 lg:gap-4">
          {INSTAGRAM_POSTS.slice(0, 10).map((post, index) => (
            <Reveal key={post.id} delay={index * 0.03}>
              <Link
                href={instagramPostUrl(post.shortcode)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View Instagram post ${index + 1}`}
                className="group relative block aspect-square overflow-hidden rounded-md bg-background"
              >
                <Image
                  src={post.image}
                  alt={`${SOCIAL.instagram.handle} post ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/35">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <InstagramIcon className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
