"use client";

import { GitCompare, Heart } from "lucide-react";
import { useCompare } from "@/context/CompareContext";
import { useWishlist } from "@/context/WishlistContext";
import { HeaderCountLink } from "@/components/layout/HeaderCountLink";

type HeaderListLinksProps = {
  transparent?: boolean;
};

export function HeaderWishlistLink({ transparent }: HeaderListLinksProps) {
  const { count } = useWishlist();

  return (
    <HeaderCountLink
      href="/favorites"
      label="Favorites"
      count={count}
      transparent={transparent}
      icon={Heart}
    />
  );
}

export function HeaderCompareLink({ transparent }: HeaderListLinksProps) {
  const { count } = useCompare();

  return (
    <HeaderCountLink
      href="/compare"
      label="Compare products"
      count={count}
      transparent={transparent}
      icon={GitCompare}
    />
  );
}
