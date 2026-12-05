// Local + Loud application (Brittany, 2026-12-03: next step is "Apply"; she reviews within 48 hrs, qualified
// applicants get a link to schedule a call, the rest hear back). Saves the application in the Unbound24 Notion CRM
// (Source "Application") and emails Brittany. Needs NOTION_TOKEN and NOTION_CRM_DATABASE_ID; without them it answers 503.

import { sendApplicationAlert } from "@/lib/email";

const text = (content: string) => ({ type: "text", text: { content: content.slice(0, 1900) } });
const para = (content: string) => ({ object: "block", type: "paragraph", paragraph: { rich_text: [text(content)] } });
const field = (label: string, value: string) => ({
  object: "block",
  type: "paragraph",
  paragraph: { rich_text: [{ ...text(`${label}: `), annotations: { bold: true } }, text(value || "(left blank)")] },
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const get = (k: string, max = 200) => String(body[k] ?? "").trim().slice(0, max);
  const app = {
    name: get("name", 120),
    business: get("business", 120),
    email: get("email"),
    phone: get("phone", 40),
    website: get("website"),
    service: get("service"),
    area: get("area"),
    years: get("years", 40),
    revenue: get("revenue", 40),
    fix: get("fix", 3000),
  };
  if (get("company_url")) return Response.json({ ok: true }); // honeypot
  if (!app.name) return Response.json({ error: "Add your name." }, { status: 400 });
  if (!app.business) return Response.json({ error: "Add your business name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(app.email)) return Response.json({ error: "Add a valid email." }, { status: 400 });
  if (!app.service || !app.area) return Response.json({ error: "Tell us what you do and where." }, { status: 400 });
  if (!process.env.NOTION_TOKEN || !process.env.NOTION_CRM_DATABASE_ID) return Response.json({ error: "not-configured" }, { status: 503 });

  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
  const children = [
    para(`${today}: applied for Local + Loud on unbound24.com. Review within 48 hours: if they qualify, send the link to schedule a call; if not, let them know.`),
    field("Business", app.business),
    field("Phone", app.phone),
    field("Website", app.website),
    field("What they do", app.service),
    field("Where they work", app.area),
    field("Years in business", app.years),
    field("Yearly revenue", app.revenue),
    field("What they want fixed first", app.fix),
  ];
  const create = (withSource: boolean) =>
    fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.NOTION_TOKEN}`, "Notion-Version": "2022-06-28", "Content-Type": "application/json" },
      body: JSON.stringify({
        parent: { database_id: process.env.NOTION_CRM_DATABASE_ID },
        properties: {
          Name: { title: [text(`${app.name} (${app.business})`)] },
          Email: { email: app.email },
          ...(withSource ? { Source: { select: { name: "Application" } } } : {}),
        },
        children,
      }),
      cache: "no-store",
    });
  let response = await create(true);
  // If the Source option can't be made, save the lead anyway.
  if (response.status === 400) response = await create(false);
  if (!response.ok) {
    console.error("saving application failed", response.status, await response.text());
    return Response.json({ error: "save-failed" }, { status: 500 });
  }
  const page = await response.json().catch(() => ({}));
  const due = new Date(Date.now() + 2 * 864e5).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "America/Chicago" });
  await sendApplicationAlert({ ...app, notionUrl: page?.url, due });
  return Response.json({ ok: true });
}
