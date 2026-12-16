"use client";

import { useEffect, useRef, useState } from "react";

// Before → After as one slider (Brittany, 2026-12-16): drag the frown to the right and every line turns into its "after".
// A real range input sits over the whole thing, so dragging, tapping and the arrow keys all work. Let go partway and it finishes.

const LINES = [
  { before: "\"Did I post? What should I post?\"", after: "Posts scheduled 4-8 weeks in advance" },
  { before: "Chasing business", after: "Scheduling jobs out for the next 4-8 weeks" },
  { before: "Decisions made out of desperation", after: "Decisions based on business priorities and customer needs" },
  { before: "Answering the same 15 questions every day", after: "Answering 1-2 unique questions + customer ready to sign" },
];

export function BeforeAfter() {
  const [p, setP] = useState(0); // 0 = before, 100 = after
  const side = useRef(0); // where it last settled
  const raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const settle = (now: number) => {
    const to = side.current === 0 ? (now > 30 ? 100 : 0) : now < 70 ? 0 : 100;
    side.current = to;
    cancelAnimationFrame(raf.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setP(to);
    const t0 = performance.now(), ms = 120 + Math.abs(to - now) * 5;
    const tick = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms));
      setP(now + (to - now) * (1 - (1 - k) ** 3));
      if (k < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const happy = p > 50;
  const row = "[grid-area:1/1] flex items-center gap-3 sm:gap-5 text-ink px-4 py-5 sm:px-8 sm:py-6 leading-snug text-[19px] sm:text-[26px]";
  const face = "text-[30px] sm:text-[42px] leading-none shrink-0";

  return (
    <div className="relative w-full max-w-[960px] mx-auto rounded-[6px] border-2 border-border overflow-hidden has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[color:var(--text)]">
      <ul className="relative">
        {LINES.map((l, i) => (
          <li key={l.after} className={`grid ${i ? "border-t-2 border-ink" : ""}`}>
            <p className={`${row} bg-[#c4c4c4]`}><span className={face} aria-hidden="true">😞</span><span><span className="sr-only">Before: </span>{l.before}</span></p>
            <p className={`${row} bg-teal font-bold`} style={{ clipPath: `inset(0 ${100 - p}% 0 0)` }}><span className={face} aria-hidden="true">😀</span><span><span className="sr-only">After: </span>{l.after}</span></p>
          </li>
        ))}
        {p > 0.5 && p < 99.5 && <li aria-hidden="true" className="absolute inset-y-0 w-1 bg-ink -translate-x-1/2" style={{ left: `${p}%` }} />}
      </ul>

      {/* The track: the face is the handle */}
      <div aria-hidden="true" className="relative h-[84px] border-t-2 border-ink bg-[#FFFDF8] text-ink font-display font-extrabold">
        <span className="absolute inset-y-0 left-0 bg-teal" style={{ width: `${p}%` }} />
        <span className={`absolute inset-0 grid place-items-center text-[17px] sm:text-[22px] ${happy ? "pr-[72px]" : "pl-[72px]"}`}>{happy ? "← Back to Before" : "Slide to see the After →"}</span>
        <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `calc(44px + (100% - 88px) * ${(p / 100).toFixed(4)})` }}>
          <span className={`grid place-items-center w-[62px] h-[62px] rounded-full border-[3px] border-ink bg-[#FFB27A] text-[38px] leading-none ${p === 0 ? "rs-nudge" : ""}`}>{happy ? "😀" : "😞"}</span>
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(p)}
        onPointerDown={() => cancelAnimationFrame(raf.current)}
        onChange={(e) => { cancelAnimationFrame(raf.current); setP(Number(e.target.value)); }}
        onPointerUp={(e) => settle(Number(e.currentTarget.value))}
        onKeyUp={(e) => { side.current = Number(e.currentTarget.value) > 50 ? 100 : 0; }}
        aria-label="Slide from before to after"
        aria-valuetext={happy ? "After" : "Before"}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize touch-pan-y"
      />
    </div>
  );
}
