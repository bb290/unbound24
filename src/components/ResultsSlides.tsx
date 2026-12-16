"use client";

import { useRef, useState } from "react";
import { Check, Cross } from "@/components/ui";

// "Results ARE Typical" (Brittany, 2026-12-16): three slides that lead into each other, the last one into the Local + Loud Loop.
// It's a normal sideways-scrolling row, so swiping, trackpads and the keyboard all work. The next slide peeks in at the edge.

type Slide = {
  name: string;
  fill: string;
  icon: React.ReactNode;
  tagline: string;
  listTitle?: string;
  bad?: string[];
  good?: string[];
  so: React.ReactNode;
  next: string;
};

const SLIDES: Slide[] = [
  {
    name: "Alignment",
    fill: "bg-cyan",
    icon: <><circle cx="16" cy="16" r="12" /><circle cx="16" cy="16" r="7" /><circle cx="16" cy="16" r="2" fill="currentColor" /></>,
    tagline: "Get your customer, service, marketing and sales to match.",
    listTitle: "What's off right now:",
    bad: [
      "Your content doesn't match your website",
      "Your website doesn't match your sales process",
      "Your sales process doesn't match your service",
    ],
    so: <>You close the wrong customer, expectations are not met, everyone is frustrated. <b>So we fix this first.</b></>,
    next: "Step 2: Consistency",
  },
  {
    name: "Consistency",
    fill: "bg-teal",
    icon: <><path d="M6 13a10 10 0 0 1 18-4" /><path d="M24 4v5h-5" /><path d="M26 19a10 10 0 0 1-18 4" /><path d="M8 28v-5h5" /></>,
    tagline: "Social & website posts you can set your clock to.",
    listTitle: "Same every time:",
    good: ["Message", "Image", "Services offered"],
    so: <>We&apos;re building trust and credibility as a <b>recognizable, local service business.</b></>,
    next: "Step 3: Long Game",
  },
  {
    name: "Long Game",
    fill: "bg-lilac",
    icon: <path d="M10 11c-3 0-6 2.2-6 5s3 5 6 5c5 0 7-10 12-10 3 0 6 2.2 6 5s-3 5-6 5c-5 0-7-10-12-10z" />,
    tagline: "It's a lifestyle, not a quick fix or a crash diet.",
    good: [
      "Long term, consistent action produces outsized returns",
      "To stay in alignment, consistently, over the long term, we need a system built into daily operations",
      "Marketing is NOT a separate department. It's baked right into everyday tasks",
    ],
    so: <b>Presenting...</b>,
    next: "The Local + Loud Loop!",
  },
];

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className={`w-7 h-7 shrink-0 ${down ? "rs-nudge-down" : "rs-nudge"}`} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {down ? <><path d="M16 4v22" /><path d="M9 19l7 7 7-7" /></> : <><path d="M4 16h22" /><path d="M19 9l7 7-7 7" /></>}
    </svg>
  );
}

export function ResultsSlides() {
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

  const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const go = (i: number) => {
    const el = row.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    el.scrollTo({ left: slide.offsetLeft - (el.children[0] as HTMLElement).offsetLeft, behavior: calm() ? "auto" : "smooth" });
  };
  const onScroll = () => {
    const el = row.current;
    if (!el) return;
    const first = (el.children[0] as HTMLElement).offsetLeft;
    const last = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    let best = 0;
    Array.from(el.children).forEach((c, i) => {
      const d = (n: number) => Math.abs((el.children[n] as HTMLElement).offsetLeft - first - el.scrollLeft);
      if (d(i) < d(best)) best = i;
    });
    setAt(last ? SLIDES.length - 1 : best);
  };

  return (
    <div role="region" aria-roledescription="slide show" aria-label="Alignment, Consistency, Long Game" className="flex flex-col gap-5">
      {/* Where you are, and a way to jump */}
      <div className="flex justify-center gap-2 sm:gap-3">
        {SLIDES.map((s, i) => (
          <button
            key={s.name}
            type="button"
            onClick={() => go(i)}
            aria-current={i === at ? "step" : undefined}
            className={`min-h-[44px] rounded-[4px] border-2 px-5 font-display font-bold text-[14px] sm:text-[18px] cursor-pointer ${i === at ? `${s.fill} text-ink border-ink` : "border-border/40 text-muted"}`}
          >
            Step {i + 1}<span className="hidden sm:inline">: {s.name}</span>
          </button>
        ))}
      </div>

      <div ref={row} onScroll={onScroll} className="rs-row relative flex gap-4 overflow-x-auto snap-x snap-mandatory">
        {SLIDES.map((s, i) => {
          const last = i === SLIDES.length - 1;
          return (
            <article key={s.name} aria-label={`${i + 1} of ${SLIDES.length}: ${s.name}`} className={`snap-start shrink-0 ${last ? "w-full" : "w-[calc(100%-36px)] sm:w-[calc(100%-72px)]"} rounded-[6px] border-2 border-border ${s.fill} text-ink p-5 sm:p-12 flex flex-col gap-7 sm:gap-10`}>
              <div className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:items-center grow content-start lg:content-center">
                <div className="flex flex-col items-center text-center gap-4 lg:items-start lg:text-left">
                  <span className="grid place-items-center w-20 h-20 rounded-full border-2 border-ink bg-[#FFFDF8]">
                    <svg viewBox="0 0 32 32" className="w-11 h-11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{s.icon}</svg>
                  </span>
                  <h3 className="font-display font-extrabold text-[40px] leading-none tracking-[-0.02em] sm:text-[64px]"><span className="block text-[.45em] mb-2 tracking-normal">Step {i + 1}<span className="sr-only">: </span></span>{s.name}</h3>
                  <p className="font-bold text-[21px] leading-snug sm:text-[26px]">{s.tagline}</p>
                </div>
                <div className="flex flex-col gap-4 sm:gap-5">
                  {s.listTitle && <p className="font-display font-bold text-[22px] leading-snug sm:text-[28px]">{s.listTitle}</p>}
                <ul className="flex flex-col gap-4 sm:gap-5">
                  {(s.bad ?? s.good ?? []).map((t) => (
                    <li key={t} className="flex gap-3 text-[19px] leading-snug sm:text-[24px]">
                      {s.bad ? <Cross className="w-7 h-7 sm:w-8 sm:h-8" /> : <Check fill="#FFFDF8" className="w-7 h-7 sm:w-8 sm:h-8" />}{t}
                    </li>
                  ))}
                </ul>
                </div>
              </div>
              <div className="flex flex-col items-center text-center gap-5 border-t-2 border-ink/25 pt-6 lg:flex-row lg:justify-between lg:gap-10 lg:text-left">
                <p className="text-[20px] leading-snug sm:text-[24px]">{s.so}</p>
                {last ? (
                  <a href="#cycle" className="btn btn-cta shrink-0 !h-auto !py-4 !px-4 !text-[18px] sm:!px-6 sm:!text-[24px]">{s.next}<Arrow down /></a>
                ) : (
                  <button type="button" onClick={() => go(i + 1)} className="btn btn-cta shrink-0 !h-auto !py-4 !px-4 !text-[18px] sm:!px-6 sm:!text-[24px] cursor-pointer">{s.next}<Arrow /></button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
