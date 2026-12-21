import type { NextConfig } from "next";

// Files in /public have no content hash in their names, so they are served with max-age=0 and
// re-checked on every visit. Let browsers reuse them for a day, and serve a stale copy for a week
// while they re-check in the background.
const PUBLIC_ASSET_CACHE = "public, max-age=86400, stale-while-revalidate=604800";

const nextConfig: NextConfig = {
  async headers() {
    return ["/education/:path*", "/projects/:file([^/]+\\.webp)", "/fonts/:path*"].map((source) => ({
      source,
      headers: [{ key: "Cache-Control", value: PUBLIC_ASSET_CACHE }],
    }));
  },
  experimental: {
    staleTimes: {
      dynamic: 300,
      static: 300,
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "assets.aceternity.com",
      },
    ],
  },
};

export default nextConfig;
