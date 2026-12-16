"use client";

import { useState } from "react";
import { BeforeAfterDemo, FreeDownloadDemo, ReviewCarouselDemo, RoofEstimateDemo, WebsiteCheckDemo } from "@/components/website-demos";

// The custom component samples as one deck, a click at a time (Brittany, 2026-12-16: all five at once looked chaotic).
// No swiping on purpose: the before/after sample is itself dragged sideways. All five stay loaded, so
// half-finished answers are still there when you come back.

const SAMPLES = [
  { name: "Website Check", type: "Qualify Leads", fill: "bg-cyan", demo: <WebsiteCheckDemo /> },
  { name: "Instant Estimate", type: "Qualify Leads", fill: "bg-cyan", demo: <RoofEstimateDemo /> },
  { name: "Before/After", type: "Razzle Dazzle", fill: "bg-teal", demo: <BeforeAfterDemo /> },
  { name: "Reviews", type: "Razzle Dazzle", fill: "bg-teal", demo: <ReviewCarouselDemo /> },
  { name: "Free Download", type: "Free Downloads", fill: "bg-lilac", demo: <FreeDownloadDemo /> },
];

export function SampleDeck() {
  const [at, setAt] = useState(0);
  const s = SAMPLES[at], last = at === SAMPLES.length - 1;

  return (
    <div role="region" aria-roledescription="slide show" aria-label="Custom component samples" className="flex flex-col gap-5">
      <div className="flex justify-center gap-2 sm:gap-3">
        {SAMPLES.map((x, i) => (
          <button
            key={x.name}
            type="button"
            onClick={() => setAt(i)}
            aria-label={`Sample ${i + 1}: ${x.name}`}
            aria-current={i === at ? "step" : undefined}
            className={`min-h-[44px] min-w-[44px] rounded-[4px] border-2 px-3 lg:px-5 font-display font-bold text-[16px] cursor-pointer ${i === at ? `${x.fill} text-ink border-ink` : "border-border/40 text-muted"}`}
          >
            <span className="lg:hidden">{i + 1}</span><span className="hidden lg:inline">{x.name}</span>
          </button>
        ))}
      </div>

      <div className={`rounded-[6px] border-2 border-border ${s.fill} text-ink p-4 sm:p-10 flex flex-col gap-6 sm:gap-8 transition-colors duration-300`}>
        <div className="flex flex-col items-center text-center gap-1" aria-live="polite">
          <p className="font-bold text-[16px]">Sample {at + 1} of {SAMPLES.length}: {s.type}</p>
          <h3 className="font-display font-extrabold text-[34px] leading-tight tracking-[-0.02em] sm:text-[46px]">{s.name}</h3>
        </div>

        <div className="grid items-center w-full max-w-[600px] mx-auto min-h-[330px] sm:min-h-[430px]">
          {SAMPLES.map((x, i) => (
            <div key={x.name} className={`min-w-0 text-foreground ${i === at ? "ub-fade-in" : "hidden"}`}>{x.demo}</div>
          ))}
        </div>

        <div className="flex gap-3 items-stretch justify-center">
          {at > 0 && <button type="button" onClick={() => setAt(at - 1)} className="btn !h-auto !px-5 !border-ink bg-[#FFFDF8] text-ink cursor-pointer">Back</button>}
          <button type="button" onClick={() => setAt(last ? 0 : at + 1)} className="btn btn-cta !h-auto !py-4 !px-5 sm:!px-8 !text-[18px] sm:!text-[22px] cursor-pointer">
            {last ? "Start over" : `Next: ${SAMPLES[at + 1].name}`}
            <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0 rs-nudge" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 16h22" /><path d="M19 9l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
