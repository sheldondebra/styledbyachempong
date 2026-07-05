"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProductImage } from "@/components/ui/ProductImage";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { formatPrice } from "@/lib/products";
import type { DbProduct } from "@/lib/db/types";

export function ProductsManager() {
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadProducts() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load products");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function deleteProduct(id: string) {
    if (!confirm("Delete this product?")) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) loadProducts();
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-muted">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-[14px] text-muted">{products.length} products</p>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 bg-foreground px-4 py-2.5 text-[12px] font-medium uppercase tracking-[0.08em] text-background"
        >
          <Plus className="h-4 w-4" />
          Add product
        </Link>
      </div>

      <div className="overflow-x-auto border border-border bg-background">
        <table className="min-w-full text-left text-[13px]">
          <thead className="border-b border-border bg-surface text-[11px] uppercase tracking-[0.12em] text-muted">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-border last:border-0">
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-10 overflow-hidden bg-surface">
                      {product.image_url && (
                        <ProductImage
                          src={product.image_url}
                          alt={product.name}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      )}
                    </div>
                    <div>
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="font-medium hover:underline"
                      >
                        {product.name}
                      </Link>
                      <p className="text-[12px] text-muted">{product.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 text-muted">{product.category}</td>
                <td className="px-4 py-4">
                  {product.on_sale ? (
                    <span>
                      {formatPrice(Number(product.sale_price))}{" "}
                      <span className="text-muted line-through">
                        {formatPrice(Number(product.regular_price))}
                      </span>
                    </span>
                  ) : (
                    formatPrice(Number(product.regular_price))
                  )}
                </td>
                <td className="px-4 py-4">{product.stock_quantity}</td>
                <td className="px-4 py-4">
                  <StatusBadge status={product.status} />
                </td>
                <td className="px-4 py-4 text-right">
                  <button
                    type="button"
                    onClick={() => deleteProduct(product.id)}
                    className="text-muted hover:text-red-600"
                    aria-label="Delete product"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles =
    status === "published"
      ? "bg-green-100 text-green-800"
      : status === "draft"
        ? "bg-amber-100 text-amber-800"
        : "bg-gray-100 text-gray-600";

  return (
    <span className={`inline-block px-2 py-0.5 text-[11px] uppercase tracking-wide ${styles}`}>
      {status}
    </span>
  );
}
