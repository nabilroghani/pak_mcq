import { nextRedirects } from "./src/data/redirects.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Force title, description and robots into <head> for crawlers (Next.js 15 streaming metadata).
  htmlLimitedBots: /.*/,
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "5000",
        pathname: "/**",
      },
    ],
    unoptimized: true,
  },
  async rewrites() {
    const apiOrigin = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/api\/?$/, "") || "http://localhost:5000";
    return [
      {
        source: "/api/:path*",
        destination: `${apiOrigin}/api/:path*`,
      },
    ];
  },
  async redirects() {
    // All permanent redirects live in src/data/redirects.mjs (shared with the sitemap).
    return nextRedirects();
  },
};

export default nextConfig;
