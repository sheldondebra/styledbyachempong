import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock } from "lucide-react";
import { JournalContactSection } from "@/components/journal/JournalContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  fetchJournalPostBySlug,
  fetchJournalPosts,
  getJournalStaticSlugs,
} from "@/lib/journal";
import { buildJournalArticleJsonLd } from "@/lib/journal-seo";
import { buildBreadcrumbJsonLd, createMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getJournalStaticSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchJournalPostBySlug(slug);
  if (!post?.content) return {};

  return createMetadata({
    title: post.title,
    description: post.content.metaDescription,
    path: `/journal/${slug}`,
    image: post.image,
    imageAlt: post.title,
    keywords: post.content.keywords,
    openGraphType: "article",
  });
}

export default async function JournalArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = await fetchJournalPostBySlug(slug);

  if (!post?.content) notFound();

  const { content } = post;
  const related = (await fetchJournalPosts())
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          buildJournalArticleJsonLd(content),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Journal", path: "/journal" },
            { name: post.title, path: `/journal/${slug}` },
          ]),
        ]}
      />

      <article>
        <header className="border-b border-border bg-surface/40 pt-28 pb-12 md:pt-36 md:pb-14">
          <div className="mx-auto max-w-3xl px-6 lg:px-10">
            <Link
              href="/journal"
              className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-foreground"
            >
              ← Journal
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.18em] text-muted">
              <span>{content.category}</span>
              <span aria-hidden>·</span>
              <time dateTime={content.publishedAt}>
                {new Date(content.publishedAt).toLocaleDateString("en-GH", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span aria-hidden>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3 w-3" strokeWidth={1.5} />
                {content.readMinutes} min read
              </span>
            </div>
            <h1 className="mt-4 font-serif text-4xl font-light leading-[1.12] tracking-tight md:text-5xl">
              {content.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted">
              {content.excerpt}
            </p>
          </div>
        </header>

        <div className="relative mx-auto aspect-[21/9] max-w-5xl overflow-hidden px-6 pt-10 lg:px-10">
          <div className="relative h-full min-h-[220px] w-full overflow-hidden bg-surface sm:min-h-[280px]">
            <Image
              src={content.image}
              alt={content.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
            />
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 py-12 lg:px-10 lg:py-16">
          <div className="prose-spacing space-y-8">
            {content.sections.map((section, index) => (
              <div key={index}>
                {section.heading ? (
                  <h2 className="font-serif text-2xl font-light tracking-tight">
                    {section.heading}
                  </h2>
                ) : null}
                <div className={section.heading ? "mt-4 space-y-4" : "space-y-4"}>
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className="text-[15px] leading-[1.85] text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-10">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 border border-border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            >
              Shop collection
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
            <Link
              href="/bespoke"
              className="inline-flex items-center gap-2 border border-border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors hover:border-foreground"
            >
              Bespoke atelier
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] transition-colors hover:border-foreground"
            >
              Contact studio
            </Link>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="border-t border-border bg-surface/30">
            <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
              <h2 className="font-serif text-2xl font-light tracking-tight md:text-3xl">
                Continue reading
              </h2>
              <div className="mt-8 grid gap-8 md:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/journal/${item.slug}`}
                    className="group block"
                  >
                    <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
                      {item.category}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-light leading-snug transition-colors group-hover:text-foreground/80">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted">
                      {item.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </article>

      <JournalContactSection />
    </>
  );
}
