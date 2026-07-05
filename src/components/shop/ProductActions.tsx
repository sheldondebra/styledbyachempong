"use client";

import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { Button } from "@/components/ui/Button";

type ProductActionsProps = {
  productId: string;
};

export function ProductActions({ productId }: ProductActionsProps) {
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      <AddToCartButton productId={productId} />
      <Button href="/cart" variant="outline">
        View Cart
      </Button>
    </div>
  );
}
