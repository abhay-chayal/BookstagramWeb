import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { reviewsData } from "@/data/reviews";
import { getShelvesForBook, getSimilarBooks } from "@/data/shelves";
import styles from "./page.module.css";
import StaggeredText from "@/components/StaggeredText";
import FadeIn from "@/components/FadeIn";
import PromoteYourBook from "@/components/PromoteYourBook";
import Breadcrumbs from "@/components/Breadcrumbs";
import ReactMarkdown from "react-markdown";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

export function generateStaticParams() {
  return reviewsData.map((review) => ({
    slug: review.id,
  }));
}

/**
 * Trim review prose to a whole word for use in a meta description.
 *
 * The review bodies are markdown, so emphasis markers have to come out
 * first — otherwise a result reads `Susan Cain's *Quiet: The Power of
 * Introverts*` with the asterisks shown literally in Google.
 */
function clip(text: string, max: number): string {
  const clean = text
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1") // links and images -> their text
    .replace(/[*_`]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : max).replace(/[,;:.\u2014-]+$/, "")}…`;
}

/**
 * The buy link is an Amazon URL for all but a few books, and the button said
 * so in fixed text. Anaganaga O Nanna is sold on telugubooks.in, where a
 * button reading "Buy on Amazon" sends the reader somewhere they were not
 * promised. Name the shop we are actually linking to.
 */
/**
 * BCP-47 code for the `lang` attribute on the original-script title, so
 * screen readers and the browser's font matching treat it as that language
 * rather than as English. Returns undefined for anything unmapped: a wrong
 * code is worse than none, because it makes a reader announce the line in
 * the wrong voice.
 */
const LANGUAGE_TAGS: Record<string, string> = {
  Telugu: "te",
};

function buyButtonLabel(url: string): string {
  let host = "";
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "Buy the Book";
  }
  if (/(^|\.)(amazon\.|a\.co$)/.test(host)) return "Buy on Amazon";
  if (host === "telugubooks.in") return "Buy on TeluguBooks";
  return "Buy the Book";
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const review = reviewsData.find((r) => r.id === slug);
  if (!review) return { title: "Not Found" };

  // All 62 review pages shared one description — "Read our comprehensive
  // editorial review of X by Y. Rating: Z." — which says nothing about the
  // book and reads identically in every result. These pages rank between 4.6
  // and 7 and take no clicks at all, so the snippet is where the click is
  // being lost. The opening line of the review we actually published is
  // specific to each book and already written; use that.
  const opener = review.sections[0]?.content[0] ?? "";
  const description = opener
    ? `${clip(opener, 112)} Our full editorial review${review.rating ? `, rated ${review.rating}` : ""}.`
    : `A spotlight on ${review.bookTitle} by ${review.author}: the story, its themes and who it is for.`;

  // Brand last was costing space no one searches for — Search Console shows
  // no brand queries at all. The rating earns the click instead.
  //
  // Seven of the 61 books have subtitles long enough to blow past what
  // Google displays ("Infectious Injustice: The True Story of Survival and
  // Loss against Corruption by Justin Cook — Review, 4.5/5" is 107
  // characters). Rather than let the end be cut off mid-word, drop the least
  // valuable part first: the subtitle, then the rating, then the author.
  const mainTitle = review.bookTitle.split(":")[0].trim();
  const suffix = review.rating ? `Review, ${review.rating}` : "Editorial Review";
  const candidates = [
    `${review.bookTitle} by ${review.author} — ${suffix}`,
    `${mainTitle} by ${review.author} — ${suffix}`,
    `${mainTitle} by ${review.author} — Review`,
    `${mainTitle} — ${suffix}`,
  ];
  const generatedTitle =
    candidates.find((c) => c.length <= 62) ?? candidates[candidates.length - 1];

  // A book may carry its own pair; see the note on seoTitle in reviews.ts.
  const title = review.seoTitle ?? generatedTitle;
  const metaDescription = review.seoDescription ?? description;

  return {
    alternates: { canonical: `/reviews/${slug}` },
    title: { absolute: title },
    description: metaDescription,
    openGraph: {
      title,
      description: metaDescription,
      images: [{ url: review.coverImage }],
    },
  };
}

export default async function ReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const review = reviewsData.find((r) => r.id === slug);

  if (!review) {
    notFound();
  }

  const buyLabel = buyButtonLabel(review.amazonLink);
  const similar = getSimilarBooks(review.id, 3);
  const shelves = getShelvesForBook(review.id);

  // Parse rating number for Schema.org (e.g. "4.8/5" -> 4.8)
  const numericRating = review.rating ? parseFloat(review.rating.split("/")[0]) : undefined;

  const reviewUrl = absoluteUrl(`/reviews/${review.id}`);

  // Review snippets are the site's fastest-growing search surface — 5
  // impressions at position 9.2 in mid-December, 32 at 6.44 a week later — so
  // the markup is worth getting exactly right.
  //
  // The cover image was emitted as a site-relative path ("/images/books/x.webp").
  // Schema.org image values must be absolute, so Google was discarding it and
  // the snippet lost its thumbnail.
  //
  // reviewBody is built from the review we actually published, never a
  // summary written for the crawler. There is deliberately no datePublished:
  // the review data carries no date, and inventing one would be telling
  // Google something untrue to win a recommended field.
  // clip() also strips the markdown the sections are written in. Without it
  // the asterisks and link syntax go to Google inside reviewBody.
  const reviewBody = clip(
    review.sections.flatMap((section) => section.content).join(" "),
    1500
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Review",
    "@id": `${reviewUrl}#review`,
    "url": reviewUrl,
    "mainEntityOfPage": { "@type": "WebPage", "@id": reviewUrl },
    "name": `${review.bookTitle} — review`,
    "itemReviewed": {
      "@type": "Book",
      "name": review.bookTitle,
      "author": {
        "@type": "Person",
        "name": review.author,
      },
      "image": absoluteUrl(review.coverImage),
      // The retail page identifies the same book without claiming it is the
      // book's canonical home, which `url` would.
      ...(review.amazonLink ? { "sameAs": review.amazonLink } : {}),
    },
    ...(numericRating && {
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": numericRating,
        "bestRating": "5",
        "worstRating": "1",
      },
    }),
    ...(reviewBody ? { "reviewBody": reviewBody } : {}),
    "author": {
      "@type": "Organization",
      "name": SITE_NAME,
      "url": SITE_URL,
    },
    "publisher": {
      "@type": "Organization",
      "name": SITE_NAME,
      "url": SITE_URL,
    },
  };

  return (
    <main className={styles.main}>
      {/* Schema.org Structured Data for Google Rich Snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Cinematic Hero Header */}
      <section className={styles.hero}>
        <Image
          src={review.coverImage}
          alt=""
          fill
          className={styles.heroBackground}
          sizes="100vw"
          priority
        />
        <div className={styles.heroOverlay}></div>

        <div className={styles.heroContent}>
          <FadeIn direction="up" delay={0.1}>
            <div className={styles.heroCoverWrapper}>
              <Image
                src={review.coverImage}
                alt={`${review.bookTitle} Cover`}
                fill
                className={styles.heroCover}
                sizes="180px"
                priority
              />
            </div>
          </FadeIn>

          <StaggeredText text={review.bookTitle} as="h1" className={styles.title} />

          {review.originalTitle && (
            <FadeIn direction="up" delay={0.3}>
              <p
                className={styles.originalTitle}
                lang={review.language ? LANGUAGE_TAGS[review.language] : undefined}
              >
                {review.originalTitle}
              </p>
            </FadeIn>
          )}

          <FadeIn direction="up" delay={0.4}>
            <div className={styles.badges}>
              <div className={styles.badge}>By {review.author}</div>
              {review.language && (
                <div className={styles.badge}>{review.language}</div>
              )}
              {review.rating && (
                <div className={styles.badge}>
                  <span className={styles.badgeStar}>★</span> {review.rating}
                </div>
              )}
              <div className={styles.badge}>Reviewer: {review.reviewer}</div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Editorial Content Container */}
      <article className={styles.editorialContainer}>
        <Breadcrumbs
          items={[
            { name: "Book Reviews", href: "/reviews" },
            { name: review.bookTitle },
          ]}
        />
        {review.sections.map((section, idx) => (
          <FadeIn key={idx} direction="up" delay={0.1}>
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>{section.title}</h2>

              {section.type === "text" ? (
                section.content.map((paragraph, pIdx) => (
                  <p key={pIdx} className={styles.paragraph}>
                    {paragraph}
                  </p>
                ))
              ) : (
                <ul className={styles.list}>
                  {section.content.map((item, iIdx) => (
                    <li key={iIdx} className={styles.listItem}>
                      <ReactMarkdown>{item}</ReactMarkdown>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </FadeIn>
        ))}

        {/* Author B2B Feature Banner */}
        <FadeIn direction="up" delay={0.2}>
          <div className={styles.authorBanner}>
            <span className={styles.authorBannerBadge}>For Authors</span>
            <h3>Want Your Book Featured Next?</h3>
            <p>
              We craft in-depth editorial features, targeted Instagram campaigns, and ARC tours to connect your book with readers eager to discover it.
            </p>
            <Link href="/contact?plan=promotion" className={styles.authorBannerBtn}>
              Feature Your Book on Bookstagram Club
            </Link>
          </div>
        </FadeIn>
        {/*
          * The reason this page exists at all, for a reader rather than for
          * us: somewhere to go next. A review of a famous book is a dead end
          * otherwise - they finish reading and leave.
          */}
        {similar.length > 0 && (
          <FadeIn direction="up">
            <section className={styles.readNext} aria-labelledby="read-next">
              <h2 id="read-next" className={styles.readNextTitle}>
                If you liked this, read next
              </h2>
              <ul className={styles.readNextGrid}>
                {similar.map((book) => (
                  <li key={book.id} className={styles.readNextCard}>
                    <Link href={`/reviews/${book.id}`} className={styles.readNextLink}>
                      <div className={styles.readNextCover}>
                        <Image
                          src={book.coverImage}
                          alt={`Cover of ${book.bookTitle} by ${book.author}`}
                          fill
                          sizes="(max-width: 600px) 30vw, 90px"
                          className={styles.readNextImg}
                        />
                      </div>
                      <div className={styles.readNextBody}>
                        <span className={styles.readNextName}>{book.bookTitle}</span>
                        <span className={styles.readNextAuthor}>{book.author}</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>

              {shelves.length > 0 && (
                <p className={styles.shelfLinks}>
                  On our shelves:{" "}
                  {shelves.map((shelf, i) => (
                    <span key={shelf.slug}>
                      {i > 0 && ", "}
                      <Link href={`/shelves/${shelf.slug}`}>{shelf.title}</Link>
                    </span>
                  ))}
                </p>
              )}
            </section>
          </FadeIn>
        )}
      </article>

      <PromoteYourBook seed={review.id} />

      {/* Floating Sticky Action Bar */}
      <FadeIn direction="up" delay={0.8}>
        <div className={styles.floatingBar}>
          <div className={styles.floatingBarInfo}>
            <span className={styles.floatingBarTitle}>{review.bookTitle}</span>
            <span className={styles.floatingBarAuthor}>by {review.author}</span>
          </div>
          <a
            href={review.amazonLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.floatingBuyButton}
          >
            {buyLabel}
          </a>
        </div>
      </FadeIn>
    </main>
  );
}
