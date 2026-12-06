"use client";

// Local + Loud application (2026-12-03). Posts to /api/apply. Questions are Claude's draft pending Brittany's edits;
// the years and revenue choices line up with "Who it's for" (1+ year, $750k+).

import { useState } from "react";

const inputCls =
  "w-full rounded-[4px] border-2 border-ink bg-[#FFFDF8] text-ink px-3.5 text-[16px] placeholder:text-[#6b6d75] focus:outline-none focus:shadow-[0_0_0_4px_rgba(18,19,24,.25)]";

const YEARS = ["Less than 1 year", "1 to 3 years", "3 to 10 years", "10+ years"];
const REVENUE = ["Under $250k", "$250k to $750k", "$750k to $2M", "$2M+"];

type Field = { id: string; label: string; required?: boolean; type?: string; auto?: string; placeholder?: string; wide?: boolean };
const FIELDS: Field[] = [
  { id: "name", label: "Your name", required: true, auto: "name" },
  { id: "business", label: "Business name", required: true, auto: "organization" },
  { id: "email", label: "Email", required: true, type: "email", auto: "email" },
  { id: "phone", label: "Phone", type: "tel", auto: "tel" },
  { id: "service", label: "What do you do?", required: true, placeholder: "Roofing, plumbing, landscaping..." },
  { id: "area", label: "Where do you work?", required: true, placeholder: "City or service area" },
  { id: "website", label: "Website", type: "url", auto: "url", wide: true },
];

export function ApplyForm() {
  const [v, setV] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV((o) => ({ ...o, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setError("");
    const res = await fetch("/api/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) }).catch(() => null);
    const data = res ? await res.json().catch(() => ({})) : {};
    if (res?.ok) return setState("sent");
    setState("error");
    setError(data?.error && !["not-configured", "save-failed"].includes(data.error) ? data.error : "That didn't go through. Try again, or email brittany@unbound24.com.");
  }

  if (state === "sent") {
    return (
      <div className="sticker rounded-[6px] bg-teal text-ink p-7 sm:p-10 flex flex-col gap-3 text-center items-center" role="status">
        <p className="font-display font-extrabold text-[32px] leading-tight">Got it!</p>
        <p className="text-[18px] leading-relaxed max-w-[44ch]">I&apos;ll review your application within 48 hours and reach out. If you qualify, I&apos;ll send you a link to schedule a call. If not, I&apos;ll let you know.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="sticker rounded-[6px] bg-surface text-foreground p-6 sm:p-10 flex flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <div key={f.id} className={`flex flex-col gap-1.5 ${f.wide ? "sm:col-span-2" : ""}`}>
            <label htmlFor={`ap-${f.id}`} className="font-bold text-[15px]">{f.label}{f.required ? "" : <span className="font-normal text-muted"> (optional)</span>}</label>
            <input id={`ap-${f.id}`} type={f.type ?? "text"} required={f.required} autoComplete={f.auto} placeholder={f.placeholder} maxLength={200} value={v[f.id] ?? ""} onChange={set(f.id)} className={`${inputCls} h-12`} />
          </div>
        ))}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ap-years" className="font-bold text-[15px]">How long have you been in business?</label>
          <select id="ap-years" required value={v.years ?? ""} onChange={set("years")} className={`${inputCls} h-12`}>
            <option value="" disabled>Pick one</option>
            {YEARS.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ap-revenue" className="font-bold text-[15px]">Yearly revenue</label>
          <select id="ap-revenue" required value={v.revenue ?? ""} onChange={set("revenue")} className={`${inputCls} h-12`}>
            <option value="" disabled>Pick one</option>
            {REVENUE.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="ap-fix" className="font-bold text-[15px]">What do you want fixed first?</label>
          <textarea id="ap-fix" rows={4} maxLength={3000} value={v.fix ?? ""} onChange={set("fix")} placeholder="Rambling is fine." className={`${inputCls} py-3 leading-relaxed resize-y`} />
        </div>
        {/* Honeypot: people never see it. */}
        <input type="text" name="company_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={v.company_url ?? ""} onChange={set("company_url")} />
      </div>
      {state === "error" && <p className="font-bold text-[16px]" role="alert">{error}</p>}
      <button type="submit" disabled={state === "sending"} className="btn btn-cta self-center disabled:opacity-60">{state === "sending" ? "Sending..." : "Apply"}</button>
      <p className="text-[15px] text-muted text-center">I&apos;ll review it within 48 hours and reach out.</p>
    </form>
  );
}
