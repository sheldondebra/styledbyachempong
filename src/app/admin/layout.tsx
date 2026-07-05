import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({ noIndex: true, title: "Admin" });

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
