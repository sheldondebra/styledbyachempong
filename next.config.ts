import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Legacy list — still required for Turbopack in some Next.js versions
    domains: [
      "styledbyachempong.com",
      "www.styledbyachempong.com",
      "images.unsplash.com",
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "styledbyachempong.com",
      },
      {
        protocol: "https",
        hostname: "www.styledbyachempong.com",
      },
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
