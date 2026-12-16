import type { MetadataRoute } from "next";
import { livePosts } from "@/content/guides";

const BASE = "https://www.unbound24.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/local-loud`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/websites`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/projects`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/resources`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/guides`, changeFrequency: "weekly", priority: 0.8 },
    ...livePosts().map((p) => ({ url: `${BASE}/guides/${p.slug}`, lastModified: p.updated, changeFrequency: "monthly" as const, priority: 0.9 })),
  ];
}
