import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The course was taken off the site on 2026-11-23 (Brittany): the courses become a blog, starting fresh.
      // Old course addresses go to the guides (2026-12-16).
      { source: "/course", destination: "/guides", permanent: false },
      { source: "/course/:path*", destination: "/guides", permanent: false },
      // Old static Local + Loud page (2026-11-10, old prices) replaced by the app route /local-loud on 2026-11-13.
      { source: "/local-loud.html", destination: "/local-loud", permanent: true },
    ];
  },
  async rewrites() {
    return [
      // Kewl landing page (2026-11-03): a standalone page, not in the nav or sitemap.
      { source: "/kewl", destination: "/kewl.html" },
    ];
  },
};

export default nextConfig;
