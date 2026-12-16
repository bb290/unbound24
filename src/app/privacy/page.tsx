import type { Metadata } from "next";
import { A, P, PostH2, UL } from "@/components/guides/Prose";
import { SiteFooter, SiteNav } from "@/components/site";

// What the site really does with people's information (2026-12-16, checked against the code). If a form, tracker or
// service is added or changed, change this page in the same commit.

export const metadata: Metadata = {
  title: "Privacy | Unbound24",
  description: "What unbound24.com collects, where it goes, and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

const MAIL = <A href="mailto:brittany@unbound24.com">brittany@unbound24.com</A>;

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav active="/privacy" />
      <main className="max-w-[1200px] mx-auto px-4 sm:px-8 pt-12 pb-24 sm:pt-20">
        <div className="max-w-[720px]">
          <h1 className="font-display font-extrabold text-[40px] leading-[1] tracking-[-0.02em] sm:text-[64px]">Privacy</h1>
          <p className="mt-6 text-[21px] leading-snug">We only get what you choose to send us. We don&apos;t sell it. We don&apos;t run ads or tracking on this site.</p>
          <p className="mt-4 label text-muted">Updated Dec 16, 2026</p>

          <PostH2 id="brand-guide">If you make a free brand guide</PostH2>
          <P>Your answers are sent to an AI service (OpenRouter, using Anthropic&apos;s Claude) to write your guide. Your answers and guide are saved in your own browser so a refresh doesn&apos;t lose them. We don&apos;t see them unless you press Submit for Mock Up.</P>

          <PostH2 id="forms">If you ask for a mock up or apply</PostH2>
          <P>We save what you send, so we can reply and do the work you asked for:</P>
          <UL
            items={[
              "Mock up: your name, email, brand guide, how you found us, and any photos you add.",
              "Local + Loud application: your name, business, contact details and answers.",
            ]}
          />
          <P>It&apos;s kept in our customer list in Notion. If you send photos, we use them in your mock up.</P>

          <PostH2 id="browser">What&apos;s saved in your browser</PostH2>
          <P>Light or dark mode, whether you sent the penguin away, and your brand guide answers. Clearing your browser data erases all of it.</P>

          <PostH2 id="services">Who else is involved</PostH2>
          <P>Vercel hosts this site and, like any host, handles technical details such as your IP address. We also use your IP address briefly to limit how many guides one visitor can make. OpenRouter, Anthropic, Notion and our email provider handle information only for the jobs described here. Links to other sites follow those sites&apos; own rules.</P>

          <PostH2 id="delete">See it, fix it, delete it</PostH2>
          <P>Email {MAIL} and we&apos;ll show you what we have, correct it or delete it.</P>

          <p className="mt-10 text-[16px] text-muted">Unbound Consulting LLC</p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
