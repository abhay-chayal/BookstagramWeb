/**
 * Monthly indie / self-published new-release editions.
 *
 * Why this file exists: no one maintains a current list of self-published
 * releases. The trade press and the "indie" roundups (CLMP, Barnes & Noble
 * Press, Books of Brilliance) all mean independent *presses* — not authors
 * who published themselves. The one self-published listing we found had gone
 * stale eight months earlier. That is the gap this page fills.
 *
 * The rule for this file: a book is listed only when we can say how we know
 * it is self-published and that the release date is real. `verifiedVia` is
 * required, not optional, so a book cannot be added without it. We would
 * rather publish a short, true list than a long one we cannot stand behind.
 */

export interface ReleaseBook {
  /** Book title as the author publishes it. */
  title: string;
  author: string;
  /** One genre, in the author's own words where we have them. */
  genre: string;
  /** Actual publication date, YYYY-MM-DD. Not a pre-order placeholder. */
  releaseDate: string;
  /** 1–2 sentences. The author's framing, not our review. */
  blurb: string;
  coverImage?: string;
  buyUrl?: string;
  /** Author's own Instagram handle, including the @. */
  authorInstagram?: string;
  /**
   * How we established this is self-published and the date is real — an
   * author submission, a verified imprint, our own campaign. Required: a
   * book with no provenance does not go on the list.
   */
  verifiedVia: string;
}

export type EditionStatus =
  /** Live, with its books confirmed. */
  | "published"
  /** Live and taking submissions; the month has not closed yet. */
  | "open"
  /** Not linked or indexed yet. */
  | "draft";

export interface ReleaseEdition {
  /** URL slug, e.g. "january-2027". */
  slug: string;
  /** 1–12. Used for ordering, not display. */
  month: number;
  year: number;
  /** Display label, e.g. "January 2027". */
  monthLabel: string;
  /** YYYY-MM-DD this edition went live. */
  publishedAt: string;
  status: EditionStatus;
  /** Last date an author can submit for this edition, YYYY-MM-DD. */
  submissionsCloseAt: string;
  /** Opening paragraph. Written per edition, never templated. */
  intro: string;
  books: ReleaseBook[];
}

export const RELEASE_EDITIONS: ReleaseEdition[] = [
  {
    slug: "january-2027",
    month: 1,
    year: 2027,
    monthLabel: "January 2027",
    publishedAt: "2026-12-16",
    status: "open",
    submissionsCloseAt: "2026-12-28",
    intro:
      "This is the first edition, and it is open rather than finished. Every book here is published by the author themselves — no imprints, no small presses, no pre-order placeholders. If you are an indie author with a book out in January, the list is taking submissions until 28 December.",
    books: [],
  },
];

/** Newest first. Editions are ordered by date, not by position in the array. */
function byNewest(a: ReleaseEdition, b: ReleaseEdition) {
  return b.year - a.year || b.month - a.month;
}

export function getAllEditions(): ReleaseEdition[] {
  return [...RELEASE_EDITIONS].sort(byNewest);
}

/** Everything crawlable: published and open editions, newest first. */
export function getLiveEditions(): ReleaseEdition[] {
  return getAllEditions().filter((e) => e.status !== "draft");
}

export function getEditionBySlug(slug: string): ReleaseEdition | undefined {
  return RELEASE_EDITIONS.find((e) => e.slug === slug);
}

/** The edition currently accepting submissions, if any. */
export function getOpenEdition(): ReleaseEdition | undefined {
  return getAllEditions().find((e) => e.status === "open");
}

/** Total books listed across every live edition. */
export function getListedBookCount(): number {
  return getLiveEditions().reduce((n, e) => n + e.books.length, 0);
}
