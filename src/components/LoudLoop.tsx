"use client";

import { useEffect, useRef, useState } from "react";

// The Local + Loud Loop as a walk-through (Brittany, 2026-12-16: "clickable or a walk thru type thing so it's easier to
// digest"). Same figure 8 as before: left loop = work creates content (1 to 3), right loop = content creates work (4 to 6).
// One step shows at a time. Next (or a click on any number) sends the orange dot along the line, which lights up behind
// it. After 6 it runs on into 1, because the loop never ends. Nothing moves by itself.

const STOPS = [
  { title: "Do the job", body: "Great service, start to finish. Every job is a commercial." },
  { title: "Capture it", body: "Photos, videos and the story, pulled from the apps you already use." },
  { title: "Close it out", body: "A thoughtful close-out: ask for feedback, then a Google review." },
  { title: "Repurpose it", body: "Reviews, photos, videos and stories become website pages and social posts." },
  { title: "Get found", body: "More website traffic from Google, Maps and AI search.", note: "Plus website updates every month: FAQs, blog posts, SEO/AEO pages." },
  { title: "Qualify and book", body: "Your site answers questions and books the right customers.", note: "Booked jobs go back to step 1, and it repeats." },
];

const TEAL = "#40E0D0", CYAN = "#03C0E8", ORANGE = "#FFB27A", INK = "#121318";
const PI = Math.PI;

// Figure 8 (lemniscate of Bernoulli), stretched taller.
const W = 880, H = 500, CX = W / 2, CY = H / 2, A = 370, S = 1.42;
const pt = (t: number): [number, number] => {
  const d = 1 + Math.sin(t) ** 2;
  return [CX + (A * Math.cos(t)) / d, CY + (S * A * Math.sin(t) * Math.cos(t)) / d];
};
const line = (from: number, to: number) => {
  const n = Math.max(2, Math.ceil(((to - from) / (2 * PI)) * 200));
  return "M" + Array.from({ length: n + 1 }, (_, i) => pt(from + ((to - from) * i) / n).map((v) => v.toFixed(1)).join(",")).join(" L");
};
const STOP_T = [3 * PI / 4, PI, 5 * PI / 4, 7 * PI / 4, 2 * PI, 9 * PI / 4];
const START = STOP_T[0], LAP = 2 * PI;
const WHOLE = line(START, START + LAP);
const CHEVRONS = [5, 7, 9, 11, 13, 15, 17, 19].map((k) => {
  const t = (k * PI) / 8, [x, y] = pt(t), [x2, y2] = pt(t + 0.002);
  return `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((Math.atan2(y2 - y, x2 - x) * 180) / PI).toFixed(1)})`;
});
// Which loop each stretch of line belongs to (the lines cross at 3pi/2 and 5pi/2).
const STRETCHES = [{ from: START, to: 1.5 * PI, color: TEAL }, { from: 1.5 * PI, to: 2.5 * PI, color: CYAN }, { from: 2.5 * PI, to: START + LAP, color: TEAL }];
const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(2)}%`;

export function LoudLoop() {
  const [step, setStep] = useState(0);
  const [t, setT] = useState(START); // where the dot is on the line
  const [lapped, setLapped] = useState(false); // been all the way around: the whole line stays lit
  const raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const ride = (to: number, around = false) => {
    cancelAnimationFrame(raf.current);
    setStep(to);
    const from = t, end = STOP_T[to] + (around ? LAP : 0);
    const land = () => { setT(STOP_T[to]); if (around) setLapped(true); };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return land();
    const ms = Math.min(1600, 500 + Math.abs(end - from) * 320), t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / ms)), e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      if (p >= 1) return land();
      setT(from + (end - from) * e);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const s = STOPS[step], last = step === STOPS.length - 1, work = step < 3;
  const lit = lapped ? START + LAP : t;
  const [dx, dy] = pt(t);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12 items-center">
      <div className="relative w-full max-w-[760px] mx-auto" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full overflow-visible text-[color:var(--text)]" aria-hidden="true">
          {STRETCHES.map((x) => lit > x.from + 0.01 && <path key={x.from} d={line(x.from, Math.min(lit, x.to))} fill="none" stroke={x.color} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />)}
          <path d={WHOLE} fill="none" stroke="currentColor" strokeWidth="6" strokeDasharray="18 14" strokeLinecap="round" />
          {CHEVRONS.map((c) => <path key={c} d="M-8,-9 L6,0 L-8,9" transform={c} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />)}
        </svg>

        {[{ x: CX - 205, text: ["Work creates", "content"], fill: TEAL, on: work }, { x: CX + 205, text: ["Content creates", "work"], fill: CYAN, on: !work }].map((l) => (
          <p key={l.x} className={`absolute font-display font-extrabold leading-[1.05] text-center text-[14px] sm:text-[24px] -translate-x-1/2 -translate-y-1/2 w-[24%] transition-opacity duration-300 ${l.on ? "" : "opacity-60"}`} style={{ left: pct(l.x, W), top: "50%" }}>
            {l.text[0]}<br /><span className="torn px-1 text-ink" style={{ background: l.fill }}>{l.text[1]}</span>
          </p>
        ))}

        {STOPS.map((x, i) => {
          const [nx, ny] = pt(STOP_T[i]);
          return (
            <button
              key={x.title}
              type="button"
              onClick={() => ride(i)}
              aria-label={`${i + 1}. ${x.title}`}
              aria-current={i === step ? "step" : undefined}
              className={`absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center w-11 h-11 sm:w-16 sm:h-16 rounded-full border-2 sm:border-[3px] border-ink text-ink font-display font-extrabold text-[18px] sm:text-[26px] cursor-pointer transition-transform duration-200 hover:scale-110 ${i === step ? "scale-125 hover:scale-125" : ""}`}
              style={{ left: pct(nx, W), top: pct(ny, H), background: i === step ? ORANGE : i < 3 ? TEAL : CYAN }}
            >
              {i + 1}
            </button>
          );
        })}

        {/* The dot sits on the edge of the current stop, and rides the line between stops. */}
        {Math.abs(t - STOP_T[step]) > 0.02 && (
          <span aria-hidden="true" className="absolute z-10 -translate-x-1/2 -translate-y-1/2 w-5 h-5 sm:w-7 sm:h-7 rounded-full border-2 sm:border-[3px] border-ink pointer-events-none" style={{ left: pct(dx, W), top: pct(dy, H), background: ORANGE }} />
        )}
      </div>

      <div className="rounded-[6px] border-2 border-border text-ink p-6 sm:p-8 flex flex-col gap-6 w-full max-w-[760px] mx-auto transition-colors duration-300" style={{ background: work ? TEAL : CYAN }}>
        <div aria-live="polite" className="min-h-[236px] sm:min-h-[210px] lg:min-h-[300px]">
          <div key={step} className="ub-fade-in flex flex-col gap-3">
            <p className="font-bold text-[16px]">{step + 1} of {STOPS.length}</p>
            <h3 className="font-display font-extrabold text-[36px] leading-none tracking-[-0.02em] sm:text-[46px]">{s.title}</h3>
            <p className="text-[21px] leading-snug sm:text-[24px]">{s.body}</p>
            {s.note && <p className="text-[18px] leading-snug font-bold">{s.note}</p>}
          </div>
        </div>
        <div className="flex gap-3 items-stretch">
          {step > 0 && <button type="button" onClick={() => ride(step - 1)} className="btn !h-auto !px-4 !border-ink bg-[#FFFDF8] text-ink cursor-pointer">Back</button>}
          <button type="button" onClick={() => (last ? ride(0, true) : ride(step + 1))} className="btn btn-cta grow !h-auto !py-4 !px-4 !text-[18px] sm:!text-[21px] cursor-pointer">
            {last ? "Back to step 1" : <span><span className="max-sm:sr-only">Next: </span>{STOPS[step + 1].title}</span>}
            <svg viewBox="0 0 32 32" className="w-6 h-6 shrink-0 rs-nudge" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 16h22" /><path d="M19 9l7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      {/* The whole loop in order, for search engines and screen readers */}
      <ol className="sr-only">
        {STOPS.map((x) => <li key={x.title}>{x.title}: {x.body} {x.note}</li>)}
      </ol>
    </div>
  );
}
