"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import type { DbProduct } from "@/lib/db/types";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

type ProductFormProps = {
  product?: DbProduct;
};

export function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: product?.name ?? "",
    slug: product?.slug ?? "",
    category: product?.category ?? "Ladies",
    image_url: product?.image_url ?? "",
    regular_price: product?.regular_price?.toString() ?? "",
    sale_price: product?.sale_price?.toString() ?? "",
    on_sale: product?.on_sale ?? false,
    stock_quantity: product?.stock_quantity?.toString() ?? "10",
    status: product?.status ?? "draft",
    description: product?.description ?? "",
    featured: product?.featured ?? false,
  });

  function updateField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key === "name" && !product) {
        next.slug = slugify(String(value));
      }
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const url = product
        ? `/api/admin/products/${product.id}`
        : "/api/admin/products";
      const method = product ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <Field label="Product name">
        <input
          required
          value={form.name}
          onChange={(e) => updateField("name", e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Slug">
        <input
          required
          value={form.slug}
          onChange={(e) => updateField("slug", e.target.value)}
          className={inputClass}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Category">
          <input
            value={form.category}
            onChange={(e) => updateField("category", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Status">
          <select
            value={form.status}
            onChange={(e) =>
              updateField("status", e.target.value as typeof form.status)
            }
            className={inputClass}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </Field>
      </div>
      <Field label="Image URL">
        <input
          required
          value={form.image_url}
          onChange={(e) => updateField("image_url", e.target.value)}
          className={inputClass}
          placeholder="https://..."
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Regular price (₵)">
          <input
            required
            type="number"
            min="0"
            step="0.01"
            value={form.regular_price}
            onChange={(e) => updateField("regular_price", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Sale price (₵)">
          <input
            type="number"
            min="0"
            step="0.01"
            value={form.sale_price}
            onChange={(e) => updateField("sale_price", e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Stock">
          <input
            type="number"
            min="0"
            value={form.stock_quantity}
            onChange={(e) => updateField("stock_quantity", e.target.value)}
            className={inputClass}
          />
        </Field>
      </div>
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-[13px]">
          <input
            type="checkbox"
            checked={form.on_sale}
            onChange={(e) => updateField("on_sale", e.target.checked)}
            className="h-4 w-4"
          />
          On sale
        </label>
        <label className="flex items-center gap-2 text-[13px]">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => updateField("featured", e.target.checked)}
            className="h-4 w-4"
          />
          Featured on homepage
        </label>
      </div>
      <Field label="Description">
        <textarea
          rows={4}
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          className={inputClass}
        />
      </Field>
      {error && <p className="text-[13px] text-red-600">{error}</p>}
      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 bg-foreground px-6 py-3 text-[12px] font-medium uppercase tracking-[0.08em] text-background disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {product ? "Save changes" : "Create product"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="border border-border px-6 py-3 text-[12px] font-medium uppercase tracking-[0.08em]"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-[12px] font-medium uppercase tracking-[0.1em]">
        {label}
      </label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

const inputClass =
  "w-full border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground/30";
