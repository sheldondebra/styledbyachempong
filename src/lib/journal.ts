import { createClient } from "@/lib/supabase/server";
import { JOURNAL_POSTS } from "@/lib/constants";
import type { DbJournalPost } from "@/lib/db/types";
import {
  getJournalArticleBySlug,
  JOURNAL_ARTICLES,
  type JournalArticleContent,
} from "@/lib/journal-seo";

export type JournalPost = {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  image: string;
  publishedAt?: string | null;
  readMinutes?: number;
};

function mapStaticPost(
  post: (typeof JOURNAL_POSTS)[number]
): JournalPost {
  const article = getJournalArticleBySlug(post.slug);
  return {
    id: String(post.id),
    title: post.title,
    slug: post.slug,
    category: post.category,
    excerpt: post.excerpt,
    image: post.image,
    publishedAt: article?.publishedAt ?? null,
    readMinutes: article?.readMinutes,
  };
}

function mapPost(row: DbJournalPost): JournalPost {
  const article = getJournalArticleBySlug(row.slug);
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    excerpt: row.excerpt ?? "",
    image: row.image_url ?? "/images/brand/trousers-lace.png",
    publishedAt: row.published_at ?? article?.publishedAt ?? null,
    readMinutes: article?.readMinutes,
  };
}

function staticPosts(): JournalPost[] {
  return JOURNAL_POSTS.map(mapStaticPost);
}

export async function fetchJournalPosts(): Promise<JournalPost[]> {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return staticPosts();
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("journal_posts")
      .select("*")
      .eq("published", true)
      .order("published_at", { ascending: false });

    if (error || !data?.length) {
      return staticPosts();
    }

    const dbPosts = data.map((row) => mapPost(row as DbJournalPost));
    const dbSlugs = new Set(dbPosts.map((p) => p.slug));
    const extras = staticPosts().filter((p) => !dbSlugs.has(p.slug));
    return [...dbPosts, ...extras];
  } catch {
    return staticPosts();
  }
}

export async function fetchJournalPostBySlug(
  slug: string
): Promise<(JournalPost & { content: JournalArticleContent | null }) | null> {
  const article = getJournalArticleBySlug(slug);
  const posts = await fetchJournalPosts();
  const post = posts.find((p) => p.slug === slug);

  if (!post) return null;

  if (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("journal_posts")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();

      if (data?.content && article) {
        return {
          ...post,
          content: {
            ...article,
            sections: [{ paragraphs: [data.content] }],
          },
        };
      }
    } catch {
      /* fall through to static article */
    }
  }

  return { ...post, content: article };
}

export function getJournalStaticSlugs() {
  return JOURNAL_ARTICLES.map((a) => a.slug);
}
