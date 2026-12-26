import { reviewsData } from "@/data/reviews";
import ReviewCard from "@/components/ReviewCard";
import styles from "./page.module.css";
import Link from "next/link";
import StaggeredText from "@/components/StaggeredText";
import { SITE_URL, absoluteUrl } from "@/lib/site";

// The count is read from the data, so adding a review updates the snippet
// instead of leaving a stale number in a string.
export const metadata = {
  alternates: { canonical: "/reviews" },
  title: { absolute: "Editorial Book Reviews — Honest, In Full, Free to Read" },
  description: `${reviewsData.length} full editorial reviews written by our own team: indie books we ran campaigns for, plus the classics our reader community returns to. No paid praise.`,
};

export default function ReviewsPage() {
  const clientReviews = reviewsData.filter((r) => r.clientWork);
  const shelfReviews = reviewsData.filter((r) => !r.clientWork);

  // The index had no structured data at all while the detail pages it links
  // to are the site's best-performing search surface. An ItemList tells Google
  // this is the hub for them rather than 62 unrelated pages that happen to
  // share a path. Client campaigns lead, matching the order on the page.
  const ordered = [...clientReviews, ...shelfReviews];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl("/reviews")}#page`,
    name: "Editorial Book Reviews",
    description: metadata.description,
    url: absoluteUrl("/reviews"),
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: ordered.length,
      itemListElement: ordered.map((review, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(`/reviews/${review.id}`),
        name: `${review.bookTitle} by ${review.author}`,
      })),
    },
  };

  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <StaggeredText text="Book Reviews" as="h1" className={styles.title} />
            <p className={styles.subtitle}>
              Every review here is written by us, in full. The first group are books we ran campaigns for — read them and judge the work for yourself.
            </p>
            <p className={styles.subtitle}>
              Looking for something to read rather than a particular title?{" "}
              <Link href="/shelves">Browse the shelves</Link> — the same books grouped by
              theme, genre and mood.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.reviewsGrid}>
        <div className={styles.container}>
          {/* Client campaigns lead. The classics below are community reading,
              not commissioned work, and were burying the real client books. */}
          <div className={styles.groupHeader}>
            <h2>Books We&rsquo;ve Worked On</h2>
            <p>
              Editorial reviews written as part of a promotional campaign for the author.
            </p>
          </div>
          <div className={styles.grid}>
            {clientReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          <div className={`${styles.groupHeader} ${styles.groupHeaderSpaced}`}>
            <h2>From Our Reading Shelf</h2>
            <p>
              Books our reader community returns to, reviewed for the love of it.
            </p>
          </div>
          <div className={styles.grid}>
            {shelfReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
