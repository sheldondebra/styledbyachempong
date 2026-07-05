"use client";

import { useEffect, useState } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import type { DbJournalPost } from "@/lib/db/types";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function JournalManager() {
  const [posts, setPosts] = useState<DbJournalPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "Style",
    excerpt: "",
    image_url: "",
    published: true,
  });

  async function loadPosts() {
    setLoading(true);
    const res = await fetch("/api/admin/journal");
    const data = await res.json();
    if (res.ok) setPosts(data);
    setLoading(false);
  }

  useEffect(() => {
    loadPosts();
  }, []);

  async function createPost(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/journal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setShowForm(false);
      setForm({
        title: "",
        slug: "",
        category: "Style",
        excerpt: "",
        image_url: "",
        published: true,
      });
      loadPosts();
    }
  }

  async function togglePublished(post: DbJournalPost) {
    await fetch(`/api/admin/journal/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !post.published }),
    });
    loadPosts();
  }

  async function deletePost(id: string) {
    if (!confirm("Delete this post?")) return;
    await fetch(`/api/admin/journal/${id}`, { method: "DELETE" });
    loadPosts();
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 bg-foreground px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-background"
        >
          <Plus className="h-4 w-4" />
          New post
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={createPost}
          className="space-y-4 border border-border bg-background p-6"
        >
          <input
            required
            placeholder="Title"
            value={form.title}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                title: e.target.value,
                slug: slugify(e.target.value),
              }))
            }
            className={inputClass}
          />
          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            className={inputClass}
          />
          <textarea
            placeholder="Excerpt"
            value={form.excerpt}
            onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
            className={inputClass}
          />
          <input
            placeholder="Image URL"
            value={form.image_url}
            onChange={(e) => setForm((f) => ({ ...f, image_url: e.target.value }))}
            className={inputClass}
          />
          <button
            type="submit"
            className="bg-foreground px-4 py-2 text-[12px] uppercase tracking-[0.08em] text-background"
          >
            Create post
          </button>
        </form>
      )}

      <div className="space-y-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="flex items-start justify-between gap-4 border border-border bg-background p-5"
          >
            <div>
              <p className="font-medium">{post.title}</p>
              <p className="mt-1 text-[12px] text-muted">
                {post.category} · {post.slug}
              </p>
              {post.excerpt && (
                <p className="mt-2 text-[13px] text-muted">{post.excerpt}</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => togglePublished(post)}
                className={`px-2 py-1 text-[11px] uppercase ${
                  post.published
                    ? "bg-green-100 text-green-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {post.published ? "Published" : "Draft"}
              </button>
              <button
                type="button"
                onClick={() => deletePost(post.id)}
                className="text-muted hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputClass =
  "w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground/30";
