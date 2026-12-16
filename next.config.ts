import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The course was taken off the site on 2026-11-23 (Brittany): the courses become a blog, starting fresh.
      // Old course addresses go to the guides (2026-12-16).
      { source: "/course", destination: "/guides", permanent: false },
      { source: "/course/:path*", destination: "/guides", permanent: false },
      // Local + Loud became the home page (2026-12-16). Browsers carry #apply over, so old /local-loud#apply links still work.
      { source: "/local-loud", destination: "/", permanent: true },
      { source: "/local-loud.html", destination: "/", permanent: true },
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
