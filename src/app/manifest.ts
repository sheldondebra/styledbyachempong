import type { MetadataRoute } from "next";
import { SEO, getSiteUrl, resolveSeoImage } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SEO.siteName,
    short_name: "SBA",
    description: SEO.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0a0a0a",
    lang: "en-GH",
    icons: [
      {
        src: resolveSeoImage("/favicon.png"),
        sizes: "367x367",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
