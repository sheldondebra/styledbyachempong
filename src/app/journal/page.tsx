import type { Metadata } from "next";
import { JournalContactSection } from "@/components/journal/JournalContactSection";
import { JournalIntro } from "@/components/journal/JournalIntro";
import { JournalPostGrid } from "@/components/journal/JournalPostGrid";
import { JournalSocialStrip } from "@/components/journal/JournalSocialStrip";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { fetchJournalPosts } from "@/lib/journal";
import {
  buildJournalBlogJsonLd,
  JOURNAL_FAQ,
  JOURNAL_SEO,
} from "@/lib/journal-seo";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  createMetadata,
} from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: JOURNAL_SEO.title,
  description: JOURNAL_SEO.description,
  path: "/journal",
  keywords: [...JOURNAL_SEO.keywords],
  openGraphType: "website",
});

export default async function JournalPage() {
  const posts = await fetchJournalPosts();

  return (
    <>
      <JsonLd
        data={[
          buildJournalBlogJsonLd(posts),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Journal", path: "/journal" },
          ]),
          buildFaqJsonLd([...JOURNAL_FAQ]),
        ]}
      />

      <PageHeader
        eyebrow="Journal"
        title="Style. Grooming. Inspiration. Advice."
        description={JOURNAL_SEO.description}
      />

      <JournalIntro />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              Latest articles
            </p>
            <h2 className="mt-2 font-serif text-2xl font-light tracking-tight md:text-3xl">
              Guides from the Accra atelier
            </h2>
          </div>
          <p className="max-w-sm text-[13px] leading-relaxed text-muted">
            {posts.length} articles on unisex style, bespoke tailoring, and Ghana
            fashion — updated alongside our Instagram and TikTok channels.
          </p>
        </div>
        <JournalPostGrid posts={posts} />
      </section>

      <JournalSocialStrip />
      <JournalContactSection />
    </>
  );
}
