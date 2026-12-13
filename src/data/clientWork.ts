/**
 * Live, clickable deliverables.
 *
 * Everything here must be something a visitor can open and verify. No
 * descriptions of work that cannot be seen — that was the gap this section
 * exists to close.
 */
export interface ClientWork {
  id: string;
  /** What was delivered, in plain terms. */
  kind: string;
  title: string;
  author: string;
  /** One or two sentences on what the work involved. */
  summary: string;
  /** Where a visitor can see it. Internal paths or external URLs. */
  links: Array<{ label: string; href: string }>;
  image?: string;
}

export const CLIENT_WORK: ClientWork[] = [
  {
    id: "encouraging-poetics",
    kind: "Author Website & Content Dashboard",
    title: "Encouraging Poetics",
    author: "Kalandice Thomas",
    summary:
      "A complete author website with a dashboard she runs herself \u2014 blog, events, book pages, reader quotes and a private inbox for reader messages. Built, tested and handed over in a week, and it has not needed us since.",
    links: [
      { label: "Visit the author website", href: "https://encouragingpoetics.com" },
      { label: "Read the case study", href: "/journal/case-study-encouraging-poetics" },
    ],
    image: "/images/books/encouraging-poetics.webp",
  },
  {
    id: "sri-lekha-vempati",
    kind: "Author Website & Editorial Feature",
    title: "Beyond the Rumors",
    author: "Sri Lekha Vempati",
    summary:
      "A full author website built from scratch, plus a published editorial feature introducing the novel to readers — the book's story, its themes, and where to find it.",
    links: [
      { label: "Visit the author website", href: "https://sri-lekha-vempati.vercel.app" },
      { label: "Read the feature", href: "/journal/introducing-beyond-the-rumors" },
    ],
    image: "/images/books/beyond-the-rumors-banner.webp",
  },
  {
    id: "queen-of-nordern",
    kind: "Editorial Review & Launch Campaign",
    title: "The Queen of Nordern: Warriors of Mirral",
    author: "Zari",
    summary:
      "A full editorial review published on this site as part of a multi-phase launch campaign, covering the book's pacing, magic system and the readers it was written for.",
    links: [{ label: "Read the review", href: "/reviews/queen-of-nordern" }],
    image: "/images/books/queen-of-nordern.webp",
  },
  {
    id: "faucet",
    kind: "Editorial Review & Author Positioning",
    title: "Faucet: For We All Have the Power to Glow",
    author: "Mara Aurora",
    summary:
      "An editorial review alongside long-term brand positioning work, building a consistent identity around mindfulness and personal agency.",
    links: [{ label: "Read the review", href: "/reviews/faucet" }],
    image: "/images/books/faucet.webp",
  },
  {
    id: "infectious-injustice",
    kind: "Editorial Review & Backlist Campaign",
    title: "Infectious Injustice",
    author: "Justin Cook",
    summary:
      "A backlist revival campaign for a true-story title published well before, repositioned for thriller and true-crime readers.",
    links: [{ label: "Read the review", href: "/reviews/infectious-injustice" }],
    image: "/images/books/infectious-injustice.webp",
  },
  {
    id: "space-travellers-lover",
    kind: "Editorial Review & Spotlight Campaign",
    title: "The Space Traveller's Lover",
    author: "Omara Williams",
    summary:
      "A dual-angle spotlight campaign bridging space opera and romance readers, with an editorial review anchoring the credibility side.",
    links: [{ label: "Read the review", href: "/reviews/space-travellers-lover" }],
    image: "/images/books/space-travellers-lover.webp",
  },
  {
    id: "flare-chronicles",
    kind: "Editorial Review",
    title: "Flare Chronicles: Into the Blaze",
    author: "Ryan Null",
    summary:
      "A full editorial review written for readers who seek out fast-paced fantasy, published as a dedicated page on this site.",
    links: [{ label: "Read the review", href: "/reviews/flare-chronicles" }],
    image: "/images/books/flare-chronicles.webp",
  },
];

export function getClientWork(): ClientWork[] {
  return CLIENT_WORK;
}
