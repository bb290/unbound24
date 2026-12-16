// Guides (Brittany, 2026-12-06: searchable, educational pillar posts; the courses become these guides; "call it guides instead of blog").
// Four pillars, in her order: 1 Online marketing for home service businesses (the main guide), 2 Reviews,
// 3 Why customers can't find you, 4 How service businesses get found (SEO, AEO, unique content).
// `draft: true` keeps a post off the guides list and the sitemap and marks it noindex until Brittany says go live.

export type Post = {
  slug: string;
  title: string;
  description: string;
  pillar: 1 | 2 | 3 | 4;
  updated: string; // YYYY-MM-DD
  draft?: boolean;
};

export const POSTS: Post[] = [
  {
    slug: "online-marketing-for-home-service-businesses",
    title: "Online Marketing for Home Service Businesses: The Complete Guide",
    description:
      "How home service businesses get found, qualified and booked online: Google Business Profile, reviews, a website that answers questions, and content from work you already do.",
    pillar: 1,
    updated: "2026-12-16",
  },
];

export const livePosts = () => POSTS.filter((p) => !p.draft);
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
