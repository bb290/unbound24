import type { Metadata } from "next";
import { ChaosSpinner } from "@/components/ChaosSpinner";
import { BrandGuideWidget } from "@/components/brand-guide/BrandGuideWidget";
import { FocusOrBreak } from "@/components/FocusOrBreak";
import { SiteFooter, SiteNav } from "@/components/site";
import { Video } from "@/components/Video";
import { VIDEOS } from "@/content/videos";
import { H2, Label, Section } from "@/components/ui";

// Unbound24 home. Reordered 2026-12-04 so it reads as one story (Brittany: "make my home page make sense"):
// hero (who + what) → the problem (Chaos Spinner) → the fix (Local + Loud) → intro video → free brand guide → a break.
// The Value Vending Machine came off the page the same day and was deleted 2026-12-14 (Brittany: "Remove vending machine").
// Rules: no "book a call" buttons ever (sites pre-qualify with an assessment instead); we don't say our
// slogans, we just do them; we, not I (except B's own words); no em dashes; no invented numbers.

const MARQUEE = ["A website that books jobs", "Show up every week", "Reviews on repeat", "Keep local businesses local", "Done for you"];

const FQB = [
  ["Found.", "People search for you and find you."],
  ["Qualified.", "Quizzes, instant estimates and tools sort the right customers in."],
  ["Booked.", "They read your reviews and book online."],
];

// Same before → after lines as /local-loud (from her offer doc).
const SHIFTS = [
  { before: "\"Did I post? What should I post?\"", after: "Posts scheduled 4-8 weeks in advance" },
  { before: "Chasing business", after: "Scheduling jobs out for the next 4-8 weeks" },
  { before: "Decisions made out of desperation", after: "Decisions based on business priorities and customer needs" },
];

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells Google who we are. Only facts already on the site.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.unbound24.com/#org",
      name: "Unbound24",
      legalName: "Unbound Consulting LLC",
      url: "https://www.unbound24.com",
      logo: "https://www.unbound24.com/unbound-logo.png",
      email: "brittany@unbound24.com",
      description: "Online marketing and websites for local service businesses.",
    },
    { "@type": "WebSite", name: "Unbound24", url: "https://www.unbound24.com", publisher: { "@id": "https://www.unbound24.com/#org" } },
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav active="/" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 1. Hero: who it's for and what we do */}
      <header className="max-w-[1200px] mx-auto px-4 pt-12 pb-16 sm:px-8 sm:pt-20 sm:pb-24 grid gap-14 items-center lg:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col gap-6 min-w-0">
          <Label>Stop Chasing Business</Label>
          {/* Eyebrow, headline and the line under it are Brittany's words (2026-12-04/05); no highlight on the headline. */}
          <h1 className="font-display font-extrabold text-[44px] leading-[0.95] tracking-[-0.02em] sm:text-[72px] max-w-[15ch]">
            Online Marketing + Websites
          </h1>
          <p className="text-[22px] leading-snug max-w-[44ch] sm:text-[28px] text-pretty">
            We help customers find the trustworthy, hard working, local service business they want &amp; need.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="/local-loud" className="btn btn-cta">See Local + Loud</a>
            <a href="#brand-guide" className="btn btn-secondary">Free brand guide</a>
          </div>
        </div>

        {/* Found / Qualified / Booked: one panel on torn cyan paper (design C, Brittany 2026-12-06). */}
        <div className="relative max-w-[460px] w-full mx-auto lg:mx-0 lg:justify-self-end p-5 sm:p-7">
          <span aria-hidden="true" className="torn-paper absolute inset-0 bg-cyan" />
          <ol className="relative bg-surface border-2 border-border rounded-[6px]">
            {FQB.map(([t, b], i) => (
              <li key={t} className="grid grid-cols-[auto_1fr] gap-4 p-5 sm:px-6 border-b-2 border-border last:border-b-0">
                <span className="label self-start border-[1.5px] border-border rounded-[3px] px-1.5 py-0.5 mt-1.5">0{i + 1}</span>
                <div>
                  <p className="font-display font-extrabold text-[28px] leading-none">{t}</p>
                  <p className="mt-2 text-[16px] font-medium">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </header>

      {/* Marquee */}
      {/* Slimmer, in the mono label type (design C, 2026-12-06). */}
      <div className="overflow-hidden border-y-2 border-border bg-cyan text-ink py-2.5" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0">
              {MARQUEE.map((m) => (
                <span key={m + k} className="label flex items-center !text-[14px] whitespace-nowrap px-6">
                  {m}<span className="ml-12 inline-block w-2 h-2 bg-ink" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. The problem: the Chaos Spinner. Its "Trade the wheel for a system" button drops to the fix below. */}
      <section id="spin" className="scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-4 py-16 sm:px-8 sm:py-24">
          <ChaosSpinner ctaHref="#local-loud" />
        </div>
      </section>

      {/* 3. The fix: Local + Loud */}
      <Section id="local-loud" tinted>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] items-center">
          <div className="flex flex-col gap-6 min-w-0">
            {/* Copy is Brittany's (2026-12-05). */}
            <span className="label self-start text-ink tag">Custom Online Marketing System</span>
            <H2>Local + <span className="torn bg-cyan">Loud</span></H2>
            <p className="text-[22px] leading-snug max-w-[34ch] sm:text-[26px] font-semibold">
              Get my entire system, retrofitted to your business.
            </p>
            <p className="text-[18px] leading-relaxed max-w-[48ch]">In 12 weeks, you&apos;ll have a simple system to consistently book jobs you want, with people you like, at margins you deserve.</p>
            <div className="flex flex-wrap gap-3">
              <a href="/local-loud" className="btn btn-cta">See how it works</a>
              <a href="/local-loud#apply" className="btn btn-secondary">Apply</a>
            </div>
          </div>

          <ul className="flex flex-col gap-4 min-w-0">
            {SHIFTS.map((s) => (
              <li key={s.after} className="grid gap-2 sm:grid-cols-[1fr_auto_1fr] items-center">
                <span className="rounded-[6px] border-2 border-border bg-surface px-4 py-3 text-[16px] text-muted line-through decoration-2">{s.before}</span>
                <span aria-hidden="true" className="justify-self-center font-display font-extrabold text-[22px] rotate-90 sm:rotate-0">→</span>
                <span className="sticker-sm rounded-[6px] bg-teal text-ink px-4 py-3 text-[16px] font-bold">{s.after}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 4. Intro video (Brittany, 2026-11-14): shows once its YouTube id is in src/content/videos.ts. */}
      {VIDEOS.home && (
        <Section id="video">
          <Video id={VIDEOS.home} title="Hi, this is B." />
        </Section>
      )}

      {/* 5. The free starting point: the brand guide widget (Brittany, 2026-11-14). The quote beside it came off 2026-12-04. */}
      <Section id="brand-guide" tinted={!!VIDEOS.home}>
        <div className="max-w-[820px] mx-auto">
          <BrandGuideWidget />
        </div>
      </Section>

      {/* 6. Get sh*t done / Take a break: the Beast Mode Timer and the skater in pop-ups (Brittany, 2026-11-14) */}
      <Section id="dude">
        <FocusOrBreak />
      </Section>

      <SiteFooter />
    </div>
  );
}
