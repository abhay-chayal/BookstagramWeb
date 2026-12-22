// Search-facing copy for each service page: the page title and H1 an author
// would search for, the meta description, and a short FAQ answering the
// questions authors ask before they buy. Keep prices in step with /pricing.

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface SolutionSeo {
  headline: string;
  description: string;
  faqs: ServiceFaq[];
}

export const solutionSeo: Record<string, SolutionSeo> = {
  "book-reviews": {
    headline: "Editorial Book Reviews for Indie Authors",
    description:
      "A professional, honest editorial review of your book, published as its own feature page you can quote and link to. For indie and traditionally published authors.",
    faqs: [
      { q: "Will the review be positive?", a: "It will be honest. We focus on what the book does well and who it is for, and we never publish a rating or praise we don't mean." },
      { q: "Can I quote the review in my marketing?", a: "Yes. You can quote it on your Amazon page, website, ads and social posts, with a link back to the review." },
      { q: "Is a review included in a package?", a: "Yes. A professional review and feature page are part of every package, starting with Spotlight." },
    ],
  },
  // Separated by intent from /bookstagram-promotion, which is the guide. Both
  // pages carried near-identical titles ("Instagram Book Promotion for
  // Authors" and "Bookstagram Promotion for Authors") and were splitting one
  // signal. This page now takes the commercial query — hiring someone — while
  // the guide takes the informational one. "Hire a bookstagrammer" also has no
  // agency competition on page one: it is blog posts and freelance listings.
  "instagram-promotion": {
    headline: "Hire a Bookstagrammer to Promote Your Book",
    description:
      "Hire us to promote your book on Instagram: feed posts, reels, stories and captions made for the readers of your genre. One-time campaigns, no retainer, and the content is yours to keep.",
    faqs: [
      { q: "What does it cost to hire a bookstagrammer?", a: "Rates across the market vary widely, and many accounts take a free review copy instead of payment. Our own campaign packages are listed on the pricing page with no retainer and no lock-in." },
      { q: "Do you guarantee followers or sales?", a: "No. Nobody can honestly guarantee either. We commit to the work: content made for your book and the readers it was written for." },
      { q: "Will I keep the content?", a: "Yes. Every post, reel and graphic is yours to post on your own accounts and reuse anywhere." },
      { q: "Does it work for older books?", a: "Yes. Backlist books are often the easiest to promote, because there are already reviews and readers to point to." },
      { q: "How is this different from your Bookstagram guide?", a: "The guide explains how book promotion on Instagram works, free and in full, whether or not you hire anyone. This page is the service: us doing it for your book." },
    ],
  },
  "promotional-graphics": {
    headline: "Book Promo Graphics & Social Media Kits",
    description:
      "Custom book promo graphics for authors: cover showcases, quote cards, launch announcements, banners and social media templates for every platform.",
    faqs: [
      { q: "What sizes do I get?", a: "Square and portrait for feeds, vertical for stories and reels, and wide banners for your website and newsletter." },
      { q: "Can I use them in ads?", a: "Yes. The graphics are yours, and they can be used in Facebook and Instagram ads." },
      { q: "Do you need my cover file?", a: "A high-resolution cover helps. If you only have the Amazon image, we can work from that." },
    ],
  },
  "cinematic-trailers": {
    headline: "Book Trailers for Indie Authors",
    description:
      "Cinematic book trailers and short reels for indie authors, cut for Instagram Reels, TikTok and YouTube Shorts, plus a widescreen version for your website.",
    faqs: [
      { q: "How long is a book trailer?", a: "Most of ours run 15 to 45 seconds. Short trailers work best on Reels, TikTok and Shorts, where viewers decide in the first two seconds." },
      { q: "Which formats do I get?", a: "A 9:16 vertical version for Reels, TikTok and Shorts, and a 16:9 widescreen version for YouTube and your website." },
      { q: "Is a trailer included in a package?", a: "A cinematic promotional reel is included in the Signature Launch package. Extra trailers can be added to any package." },
    ],
  },
  "meta-ads": {
    headline: "Facebook & Instagram Ads for Authors",
    description:
      "Ready-to-run Facebook and Instagram ads for your book, from $179, plus a one-time campaign setup on your own ad account for series authors and launches.",
    faqs: [
      { q: "Do Facebook ads work for books?", a: "They can, especially for series, launches and price promotions, where one new reader is worth several books. For a single book at full price, ads often cost more than they earn, and we will tell you so." },
      { q: "Who pays the ad budget?", a: "You do, directly to Meta, on your own ad account. We never hold your ad money." },
      { q: "Do you offer monthly ad management?", a: "No. We make the ads and, for series and launches, set up and test one campaign for 14 days with an honest report." },
    ],
  },
  "author-website": {
    headline: "Author Website Design",
    description:
      "Custom author website design: a page for every book, author bio, blog, retailer links, review showcases and newsletter signup. Fast and mobile-friendly.",
    faqs: [
      { q: "What pages does an author website include?", a: "A homepage, an About the Author page, a page for each book, a blog, and a contact page, with retailer links and review showcases." },
      { q: "Can I order just a website?", a: "Yes. A standalone author website is quoted individually. It is also included in the Author Brand package." },
      { q: "Will the site have a newsletter signup?", a: "Yes. We connect it to your email provider so readers can join your list from any page." },
    ],
  },
  "website-promotion": {
    headline: "Book Feature Pages on Bookstagram Club",
    description:
      "A dedicated feature page for your book on the Bookstagram Club website, with cover, description, review and buy links, listed in its genre.",
    faqs: [
      { q: "What is on the feature page?", a: "Your cover, description, review highlights, author bio and direct buy links." },
      { q: "Can I link to the page?", a: "Yes. Share it from your website, newsletter and social posts as a ready-made page for your book." },
      { q: "Is it included in a package?", a: "Yes. A feature page is part of every package." },
    ],
  },
  "newsletter-promotion": {
    headline: "Book Newsletter Promotion",
    description:
      "Feature your book in the Bookstagram Club reader newsletter, with copy written around your book's best hooks and a direct link to buy.",
    faqs: [
      { q: "Is the newsletter feature included in a package?", a: "Yes. It is part of the Signature Launch and Author Brand packages." },
      { q: "Do you write the copy?", a: "Yes. We write it around your book's strongest hooks and quotes, and you approve it before it is sent." },
      { q: "Can you help me start my own newsletter?", a: "Yes. Newsletter and subscriber setup is part of the Author Brand package." },
    ],
  },
  "editorial-support": {
    headline: "Manuscript Editing & Editorial Support",
    description:
      "Editorial support for authors before publication: developmental feedback, structural notes, copyediting, proofreading and help with your blurb.",
    faqs: [
      { q: "What kind of editing do you offer?", a: "We start with an assessment, then agree what the manuscript needs: developmental feedback, structural and pacing notes, copyediting or proofreading." },
      { q: "How is it priced?", a: "Editorial work is quoted per manuscript, based on length and the level of editing agreed." },
      { q: "Can editing lead into promotion?", a: "Yes. Many authors move straight from editing into launch planning with us." },
    ],
  },
  "launch-strategy": {
    headline: "Book Launch Strategy & Backlist Campaigns",
    description:
      "A book launch strategy built around your release date, or a backlist campaign for a book that's already out: positioning, timeline and content plan.",
    faqs: [
      { q: "When should I start planning my launch?", a: "Ideally two to three months before release, so there is time to build anticipation. It is never too late, though." },
      { q: "Can you relaunch an older book?", a: "Yes. Backlist campaigns reintroduce a published book to readers who missed it the first time." },
      { q: "Is launch strategy included in a package?", a: "Yes. The Signature Launch package includes a full launch strategy and campaign timeline." },
    ],
  },
  "ai-tech-solutions": {
    headline: "AI & Software for Bookstores and Publishers",
    description:
      "Custom software, sales dashboards, data pipelines and AI tools for bookstores, publishers and book businesses, scoped and priced per project.",
    faqs: [
      { q: "Do I need to buy marketing to use this?", a: "No. Bookstores and publishers can work with us on technology alone." },
      { q: "What do you build?", a: "Sales dashboards, catalogue and inventory systems, data integrations, recommendation tools and workflow automation." },
      { q: "How is it priced?", a: "Each project is scoped and quoted individually after a discovery call." },
    ],
  },
  "author-features": {
    headline: "Author Interviews & Spotlight Features",
    description:
      "An author interview and spotlight feature on Bookstagram Club, introducing your writing journey, inspiration and upcoming books to new readers.",
    faqs: [
      { q: "How does the interview work?", a: "We send thoughtful questions about your writing and your book, then shape your answers into an editorial feature you approve." },
      { q: "Can I share the feature?", a: "Yes. Link to it from your website, newsletter and social posts." },
      { q: "Is it included in a package?", a: "Yes. An author feature and interview is part of the Signature Launch package." },
    ],
  },
};

export function getSolutionSeo(id: string): SolutionSeo | undefined {
  return solutionSeo[id];
}
