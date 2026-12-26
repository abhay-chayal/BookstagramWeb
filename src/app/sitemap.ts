import type { MetadataRoute } from "next";
import { getAllSolutions } from "@/data/solutions";
import { reviewsData } from "@/data/reviews";
import { getPublishedArticles } from "@/data/journal";
import { NEWSLETTER_ISSUES } from "@/data/newsletter";
import { getLiveEditions } from "@/data/releases";
import { getLiveShelves } from "@/data/shelves";
import { SITE_URL } from "@/lib/site";

// Regenerated daily so scheduled articles appear on their publication date
// without a redeploy.
export const revalidate = 86400;


const BASE_URL = SITE_URL;

/** Content dates are plain YYYY-MM-DD strings; fall back to build time. */
function publishedDate(value?: string): Date {
  if (!value) return new Date();
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Priority is relative within the site, not an absolute score: the pillar
  // page and commercial pages rank above the editorial archive.
  const staticPaths: Array<{
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }> = [
    // "/" so the listed URL matches the homepage's canonical (https://bookstagramclub.shop/).
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/bookstagram-promotion", priority: 0.9, changeFrequency: "monthly" },
    { path: "/solutions", priority: 0.9, changeFrequency: "monthly" },
    { path: "/pricing", priority: 0.8, changeFrequency: "monthly" },
    { path: "/portfolio", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { path: "/about", priority: 0.7, changeFrequency: "yearly" },
    { path: "/journal", priority: 0.7, changeFrequency: "weekly" },
    { path: "/reviews", priority: 0.7, changeFrequency: "weekly" },
    { path: "/shelves", priority: 0.8, changeFrequency: "weekly" },
    { path: "/newsletter", priority: 0.6, changeFrequency: "weekly" },
    { path: "/indie-book-releases", priority: 0.8, changeFrequency: "monthly" },
    { path: "/tools", priority: 0.6, changeFrequency: "monthly" },
    { path: "/tools/book-launch-timeline", priority: 0.8, changeFrequency: "monthly" },
    { path: "/community", priority: 0.5, changeFrequency: "monthly" },
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map(
    ({ path, priority, changeFrequency }) => ({
      // The homepage canonical resolves to the bare origin with no trailing
        // slash, so the sitemap must say the same. Listing "/" here while the
        // page declares the slashless form is exactly what puts a URL in
        // Search Console's "Alternate page with proper canonical tag".
        url: path === "/" ? BASE_URL : `${BASE_URL}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
    })
  );

  for (const solution of getAllSolutions()) {
    entries.push({
      url: `${BASE_URL}/solutions/${solution.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  // Editorial entries carry their own publication date, so crawlers can tell
  // what actually changed instead of seeing every URL stamped with build time.
  for (const article of getPublishedArticles()) {
    entries.push({
      url: `${BASE_URL}/journal/${article.slug}`,
      lastModified: publishedDate(article.publishedAt),
      changeFrequency: "yearly",
      priority: 0.6,
    });
  }
  for (const issue of NEWSLETTER_ISSUES) {
    entries.push({
      url: `${BASE_URL}/newsletter/${issue.slug}`,
      lastModified: publishedDate(issue.publishedAt),
      changeFrequency: "yearly",
      priority: 0.5,
    });
  }
  // Monthly release editions. Each carries its own publication date so a
  // crawler can see which month actually changed.
  for (const edition of getLiveEditions()) {
    entries.push({
      url: `${BASE_URL}/indie-book-releases/${edition.slug}`,
      lastModified: publishedDate(edition.publishedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // Shelves rank above the individual classic reviews they are built from:
  // "dystopian novels" is a query readers actually make, while "The Great
  // Gatsby review" is one we cannot win.
  for (const shelf of getLiveShelves()) {
    entries.push({
      url: `${BASE_URL}/shelves/${shelf.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // Client campaign reviews outrank the classics archive.
  for (const review of reviewsData) {
    entries.push({
      url: `${BASE_URL}/reviews/${review.id}`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: review.clientWork ? 0.7 : 0.4,
    });
  }

  return entries;
}
