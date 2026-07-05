import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import type { JournalPost } from "@/lib/journal";

export function JournalPostGrid({ posts }: { posts: JournalPost[] }) {
  return (
    <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
      {posts.map((post) => (
        <article key={post.id} className="group flex flex-col">
          <Link
            href={`/journal/${post.slug}`}
            className="relative block aspect-[4/3] overflow-hidden bg-surface"
          >
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </Link>
          <div className="mt-6 flex flex-1 flex-col">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.18em] text-muted">
              <span>{post.category}</span>
              {post.readMinutes ? (
                <>
                  <span aria-hidden className="text-border">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" strokeWidth={1.5} />
                    {post.readMinutes} min read
                  </span>
                </>
              ) : null}
            </div>
            <h2 className="mt-2 font-serif text-2xl font-light leading-snug tracking-tight">
              <Link
                href={`/journal/${post.slug}`}
                className="transition-colors hover:text-foreground/80"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              {post.excerpt}
            </p>
            <Link
              href={`/journal/${post.slug}`}
              className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-foreground transition-all group-hover:gap-2.5"
            >
              Read article
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
