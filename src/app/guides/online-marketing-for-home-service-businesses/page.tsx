import type { Metadata } from "next";
import { A, Callout, OL, P, PostH2, PostH3, Quote, UL } from "@/components/guides/Prose";
import { SiteFooter, SiteNav } from "@/components/site";
import { getPost } from "@/content/guides";

// Customer journey stages have no numbers (Brittany, 2026-12-06: "more like a choose your own adventure map than a perfect sequence").
// Pillar 1, the main guide (Brittany, 2026-12-06: "Online Marketing for Home Service Providers (entire ethos)").
// Claude's draft from Brittany's own material: the Local + Loud offer doc, her Brand DNA content angles and the site.
// Quoted lines are hers. Proof is only what she has approved for sales material. No invented numbers.
// `draft: true` in content/guides.ts hides it again (noindex, off the list and the sitemap).

const post = getPost("online-marketing-for-home-service-businesses")!;
const URL = `/guides/${post.slug}`;

export const metadata: Metadata = {
  title: `${post.title} | Unbound24`,
  description: post.description,
  alternates: { canonical: URL },
  robots: post.draft ? { index: false, follow: false } : undefined,
  openGraph: { type: "article", url: URL, title: post.title, description: post.description, images: [{ url: "/og/guide-online-marketing.png?v=1", width: 1200, height: 630, alt: post.title }] },
};

const TOC = [
  ["short-answer", "Short answer"],
  ["what-it-means", "What online marketing means for a home service business"],
  ["journey", "Customer journey"],
  ["found", "Get found"],
  ["qualified", "Get qualified"],
  ["booked", "Get booked"],
  ["loop", "Work creates content. Content creates work."],
  ["line-it-up", "Line it up"],
  ["consistency", "Consistency beats bursts"],
  ["where-to-start", "Where to start"],
  ["faq", "Questions owners ask"],
];

const FAQ: [string, string][] = [
  [
    "What's the most important part of online marketing for a home service business?",
    "Being found and trusted where people already look: your Google Business Profile, reviews and website. Social media helps most when it feeds those three.",
  ],
  [
    "Do referrals still need online marketing?",
    "Yes. Even when someone refers your business, they still Google you, look at your website, reviews and socials before reaching out. Assume every customer starts online.",
  ],
  [
    "What's the best call to action for a home service business?",
    "One that lets people consider you before they reach out: reviews, photos, prices or an instant estimate, answers to common questions, then an easy way to book. \"Call or text for an estimate\" skips consideration, so more leads you get are tire kickers or asking for work you don't do.",
  ],
  [
    "Do I still need a website if I have a Google Business Profile?",
    "Yes. Your profile gets people to you. Your website answers their questions, sorts the right customers in and gives them an easy way to book. You also own your website; you don't own your profile.",
  ],
  [
    "Is SEO dead now that people use AI to search?",
    "No, it changed. AI assistants and Google's AI answers pull from pages that answer a question clearly. Specific, original content from your real jobs matters more now than repeating keywords.",
  ],
  [
    "Do I need to be on every social media platform?",
    "No. Showing up consistently on a few beats showing up randomly on many. One job can become a post on several platforms, so you don't have to make more, just reuse what you have.",
  ],
  [
    "How long does online marketing take to work?",
    "Some pieces pay off quickly, like completing your Google Business Profile and asking every happy customer for a review. Search rankings and content build over months. It's the long game, which is why it has to run as a system, not a burst of effort.",
  ],
  [
    "Can I do this myself?",
    "Yes. Follow the order in \"Where to start.\" If you'd rather build it with help, Local + Loud builds the whole system with you in 12 weeks, then hands it off to you and your team.",
  ],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: post.title,
      description: post.description,
      datePublished: "2026-12-16",
      dateModified: post.updated,
      author: { "@type": "Organization", name: "Unbound24", url: "https://www.unbound24.com" },
      publisher: { "@type": "Organization", name: "Unbound24", url: "https://www.unbound24.com" },
      mainEntityOfPage: `https://www.unbound24.com${URL}`,
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

export default function Post() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav active="/guides" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="max-w-[1200px] mx-auto px-4 sm:px-8 pt-12 pb-24 sm:pt-20">
        <header className="max-w-[760px] flex flex-col gap-6">
          <span className="label tag">Guide</span>
          <h1 className="font-display font-extrabold text-[40px] leading-[1] tracking-[-0.02em] sm:text-[64px]">
            Online Marketing for <span className="torn bg-cyan">Home Service</span> Businesses
          </h1>
          <p className="text-[21px] leading-snug sm:text-[24px] text-pretty">
            How customers find you, decide to trust you, and book.
          </p>
          <p className="label text-muted">Updated {new Date(post.updated + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</p>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_260px] items-start">
          <div className="max-w-[720px] min-w-0">
            <section id="short-answer" className="scroll-mt-24 rounded-[6px] border-2 border-border bg-surface p-6 sm:p-7">
              <p className="label tag mb-3">Short answer</p>
              <p className="text-[19px] leading-[1.65]">
                Online marketing for a home service business is three jobs: <strong>get found, get qualified, get booked.</strong>{" "}They
                match three stages every customer goes through: awareness, consideration and decision. Every customer starts online, even
                referrals: they look you up, check whether you look trustworthy, read your reviews, and book whoever makes it easy. Businesses
                that win run all three as one system, not ten separate chores.
              </p>
            </section>

            <PostH2 id="what-it-means">What online marketing means for a home service business</PostH2>
            <P>
              Online marketing is everything a stranger sees between &ldquo;I need someone&rdquo; and &ldquo;booked for Tuesday.&rdquo;
            </P>
            <P>
              <strong>Every customer starts online.</strong>
              <br />
              Regardless of how they first learn your name, everyone will look up your business.
            </P>
            <OL
              numbered={false}
              items={[
                <><strong>Referrals.</strong>{" "}Someone refers your business. Potential customers will likely Google you, check out your website, read reviews and stalk your socials before booking.</>,
                <><strong>Yard sign, truck wrap, flyer, door hanger, mailer.</strong>{" "}All designed to increase awareness so potential customers will look you up online.</>,
                <><strong>Google or AI.</strong>{" "}Potential customers ask Google or an AI like ChatGPT for information or recommendations.</>,
              ]}
            />

            <PostH2 id="journey">Customer journey: awareness, consideration, decision</PostH2>
            <P>Every customer moves through three stages, in their own order, before booking. Each lines up with a job your marketing has to do.</P>
            <div className="my-8 grid gap-0 sm:grid-cols-3 rounded-[6px] border-2 border-border overflow-hidden">
              {[
                ["Awareness", "They need something and learn your name.", "Get found", "bg-cyan"],
                ["Consideration", "They check you out: website, reviews, photos, prices, and whether you do their kind of job in their area.", "Get qualified", "bg-teal"],
                ["Decision", "They pick someone and reach out, or book.", "Get booked", "bg-lilac"],
              ].map(([t, d, job, f]) => (
                <div key={t} className={`${f} text-ink p-5 flex flex-col gap-2 border-b-2 sm:border-b-0 sm:border-r-2 last:border-0 border-ink`}>
                  <p className="font-display font-extrabold text-[24px] leading-none">{t}</p>
                  <p className="text-[15px] leading-snug">{d}</p>
                  <p className="label tag mt-auto pt-2">{job}</p>
                </div>
              ))}
            </div>
            <P>
              <strong>Consideration is where most qualification happens.</strong>{" "}It&apos;s where customers figure out whether you do what
              they need, where they live, at a price they expect, and whether they trust you. When your website, reviews and profile answer
              those questions, people who reach out have already qualified themselves.
            </P>
            <PostH3>Why &ldquo;call or text for an estimate&rdquo; is the worst call to action</PostH3>
            <P>
              It skips consideration completely. It asks someone to go straight from &ldquo;I just heard your name&rdquo; to a phone call,
              with nothing in between. Nobody has been sorted, so the leads you do get are more likely to be tire kickers: people requesting
              services you don&apos;t provide (or don&apos;t want to), asking 100 questions, asking for references.
            </P>
            <P>
              The fix isn&apos;t hiding your phone number. It&apos;s giving people a way to consider you first: real reviews, real photos,
              prices or an instant estimate, answers to common questions, then an easy way to book.
            </P>
            <P>
              Every stage can lose them. A half-finished profile, a website that doesn&apos;t answer their question, three reviews from years
              ago, a contact form that goes nowhere. Online marketing is finding those leaks, fixing them, and keeping them fixed.
            </P>

            <PostH2 id="found">Get found (awareness)</PostH2>
            <P>You can&apos;t be chosen if you can&apos;t be seen. Getting found has four parts.</P>
            <PostH3>Your Google Business Profile</PostH3>
            <P>
              For a local service business, your profile is often the first thing a customer sees, before your website. Fill out every field:
              categories, services, service area, hours and real photos. Then keep posting to it, like you&apos;d post to social media.
              It&apos;s free, and it&apos;s where map searches land.
            </P>
            <PostH3>Same details everywhere</PostH3>
            <P>
              Your business name, address, phone number, hours and service area should match on your profile, website, directories and
              social accounts. When they don&apos;t match, search engines are less sure you are who you say you are.
            </P>
            <PostH3>A page for every service and every area</PostH3>
            <P>
              One &ldquo;Services&rdquo; page with a list doesn&apos;t give search engines much to work with. A page for each service you want
              to sell, and each area you serve, gives them (and your customers) something specific to match.
            </P>
            <PostH3>Content that answers real questions</PostH3>
            <P>
              Search has changed. Repeating keywords on a page doesn&apos;t work like it used to. Google and AI answer engines like ChatGPT
              favor pages that answer the question someone asked, with real examples. The best source of topics is
              free: the questions your customers already ask.
            </P>
            <Quote>Real questions from leads and customers become website &amp; social content. Content increases Google and AI ranking, which brings more leads; content answers their questions, qualifying your best customers to book, ready to buy.</Quote>

            <PostH2 id="qualified">Get qualified (consideration)</PostH2>
            <P>
              Getting found brings people to you. Getting qualified decides whether right-fit people stay, and whether wrong-fit people sort
              themselves out before taking up your afternoon.
            </P>
            <PostH3>Look like someone, not anyone</PostH3>
            <P>
              Every customer is afraid of getting scammed. A template website with stock photos tells them you could be anyone. Real photos
              of your crew and jobs, a clear voice, and a look that&apos;s yours tell them who they&apos;re letting into their home.
              Intentionally or not, your business has a vibe. It might as well be one you chose.
            </P>
            <Callout label="Free">
              <P>
                Not sure what your brand is yet? Our <A href="/#brand-guide">free brand guide</A> asks a few questions about your business
                (about 5 minutes, no email required) and writes your values, voice and look down for you.
              </P>
            </Callout>
            <PostH3>Answer questions before they call</PostH3>
            <P>
              Price ranges, what&apos;s included, how long a job takes, which areas you cover. When your website answers these up front,
              people who reach out already know what to expect, and those who were never a fit don&apos;t call.
            </P>
            <PostH3>Let tools do the sorting</PostH3>
            <P>
              An instant estimate gives a ballpark price before any conversation. A short quiz or assessment points people to the right
              service. FAQs answer and filter at the same time. Your time goes to people most likely to book.
            </P>

            <PostH2 id="booked">Get booked (decision)</PostH2>
            <PostH3>Reviews are the deciding vote</PostH3>
            <P>
              When two businesses look about the same, reviews break the tie. Ask every happy customer at the right moment: when the job
              closes. Make it one tap. Then respond to every review, good or bad, in your own voice. Reviews are also great content: each
              can become a post.
            </P>
            <PostH3>Make the next step obvious</PostH3>
            <P>
              Online booking, a clear button, one next step per page. Connect it to software you already run jobs in, like Housecall
              Pro, Jobber or ServiceTitan, so new leads land where you work instead of in another inbox.
            </P>

            <PostH2 id="loop">Work creates content. Content creates work.</PostH2>
            <P>
              Here&apos;s the part most marketing advice skips: you don&apos;t have to invent content. Every job you already do is content.
              Here&apos;s the loop:
            </P>
            <OL
              items={[
                <><strong>Do the job.</strong> Great service, start to finish.</>,
                <><strong>Capture it.</strong> Photos and short videos, pulled from the app you already use.</>,
                <><strong>Close it out.</strong> A thoughtful close-out: ask for feedback, then a Google review.</>,
                <><strong>Repurpose it.</strong> Photos, videos and reviews become posts, website pages and profile updates.</>,
                <><strong>Get found.</strong> More content means more ways for the right people to find you.</>,
                <><strong>Qualify and book.</strong> Your site answers questions and books right-fit customers. Then do the next job.</>,
              ]}
            />

            <PostH2 id="line-it-up">Line it up</PostH2>
            <P>
              Marketing doesn&apos;t live on its own. Your posts, website, sales process and service all have to tell the
              same story.
            </P>
            <Quote>
              When content doesn&apos;t match the website, the website doesn&apos;t match the sales process, and the sales process doesn&apos;t
              match the service, the entire customer experience is off. You close the wrong customer, expectations are not met, everyone is
              frustrated.
            </Quote>
            <P>Check yours with four questions:</P>
            <UL
              items={[
                "Would someone who found you on social media recognize your website?",
                "Does your website promise what your sales conversation delivers?",
                "Does the job match what you sold?",
                "Are you attracting customers you actually want to work with?",
              ]}
            />

            <PostH2 id="consistency">Consistency beats bursts</PostH2>
            <P>
              Most marketing fails the same way: a busy month of posting, then nothing for six weeks because jobs got busy. This is not a
              quick fix or a crash diet. It&apos;s a lifestyle, so it has to be built into how your business already runs.
            </P>
            <P>
              The fix is a system: posts planned and scheduled 4-8 weeks in advance, a review request that goes out at every close-out, and
              content captured on every job without anyone having to remember. Small business is chaos. Systems don&apos;t make the chaos stop.
              They&apos;re how you keep up with it.
            </P>

            <PostH2 id="where-to-start">Where to start, in order</PostH2>
            <OL
              items={[
                "Claim your Google Business Profile and fill out every field.",
                "Make your name, address, phone number, hours and service area match everywhere.",
                "Set up a review request that goes out at every job close-out.",
                "Fix your website basics: who you are, what you do, where you work, real photos and one clear next step that lets people consider you first (not \"call or text for an estimate\").",
                "Point your yard signs, trucks and flyers to your website.",
                "Capture photos and short videos on every job.",
                "Post consistently, planned weeks ahead.",
                "Turn customer questions into pages and posts.",
                "Add tools that qualify: an instant estimate, a quiz, FAQs that answer and filter.",
              ]}
            />


            <PostH2 id="faq">Questions owners ask</PostH2>
            <div className="rounded-[6px] border-2 border-border bg-surface">
              {FAQ.map(([q, a]) => (
                <details key={q} className="group border-b-2 border-border last:border-b-0">
                  <summary className="cursor-pointer list-none flex items-start justify-between gap-4 px-5 py-4 font-display font-bold text-[19px] leading-snug">
                    {q}
                    <span aria-hidden="true" className="shrink-0 font-mono text-[20px] leading-none mt-0.5 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="px-5 pb-5 text-[17px] leading-[1.65]">{a}</p>
                </details>
              ))}
            </div>

            <section className="mt-16 rounded-[6px] border-2 border-border bg-lilac text-ink p-7 sm:p-9 flex flex-col gap-4">
              <span className="label tag">Next step</span>
              <p className="font-display font-extrabold text-[28px] leading-tight sm:text-[34px]">Want the whole system built with you?</p>
              <p className="text-[18px] leading-relaxed max-w-[52ch]">
                Local + Loud is a custom online marketing system for home service businesses. In 12 weeks, you&apos;ll have a simple system to
                consistently book jobs you want, with people you like, at margins you deserve.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="/local-loud" className="btn btn-cta">See Local + Loud</a>
                <a href="/#brand-guide" className="btn btn-secondary">Free brand guide</a>
              </div>
            </section>
          </div>

          <nav aria-label="In this guide" className="hidden lg:block sticky top-24 rounded-[6px] border-2 border-border bg-surface p-5">
            <p className="label tag mb-3">In this guide</p>
            <ol className="flex flex-col gap-2 text-[15px] leading-snug">
              {TOC.map(([id, t]) => (
                <li key={id}><a href={`#${id}`} className="hover:underline decoration-cyan decoration-2 underline-offset-4">{t}</a></li>
              ))}
            </ol>
          </nav>
        </div>
      </article>

      <SiteFooter />
    </div>
  );
}
