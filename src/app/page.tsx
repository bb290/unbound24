import type { Metadata } from "next";
import Image from "next/image";
import { ApplyForm } from "@/components/ApplyForm";
import { BeforeAfter } from "@/components/BeforeAfter";
import { ChaosSpinner } from "@/components/ChaosSpinner";
import { FocusOrBreak } from "@/components/FocusOrBreak";
import { LoudIntro } from "@/components/LoudIntro";
import { LoudLoop } from "@/components/LoudLoop";
import { ResultsSlides } from "@/components/ResultsSlides";
import { SiteFooter, SiteNav } from "@/components/site";
import { Check, Cross, H2, Section } from "@/components/ui";

// The one landing page (Brittany, 2026-12-16: "Combine home page with Local & Loud Page, so its just 1 primary landing page").
// hero → Chaos Spinner (the problem) → Local + Loud start to finish (offer doc, her words) → Initial Intake Form → a break. (The free brand guide lives on /websites.)
// /local-loud redirects here. Written as "I" ("we" only where it means you and me together).
// Rules: no "book a call" buttons ever; we don't say our slogans, we just do them; no em dashes; no invented numbers.

const MARQUEE = ["A website that books jobs", "Show up every week", "Reviews on repeat", "Keep local businesses local", "Done for you"];

export const metadata: Metadata = {
  description: "A custom online marketing system for local service businesses. In 12 weeks, you'll have a simple system to consistently book jobs you want, with people you like.",
  alternates: { canonical: "/" },
};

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

function Arrow() {
  return (
    <svg viewBox="0 0 32 32" className="inline-block align-middle w-10 h-10 sm:w-12 sm:h-12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 16h22" /><path d="M19 9l7 7-7 7" /></svg>
  );
}

// Brittany's results (2026-12-16). Review counts come from each business's Google review file, 2026 to date (Dec 16): update both together.
const PROJECTS_2026 = [
  { name: "Sagareus", results: ["Generated 96 Google reviews", "Consistently produce 12-18 qualified inbound leads a month"] },
  { name: "French Roofing", results: ["Generated 25 Google reviews", "Consistently produce 3-6 roof assessment requests per week"] },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip">
      <SiteNav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 1. Hero: who it's for and what we do */}
      <header className="max-w-[1200px] mx-auto px-4 pt-16 pb-16 sm:px-8 sm:pt-28 sm:pb-28 flex flex-col items-center text-center gap-6">
        <span className="label tag">Stop Chasing Business</span>
        {/* Brittany's words (2026-12-16): centered, text only, written as "I". */}
        <h1 className="font-display font-extrabold text-[44px] leading-[0.95] tracking-[-0.02em] sm:text-[72px] max-w-[15ch] text-balance">
          Marketing for Local Service Businesses
        </h1>
        <p className="text-[22px] leading-snug max-w-[40ch] sm:text-[28px] text-balance">
          I help customers find the trustworthy, hard working, local service business they want &amp; need.
        </p>
        <a href="#local-loud" className="btn btn-cta mt-2">Learn More</a>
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

      {/* 3. Local + Loud: the promise. Copy is Brittany's (2026-12-05). */}
      <LoudIntro />

      {/* I ❤️ local business, with her photo (Brittany's words, 2026-12-16; was "Why me") */}
      <Section id="why">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center">
          <div className="relative max-w-[460px] mx-auto w-full">
            <span aria-hidden="true" className="absolute -inset-3 rounded-[6px] bg-[#FFB27A] border-2 border-ink translate-x-3 translate-y-3" />
            <div className="relative sticker rounded-[6px] overflow-hidden bg-surface">
              <Image src="/about/brittany.jpg" alt="Brittany in sunglasses and a blue tank top, arm around a carved wooden statue" width={1100} height={1088} sizes="460px" className="w-full h-auto block" />
            </div>
            <span className="absolute -top-4 right-4 rounded-[4px] bg-cyan border-2 border-ink text-ink px-3 py-1.5 font-display font-extrabold text-[17px]">Hi, this is B.</span>
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="font-display font-extrabold text-[34px] leading-[1.05] tracking-[-0.01em] sm:text-[50px]"><span className="torn bg-cyan !px-[.35em]">I <span role="img" aria-label="love">❤️</span> local business.</span></h2>
            <div className="flex flex-col gap-4 text-[19px] leading-relaxed">
              <p>I also love marketing &amp; sales, working with awesome people, and providing solid services to the local community.</p>
              <p>I&apos;ve owned and operated my own local service business since 2012 (still do!) and worked with dozens of local businesses setting up their marketing → sales system, from super simple to overly complex.</p>
              <p>I can&apos;t tell you what I enjoy the most: helping small business owners generate higher margins, free up time, increase confidence, or build out the next idea!</p>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-display font-extrabold text-[26px] leading-tight sm:text-[30px]">2026 Projects</h3>
              {PROJECTS_2026.map((b) => (
                <div key={b.name} className="flex flex-col gap-2.5">
                  <p className="font-bold text-[19px] leading-snug">{b.name}</p>
                  <ul className="flex flex-col gap-2.5">
                    {b.results.map((t) => (
                      <li key={t} className="flex gap-2.5 text-[18px] leading-snug"><Check fill="#FFB27A" className="w-6 h-6" />{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Results ARE Typical: three slides that tee up the loop (Brittany, 2026-12-16) */}
      <Section id="components" tinted>
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3 items-center text-center">
            <H2>Results ARE Typical</H2>
            <p className="text-[21px] leading-snug sm:text-[26px]">You can&apos;t beat the guy who won&apos;t quit.</p>
          </div>
          <ResultsSlides />
        </div>
      </Section>

      {/* The loop */}
      <Section id="cycle">
        <div className="flex flex-col gap-3 items-center text-center mb-12">
          <p className="font-display font-bold text-[22px] sm:text-[28px]">Presenting...</p>
          <h2 className="font-display font-extrabold text-[40px] leading-[1] tracking-[-0.02em] sm:text-[64px]">The Local + Loud Loop!</h2>
          <p className="text-[19px] leading-relaxed sm:text-[22px]">Work creates content. Content creates work. <b>Fun fact: it never ends.</b></p>
        </div>
        <LoudLoop />
      </Section>

      {/* Before → After: one slider, frown to happy face */}
      <Section id="shifts" tinted>
        <div className="flex flex-col gap-10">
          <div className="text-center"><H2>Before <Arrow /> After</H2></div>
          <BeforeAfter />
        </div>
      </Section>

      {/* Who it's for */}
      <Section id="fit">
        <div className="text-center mb-10"><H2>Is Local + Loud Right for You?</H2></div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[6px] bg-surface border-2 border-border p-6 sm:p-8 flex flex-col gap-4">
            <h3 className="font-display font-bold text-[34px] leading-none text-center">Yes</h3>
            <ul className="flex flex-col gap-2.5">
              {["Owner operators of local service based businesses", "1+ year in business", "$750k+ Gross Revenue / year"].map((i) => (
                <li key={i} className="flex gap-2.5 leading-snug text-[18px]"><Check />{i}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[6px] bg-surface border-2 border-border p-6 sm:p-8 flex flex-col gap-4">
            <h3 className="font-display font-bold text-[34px] leading-none text-center">No</h3>
            <ul className="flex flex-col gap-2.5 text-[18px]">
              <li className="flex gap-2.5 leading-snug"><Cross />Brand new businesses still figuring out what they do</li>
              <li className="flex gap-2.5 leading-snug"><Cross />Operators who don&apos;t care about their customers, employees or the quality of their service</li>
              <li className="flex gap-2.5 leading-snug"><Cross />Operators expecting results in 90 days or less</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Next step: the intake form (the anchor stays #apply) */}
      <Section id="apply" tinted>
        <div className="max-w-[820px] mx-auto flex flex-col gap-8">
          <div className="text-center"><H2>Initial Intake Form</H2></div>
          <ApplyForm />
        </div>
      </Section>

      {/* Get sh*t done / Take a break: the Beast Mode Timer and the skater in pop-ups (Brittany, 2026-11-14) */}
      <Section id="dude">
        <FocusOrBreak />
      </Section>

      <SiteFooter />
    </div>
  );
}
