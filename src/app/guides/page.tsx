import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "@/components/site";
import { livePosts } from "@/content/guides";

// The guides list (2026-12-06; Brittany: "call it guides instead of blog"). Only live posts show; drafts stay hidden until Brittany says go live.
// While nothing is live the page is noindex.

const posts = livePosts();

export const metadata: Metadata = {
  title: "Guides | Unbound24",
  description: "Guides to online marketing for home service businesses: getting found, reviews, branding, SEO and AEO.",
  alternates: { canonical: "/guides" },
  openGraph: { url: "/guides", images: [{ url: "/og/guides.png?v=1", width: 1200, height: 630, alt: "Guides" }] },
  robots: posts.length ? undefined : { index: false, follow: true },
};

export default function Guides() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav active="/guides" />
      <main className="max-w-[1200px] mx-auto px-4 sm:px-8 pt-12 pb-24 sm:pt-20">
        <span className="label tag">Guides</span>
        <h1 className="mt-5 font-display font-extrabold text-[40px] leading-[1] tracking-[-0.02em] sm:text-[64px]">Guides</h1>
        <p className="mt-5 text-[20px] leading-snug max-w-[52ch]">Online marketing for home service businesses.</p>
        {posts.length ? (
          <ul className="mt-12 rounded-[6px] border-2 border-border bg-surface">
            {posts.map((p) => (
              <li key={p.slug} className="border-b-2 border-border last:border-b-0">
                <a href={`/guides/${p.slug}`} className="block px-6 py-6 hover:bg-surface-2 transition-colors">
                  <p className="font-display font-extrabold text-[24px] leading-tight">{p.title}</p>
                  <p className="mt-2 text-[16px] leading-relaxed text-muted max-w-[70ch]">{p.description}</p>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-12 label text-muted">First guides coming soon.</p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
