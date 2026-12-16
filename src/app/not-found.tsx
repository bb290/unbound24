import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "@/components/site";

export const metadata: Metadata = { title: "Page not found | Unbound24" };

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteNav active="" />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-20 sm:py-28 flex flex-col items-start gap-6">
        <span className="label tag">404</span>
        <h1 className="font-display font-extrabold text-[44px] leading-[0.95] tracking-[-0.02em] sm:text-[72px] max-w-[14ch]">
          This page <span className="torn bg-cyan">moved out</span>
        </h1>
        <p className="text-[20px] leading-relaxed">Here&apos;s where everyone else went.</p>
        <div className="flex flex-wrap gap-3">
          <a href="/local-loud" className="btn btn-cta">Local + Loud</a>
          <a href="/websites" className="btn btn-secondary">Websites</a>
          <a href="/guides" className="btn btn-secondary">Guides</a>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
