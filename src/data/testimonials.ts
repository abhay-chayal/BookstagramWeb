/**
 * Real client testimonials only.
 *
 * Every entry must be something the named person actually said, with their
 * permission to publish it. The site previously carried invented quotes
 * credited to real authors; that is what this file exists to prevent.
 *
 * Leave the array empty rather than filling it — the testimonials section
 * renders nothing at all when there is nothing genuine to show.
 */
export interface Testimonial {
  id: string;
  /** The quote, in the client's own words, unedited beyond trimming. */
  quote: string;
  /** Full name as they want to be credited. */
  name: string;
  /** e.g. "Author of Beyond the Rumors" */
  role: string;
  /** Optional headshot in /public/images/authors/ */
  photo?: string;
  /** Optional link to their site or book page. */
  link?: string;
  /** What we delivered for them — keeps the quote anchored to real work. */
  workDone?: string;
  /** Slug of the related review on this site, if there is one. */
  reviewSlug?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  // Add real, permissioned quotes here. Example shape:
  // {
  //   id: "sri-lekha-vempati",
  //   quote: "…",
  //   name: "Sri Lekha Vempati",
  //   role: "Author of Beyond the Rumors",
  //   photo: "/images/authors/sri-lekha-vempati.webp",
  //   link: "https://sri-lekha-vempati.vercel.app",
  //   workDone: "Author website and editorial feature",
  // },
];

export function getTestimonials(): Testimonial[] {
  return TESTIMONIALS;
}
