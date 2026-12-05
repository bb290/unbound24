import type { Metadata } from "next";
import Image from "next/image";
import { ApplyForm } from "@/components/ApplyForm";
import { LoudFlywheel } from "@/components/LoudFlywheel";
import { SiteFooter, SiteNav } from "@/components/site";
import { Check, Cross, H2, Section } from "@/components/ui";

// Local + Loud, the 12-week intro program (live 2026-12-03). Built from Brittany's finished SEEN offer doc
// (~/Unbound/SEEN/Offer doc draft – Brittany.md) in her words, written as "I", drafted at /local-loud-draft and approved
// ("go live"). Why me uses her photo (statue kept at her request; the Manitou sign cropped out, location data stripped).
// Ends in the Apply form (ApplyForm → /api/apply → Notion CRM "Application" + email). The previous page is in git.

export const metadata: Metadata = {
  title: "Local + Loud | Unbound24",
  description:
    "Local + Loud: a custom online marketing system for home service businesses. Get my entire system, retrofitted to your business. In 12 weeks, you'll have a simple system to consistently book jobs you want, with people you like, at margins you deserve.",
  alternates: { canonical: "/local-loud" },
  openGraph: { url: "/local-loud", images: [{ url: "/og/local-loud.png?v=4", width: 1200, height: 630, alt: "Local + Loud" }] },
};

type IconName = "align" | "repeat" | "infinity" | "megaphone" | "browser" | "dashboard" | "star" | "spark" | "squiggle" | "arrow";
function Icon({ name, className = "w-7 h-7" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    align: <><circle cx="16" cy="16" r="12" /><circle cx="16" cy="16" r="7" /><circle cx="16" cy="16" r="2" fill="currentColor" /></>,
    repeat: <><path d="M6 13a10 10 0 0 1 18-4" /><path d="M24 4v5h-5" /><path d="M26 19a10 10 0 0 1-18 4" /><path d="M8 28v-5h5" /></>,
    infinity: <path d="M10 11c-3 0-6 2.2-6 5s3 5 6 5c5 0 7-10 12-10 3 0 6 2.2 6 5s-3 5-6 5c-5 0-7-10-12-10z" />,
    megaphone: <><path d="M4 13v6h4l11 6V7L8 13H4z" /><path d="M23 12.5a5 5 0 0 1 0 7" /><path d="M8 19l2 7h3l-1.5-6.2" /></>,
    browser: <><rect x="3" y="5" width="26" height="22" rx="3" /><path d="M3 11h26" /><circle cx="7.5" cy="8" r=".8" fill="currentColor" /><circle cx="10.5" cy="8" r=".8" fill="currentColor" /><path d="M9 17h9M9 21h14" /></>,
    dashboard: <><rect x="3" y="4" width="11" height="11" rx="2" /><rect x="18" y="4" width="11" height="7" rx="2" /><rect x="18" y="15" width="11" height="13" rx="2" /><rect x="3" y="19" width="11" height="9" rx="2" /></>,
    star: <path d="M16 3l3.8 8 8.7 1-6.4 6 1.7 8.6L16 22.3 8.2 26.6 9.9 18l-6.4-6 8.7-1z" />,
    spark: <><path d="M16 2v8M16 22v8M2 16h8M22 16h8" /><path d="M7 7l4 4M21 21l4 4M25 7l-4 4M11 21l-4 4" /></>,
    squiggle: <path d="M2 18c4-8 6-8 9 0s5 8 9 0 6-8 10 0" />,
    arrow: <><path d="M4 16h22" /><path d="M19 9l7 7-7 7" /></>,
  };
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
  );
}

const FOR_YOU = [
  { line: "\"Maybe I should quit this & get a job.\"", fill: "bg-cyan", tilt: "-rotate-1" },
  { line: "One month it's \"this is awesome, we should hire!\" The next it's \"This sucks, we can't make payroll.\"", fill: "bg-surface", tilt: "rotate-1" },
  { line: "You're chasing business, with constant worry and rollercoaster emotions.", fill: "bg-lilac", tilt: "-rotate-[0.5deg]" },
  { line: "\"Did I post? What should I post? Do I need to learn TikTok dances?? Did I ask for a review?\"", fill: "bg-surface", tilt: "rotate-[0.5deg]" },
  { line: "You've tried an agency or ads, and there was no cohesion or consistency to it.", fill: "bg-teal", tilt: "-rotate-1" },
  { line: "You're at your desk before a job trying to fix the website, and it just feels scattered and all over the place.", fill: "bg-surface", tilt: "rotate-1" },
];

const SHIFTS = [
  { before: "\"Did I post? What should I post?\"", after: "Posts scheduled 4-8 weeks in advance" },
  { before: "Chasing business", after: "Scheduling jobs out for the next 4-8 weeks" },
  { before: "Decisions made out of desperation", after: "Decisions based on business priorities and customer needs" },
];

const COMPONENTS: { name: string; fill: string; icon: IconName; what: string; why: string; changes: string }[] = [
  {
    name: "Alignment",
    fill: "bg-cyan",
    icon: "align",
    what: "Customer, service, marketing and sales.",
    why: "When content doesn't match the website, the website doesn't match the sales process, and the sales process doesn't match the service, the entire customer experience is off. You close the wrong customer, expectations are not met, everyone is frustrated.",
    changes: "Brand, service and customer stay aligned.",
  },
  {
    name: "Consistency",
    fill: "bg-teal",
    icon: "repeat",
    what: "Systemized posting to social and your website, and systemized feedback and review requests.",
    why: "",
    changes: "You build trust through consistent posting, reviews, and SEO/AEO ranking.",
  },
  {
    name: "Long Game",
    fill: "bg-lilac",
    icon: "infinity",
    what: "It's a lifestyle.",
    why: "This is not a quick fix or a crash diet, which is why we build it into your regular procedures.",
    changes: "It's done consistently, forever.",
  },
];

const PATH = [
  { step: "Align", detail: "", so: "you attract the right customers", fill: "bg-cyan" },
  { step: "Design", detail: "", so: "you approve the vibe", fill: "bg-teal" },
  { step: "Build", detail: "", so: "you launch", fill: "bg-lilac" },
  { step: "Systemize", detail: "", so: "you stay consistent", fill: "bg-cyan" },
  { step: "Iterate", detail: "", so: "the business grows with you", fill: "bg-teal" },
];

const GETS: { item: string; icon: IconName; fill: string }[] = [
  { item: "Comprehensive marketing system", icon: "megaphone", fill: "bg-cyan" },
  { item: "Custom built website", icon: "browser", fill: "bg-teal" },
  { item: "Custom built dashboard to run everything, in your accounts from day one", icon: "dashboard", fill: "bg-lilac" },
];

function ApplyLink({ children = "Apply" }: { children?: React.ReactNode }) {
  return <a href="#apply" className="btn btn-cta">{children}</a>;
}

export default function LocalLoud() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-clip">
      <SiteNav active="/local-loud" />

      {/* 1. Opening promise */}
      <header className="relative max-w-[1200px] mx-auto px-4 pt-12 pb-16 sm:px-8 sm:pt-20 sm:pb-20 flex flex-col items-center text-center gap-7">
        {/* Doodles */}
        <span className="absolute left-[6%] top-[70px] text-cyan hidden sm:block rotate-12"><Icon name="star" className="w-14 h-14 fill-cyan stroke-ink" /></span>
        <span className="absolute right-[8%] top-[120px] text-ink hidden sm:block"><Icon name="spark" className="w-12 h-12" /></span>
        <span className="absolute left-[10%] top-[300px] text-teal hidden lg:block -rotate-6"><Icon name="squiggle" className="w-24 h-12" /></span>
        <span className="absolute right-[12%] top-[310px] hidden lg:block rotate-6"><Icon name="star" className="w-9 h-9 fill-lilac stroke-ink" /></span>

        {/* Hero copy matches the home page's Local + Loud section (Brittany, 2026-12-05). */}
        <span className="label rounded-full border-2 border-ink bg-lilac text-ink px-3 py-[7px] -rotate-2">Custom Online Marketing System</span>
        <div className="flex flex-col items-center gap-5">
          <h1 className="font-display font-extrabold text-[44px] leading-[0.95] tracking-[-0.02em] sm:text-[80px]">
            Local + <span className="torn bg-cyan">Loud</span>
          </h1>
          <p className="font-display font-bold text-[22px] leading-snug sm:text-[30px] max-w-[30ch]">
            Get my entire system, <span className="torn bg-teal">retrofitted to your business.</span>
          </p>
          <p className="text-[19px] leading-relaxed max-w-[48ch] sm:text-[21px]">In 12 weeks, you&apos;ll have a simple system to consistently book jobs you want, with people you like, at margins you deserve.</p>
          <p className="text-[18px] text-muted max-w-[52ch]">For home service businesses. I help local businesses find the people they can help.</p>
        </div>
        <div className="sticker rounded-[28px] bg-surface-2 aspect-video w-full max-w-[880px] grid place-items-center">
          <div className="flex flex-col items-center gap-3 text-center px-6">
            <span className="grid place-items-center w-16 h-16 rounded-full bg-cyan border-2 border-border text-ink" aria-hidden="true">
              <svg viewBox="0 0 20 20" className="w-7 h-7 ml-1"><path d="M6 4l10 6-10 6z" fill="currentColor" /></svg>
            </span>
            <span className="label text-muted">Video coming soon</span>
          </div>
        </div>
        <ol className="grid gap-4 w-full max-w-[880px] sm:grid-cols-3 text-left">
          {[
            { k: "Found", v: "People search for you and find you.", fill: "bg-cyan", tilt: "sm:-rotate-2" },
            { k: "Qualified", v: "Quizzes, instant estimates and tools sort the right customers in.", fill: "bg-teal", tilt: "sm:rotate-1" },
            { k: "Booked", v: "They read your reviews and book online.", fill: "bg-lilac", tilt: "sm:-rotate-1" },
          ].map((x, i) => (
            <li key={x.k} className={`sticker rounded-[20px] ${x.fill} ${x.tilt} text-ink p-5 flex flex-col gap-1.5`}>
              <span className="label opacity-70">Step {i + 1}</span>
              <span className="font-display font-extrabold text-[28px] leading-none">{x.k}.</span>
              <span className="text-[16px] leading-snug">{x.v}</span>
            </li>
          ))}
        </ol>
        <ApplyLink />
      </header>

      {/* 2. This is for you if: sticky notes */}
      <Section id="for-you" tinted>
        <div className="flex flex-col gap-10">
          <div className="text-center"><H2>This is for you if</H2></div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FOR_YOU.map((n) => (
              <li key={n.line} className={`sticker rounded-[20px] ${n.fill} ${n.tilt} text-ink p-6 flex flex-col gap-3`}>
                <span aria-hidden="true" className="font-display font-extrabold text-[56px] leading-[0.6] h-7">&ldquo;</span>
                <p className="font-display font-bold text-[19px] leading-snug">{n.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 3. What we're actually changing */}
      <Section id="changing">
        <div className="max-w-[820px] mx-auto flex flex-col gap-8">
          <div className="text-center"><H2>What we&apos;re actually changing</H2></div>
          <div className="flex flex-col gap-5">
            {[
              { n: "01", fill: "bg-cyan", t: "You stop separating marketing from the rest of the company. Brand, service and customer stay aligned, and you get back to focusing on what you do best: providing exceptional service to your customers." },
              { n: "02", fill: "bg-teal", t: "Questions from leads and customers become content. That helps you rank in SEO and AEO, which brings more leads, and your website qualifies them and answers their questions. On and on." },
              { n: "03", fill: "bg-lilac", t: "You like your business again. You like your customers. You like the service you provide. You're proud of it. It feels stable, balanced, like everything is OK, rather than frantic, chaotic, and a rollercoaster of emotion." },
            ].map((p) => (
              <div key={p.n} className="grid grid-cols-[56px_1fr] gap-4 items-start">
                <span className={`grid place-items-center w-14 h-14 rounded-full border-2 border-ink ${p.fill} text-ink font-display font-extrabold text-[20px]`}>{p.n}</span>
                <p className="text-[19px] leading-relaxed pt-2.5">{p.t}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* The loop (kept from the live page) */}
      <Section id="cycle" tinted>
        <div className="flex flex-col gap-3 items-center text-center mb-12">
          <H2>Local + Loud Loop</H2>
          <p className="text-lg leading-relaxed text-muted max-w-[52ch]">Work creates content. Content creates work.</p>
        </div>
        <LoudFlywheel growth={false} />
      </Section>

      {/* 4. Right now → after */}
      <Section id="shifts">
        <div className="flex flex-col gap-10">
          <div className="text-center"><H2>Right now <span className="inline-block align-middle"><Icon name="arrow" className="w-10 h-10 sm:w-12 sm:h-12" /></span> After</H2></div>
          <ul className="flex flex-col gap-5 max-w-[960px] mx-auto w-full">
            {SHIFTS.map((s) => (
              <li key={s.after} className="grid gap-3 md:grid-cols-[1fr_auto_1fr] items-center">
                <p className="rounded-[20px] bg-[#c4c4c4] text-ink border-2 border-border p-5 flex gap-2.5 text-[17px] leading-snug line-through decoration-2 decoration-ink/50"><Cross />{s.before}</p>
                <span className="justify-self-center grid place-items-center w-12 h-12 rounded-full bg-foreground text-background rotate-90 md:rotate-0"><Icon name="arrow" className="w-6 h-6" /></span>
                <p className="sticker rounded-[20px] bg-teal text-ink p-5 flex gap-2.5 font-display font-bold text-[20px] leading-snug"><Check fill="#FFFDF8" className="w-6 h-6 mt-[2px]" />{s.after}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 5. Core components */}
      <Section id="components" tinted>
        <div className="flex flex-col gap-10">
          <div className="text-center"><H2>What has to be in place</H2></div>
          <div className="grid gap-6 md:grid-cols-3">
            {COMPONENTS.map((c) => (
              <div key={c.name} className={`sticker rounded-[24px] ${c.fill} text-ink p-6 sm:p-7 flex flex-col gap-3`}>
                <span className="grid place-items-center w-14 h-14 rounded-full border-2 border-ink bg-[#FFFDF8] text-ink"><Icon name={c.icon} /></span>
                <h3 className="font-display font-extrabold text-[28px] leading-tight">{c.name}</h3>
                <p className="font-bold text-[17px] leading-snug">{c.what}</p>
                {c.why && <p className="text-[16px] leading-relaxed">{c.why}</p>}
                <p className="text-[16px] leading-relaxed mt-auto pt-3 border-t-2 border-ink/20"><span className="font-bold">What changes:</span> {c.changes}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 6. How we'll get there: a timeline */}
      <Section id="path">
        <div className="flex flex-col gap-12">
          <div className="text-center"><H2>How we&apos;ll get there</H2></div>
          <ol className="relative grid gap-8 md:grid-cols-5 md:gap-4">
            <span aria-hidden="true" className="hidden md:block absolute left-[10%] right-[10%] top-7 border-t-[3px] border-dashed border-ink" />
            <span aria-hidden="true" className="md:hidden absolute top-4 bottom-4 left-7 border-l-[3px] border-dashed border-ink" />
            {PATH.map((p, i) => (
              <li key={p.step} className="relative grid grid-cols-[56px_1fr] gap-4 md:flex md:flex-col md:items-center md:text-center md:gap-3">
                <span className={`relative z-10 grid place-items-center w-14 h-14 rounded-full border-2 border-ink ${p.fill} text-ink font-display font-extrabold text-[22px] shadow-[3px_3px_0_var(--shadow)]`}>{i + 1}</span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display font-extrabold text-[26px] leading-tight">{p.step}</h3>
                  {p.detail && <p className="text-[15px] leading-snug text-muted">{p.detail}</p>}
                  <p className="text-[16px] leading-snug">so that <span className="font-bold">{p.so}</span></p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* 7. What you get + 9. Investment */}
      <Section id="package" tinted>
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] items-center">
          <div className="rounded-[24px] bg-surface border-2 border-border p-6 sm:p-10 flex flex-col gap-6">
            <H2>What you get</H2>
            <ul className="flex flex-col gap-4">
              {GETS.map((g) => (
                <li key={g.item} className="grid grid-cols-[52px_1fr] gap-4 items-center">
                  <span className={`grid place-items-center w-[52px] h-[52px] rounded-2xl border-2 border-ink ${g.fill} text-ink`}><Icon name={g.icon} /></span>
                  <span className="text-[18px] font-bold leading-snug">{g.item}</span>
                </li>
              ))}
            </ul>
            <p className="font-display font-extrabold text-[24px] leading-snug">Basically, we&apos;re going to <span className="torn bg-lilac">build your system together.</span></p>
            <p className="text-[17px] leading-relaxed">8 1:1 calls with me, to build it and hand it off to you and your staff.</p>
          </div>
          <div className="relative">
            <div className="sticker rounded-[28px] bg-lilac text-ink p-7 sm:p-9 flex flex-col items-center text-center gap-4 rotate-1">
              <span className="label">12 weeks · 8 1:1 calls</span>
              <p className="font-display font-extrabold text-[72px] leading-none tracking-[-0.02em]">$3,000</p>
              <p className="font-bold text-[17px]">Total.</p>
              <ApplyLink />
            </div>
          </div>
        </div>
      </Section>

      {/* 8. Why me, with her photo */}
      <Section id="why">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center">
          <div className="relative max-w-[460px] mx-auto w-full">
            <span aria-hidden="true" className="absolute -inset-3 rounded-[32px] bg-[#FFB27A] border-2 border-ink rotate-[4deg]" />
            <div className="relative sticker rounded-[28px] overflow-hidden -rotate-2 bg-surface">
              <Image src="/about/brittany.jpg" alt="Brittany in sunglasses and a blue tank top, arm around a carved wooden statue" width={1100} height={1088} sizes="460px" className="w-full h-auto block" />
            </div>
            <span className="absolute -top-5 -right-3 rotate-[8deg] sticker-sm rounded-full bg-cyan border-2 border-ink text-ink px-4 py-2 font-display font-extrabold text-[18px]">Hi, this is B.</span>
            <span className="absolute -bottom-4 -left-4 rotate-[-8deg]"><Icon name="star" className="w-12 h-12 fill-lilac stroke-ink" /></span>
          </div>
          <div className="flex flex-col gap-6">
            <H2>Why me</H2>
            <p className="font-display font-extrabold text-[30px] sm:text-[38px] leading-[1.05]"><span className="torn bg-cyan !px-[.35em]">I <span aria-label="love">❤️</span> local business.</span></p>
            <div className="flex flex-col gap-3">
              <p className="text-[20px] leading-relaxed">What I&apos;d want you to know:</p>
              <ul className="flex flex-col gap-2.5">
                <li className="flex gap-2.5 text-[19px] font-bold leading-snug"><Check fill="#FFB27A" className="w-6 h-6 mt-[2px]" />I do this shi*t for my friends &amp; family... for fun.</li>
                <li className="flex gap-2.5 text-[19px] font-bold leading-snug"><Check fill="#FFB27A" className="w-6 h-6 mt-[2px]" />I&apos;m rooting for you!</li>
              </ul>
            </div>
            <ul className="grid gap-4 sm:grid-cols-3 pt-2">
              <li className="sticker-sm rounded-[20px] bg-lilac text-ink border-2 border-ink p-5 flex flex-col gap-2 -rotate-1">
                <span className="font-display font-extrabold text-[26px] leading-none">1★ → 5★</span>
                <span className="text-[15px] leading-snug">I rebuilt my service business, Sagareus, from occasional one-star reviews to consistent 5-star reviews. After 3 years of consistent posting, it averages 14 organic leads a month (peaked at 23 in Aug 2026).</span>
              </li>
              <li className="sticker-sm rounded-[20px] bg-teal text-ink border-2 border-ink p-5 flex flex-col gap-2 rotate-1">
                <span className="font-display font-extrabold text-[26px] leading-none">+38%</span>
                <span className="text-[15px] leading-snug">French Roofing got 38% more Google reviews in 2026 than in 2025.</span>
              </li>
              <li className="sticker-sm rounded-[20px] bg-cyan text-ink border-2 border-ink p-5 flex flex-col gap-2 -rotate-1">
                <span className="font-display font-extrabold text-[26px] leading-none flex items-center gap-1">Confident<svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-label="up"><path d="M12 20V5" /><path d="M5 11l7-7 7 7" /></svg></span>
                <span className="text-[15px] leading-snug">Malorie Moon was hiding. Self reported confidence boost allows her to cold outreach to local daycares.</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Who it's for (kept from the live page) */}
      <Section id="fit" tinted>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[20px] bg-surface border-2 border-border p-6 sm:p-8 flex flex-col gap-4">
            <h3 className="font-display font-bold text-[26px] text-center">Who it&apos;s for</h3>
            <ul className="flex flex-col gap-2.5">
              {["Owner operators of local service based businesses", "1+ year in business", "$750k+ Gross Revenue / year"].map((i) => (
                <li key={i} className="flex gap-2.5 leading-snug text-[16px]"><Check />{i}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[20px] bg-surface border-2 border-border p-6 sm:p-8 flex flex-col gap-4">
            <h3 className="font-display font-bold text-[26px] text-center">Who it&apos;s not for</h3>
            <ul className="flex flex-col gap-2.5 text-[16px]">
              <li className="flex gap-2.5 leading-snug"><Cross />Brand new businesses still figuring out what they do</li>
              <li className="flex gap-2.5 leading-snug"><Cross />Operators who don&apos;t care about their customers, employees or the quality of their service</li>
              <li className="flex gap-2.5 leading-snug"><Cross />A**holes, douchebags, Karen&apos;s</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* 10. Next step: Apply */}
      <Section id="apply">
        <div className="max-w-[820px] mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-3 items-center text-center">
            <H2>Apply</H2>
            <p className="text-[18px] leading-relaxed max-w-[52ch]">I&apos;ll review your application within 48 hours and reach out. If you qualify, I&apos;ll send you a link to schedule a call. If not, I&apos;ll let you know.</p>
          </div>
          <ApplyForm />
        </div>
      </Section>

      <SiteFooter />
    </div>
  );
}
