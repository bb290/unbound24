"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "@/components/ui";
import { Video } from "@/components/Video";
import { VIDEOS } from "@/content/videos";

// The Local + Loud section, played like a title sequence (Brittany, 2026-12-16): blank, "Introducing", the name,
// then the three promises one at a time, then everything stays put with the button.
// The finished section is always in the page (search engines, screen readers, no JavaScript). Reduced motion skips the show.

const SCENES = [
  { key: "blank", ms: 350, fill: "" },
  { key: "intro", ms: 1400, fill: "" },
  { key: "name", ms: 2300, fill: "bg-cyan" },
  { key: "jobs", ms: 2300, fill: "bg-teal" },
  { key: "customers", ms: 1800, fill: "bg-lilac" },
  { key: "margins", ms: 1800, fill: "bg-[#FFB27A]" },
] as const;

const PROMISES = ["book the jobs you want", "with the customers you like", "at margins you deserve"];
const BITS = ["var(--cyan)", "var(--teal)", "var(--lilac)", "#FFB27A"];

type Phase = "still" | "waiting" | "done" | number;

function Waves() {
  return <span className="li-waves" aria-hidden="true"><i /><i /><i /></span>;
}

function Words({ text, from = 0, step = 110 }: { text: string; from?: number; step?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={w + i}><span className="li-word" style={{ animationDelay: `${from + i * step}ms` }}>{w}</span>{" "}</span>
      ))}
    </>
  );
}

export function LoudIntro() {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>("still");

  // Wait for the section to be properly on screen, so scrolling past it doesn't use up the show.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPhase("waiting");
    let t: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearTimeout(t);
      const onScreen = e.isIntersecting && e.intersectionRect.height > window.innerHeight * 0.45;
      if (onScreen) t = setTimeout(() => { io.disconnect(); setPhase((p) => (p === "waiting" ? 0 : p)); }, 200);
    }, { threshold: [0, 0.25, 0.4, 0.5, 0.6, 0.75, 0.9, 1] });
    io.observe(el);
    return () => { clearTimeout(t); io.disconnect(); };
  }, []);

  useEffect(() => {
    if (typeof phase !== "number") return;
    const t = setTimeout(() => setPhase(phase + 1 < SCENES.length ? phase + 1 : "done"), SCENES[phase].ms);
    return () => clearTimeout(t);
  }, [phase]);

  const playing = typeof phase === "number";
  const hidden = playing || phase === "waiting";
  const scene = playing ? SCENES[phase] : null;
  const pop = phase === "done" ? "li-pop" : "";
  const at = (ms: number) => ({ animationDelay: `${ms}ms` });

  return (
    <section ref={ref} id="local-loud" className="relative isolate overflow-hidden scroll-mt-16 border-t-2 border-border bg-surface-2">
      {/* The finished section */}
      <div
        className={`max-w-[1200px] mx-auto px-4 py-16 sm:px-8 sm:py-24 min-h-[min(760px,calc(100svh-64px))] flex flex-col items-center justify-center text-center gap-7 ${hidden ? "opacity-0" : ""}`}
        onFocusCapture={() => { if (hidden) setPhase("done"); }}
      >
        <span className={`label text-ink tag ${pop}`}>Custom Online Marketing System</span>
        <div className="flex flex-col items-center gap-5">
          <h2 className={`font-display font-extrabold text-[44px] leading-[0.95] tracking-[-0.02em] sm:text-[72px] ${pop}`} style={at(80)}>
            The Local + Loud Campaign
          </h2>
          <p className={`font-display font-bold text-[24px] leading-snug sm:text-[32px] ${pop}`} style={at(200)}>My exact playbook to</p>
          <ul className="flex flex-col gap-3 text-left text-[24px] leading-snug sm:gap-4 sm:text-[38px]">
            {PROMISES.map((t, i) => (
              <li key={t} className={`flex items-center gap-3 sm:gap-4 ${pop}`} style={at(340 + i * 160)}><Check className="w-8 h-8 sm:w-11 sm:h-11" />{t}</li>
            ))}
          </ul>
        </div>
        {VIDEOS.home && <Video id={VIDEOS.home} title="Local + Loud" />}
        <div className={pop} style={at(900)}>
          <a href="#apply" className={`btn btn-cta mt-2 !text-[22px] !h-auto !px-9 !py-5 sm:!text-[28px] sm:!px-14 sm:!py-6 ${phase === "done" ? "li-wiggle" : ""}`}>Ok, I&apos;m Interested</a>
        </div>
      </div>

      {/* Torn paper confetti when it all lands */}
      {phase === "done" && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          {Array.from({ length: 36 }, (_, i) => {
            const a = (i / 36) * Math.PI * 2;
            const far = 0.55 + ((i * 7) % 10) / 18;
            return (
              <i key={i} className="li-bit" style={{
                background: BITS[i % 4], width: 12 + (i % 3) * 6, height: 14 + (i % 4) * 5, animationDelay: `${(i % 5) * 35}ms`,
                ["--x" as string]: `${Math.round(Math.cos(a) * far * 58)}vw`, ["--y" as string]: `${Math.round(Math.sin(a) * far * 400)}px`, ["--r" as string]: `${200 + i * 37}deg`,
              }} />
            );
          })}
        </div>
      )}

      {/* The show */}
      {scene && (
        <div className="absolute inset-0 z-10" aria-hidden="true">
          {SCENES.slice(0, (phase as number) + 1).map((s) => s.fill && <div key={s.key} className={`li-flood ${s.fill}`} />)}
          <div key={scene.key} className={`relative h-full flex flex-col items-center justify-center text-center px-5 font-display font-extrabold tracking-[-0.02em] ${scene.fill ? "text-ink" : ""}`}>
            {scene.key === "intro" && <p className="li-scene text-[34px] sm:text-[60px]" style={{ ["--out" as string]: "1150ms" }}>Introducing<span className="li-dot" style={at(350)}>.</span><span className="li-dot" style={at(550)}>.</span><span className="li-dot" style={at(750)}>.</span></p>}
            {scene.key === "name" && (
              <p className="li-scene text-[58px] leading-[0.92] sm:text-[118px]" style={{ ["--out" as string]: "2050ms" }}>
                <span className="block text-[.4em] mb-2"><Words text="The" /></span>
                <Words text="Local +" from={200} step={180} />
                <span className="relative inline-block"><Waves /><span className="li-loud">Loud</span></span>
                <span className="block"><Words text="Campaign" from={1000} /></span>
              </p>
            )}
            {scene.key === "jobs" && (
              <div className="li-scene" style={{ ["--out" as string]: "2050ms" }}>
                <p className="text-[24px] sm:text-[40px] mb-4"><Words text="My exact playbook to" step={70} /></p>
                <p className="text-[50px] leading-[0.95] sm:text-[104px] max-w-[11ch]"><Words text={PROMISES[0]} from={520} /></p>
              </div>
            )}
            {scene.key === "customers" && <p className="li-scene text-[50px] leading-[0.95] sm:text-[104px] max-w-[11ch]" style={{ ["--out" as string]: "1550ms" }}><Words text={PROMISES[1]} from={120} /></p>}
            {scene.key === "margins" && <p className="li-scene text-[50px] leading-[0.95] sm:text-[104px] max-w-[11ch]" style={{ ["--out" as string]: "1550ms" }}><Words text={PROMISES[2]} from={120} /></p>}
          </div>
        </div>
      )}

      {(playing || phase === "done") && (
        <button
          type="button"
          onClick={() => setPhase(playing ? "done" : 0)}
          className={`absolute z-20 bottom-2 left-1/2 -translate-x-1/2 min-h-[44px] px-4 text-[14px] font-bold underline underline-offset-4 cursor-pointer ${scene?.fill ? "text-ink" : "text-muted"}`}
        >
          {playing ? "Skip" : "Play it again"}
        </button>
      )}
    </section>
  );
}
