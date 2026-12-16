import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getEditionBySlug, getLiveEditions } from "@/data/releases";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import styles from "./page.module.css";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getLiveEditions().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const edition = getEditionBySlug(slug);

  if (!edition || edition.status === "draft") {
    return { title: "Edition Not Found" };
  }

  const count = edition.books.length;
  const description =
    count > 0
      ? `${count} new self-published book${count === 1 ? "" : "s"} released in ${edition.monthLabel}, by genre. Every title verified as author-published with a confirmed release date.`
      : `New self-published book releases for ${edition.monthLabel}. Open for author submissions — free to be listed, no fee and nothing to buy.`;

  return {
    alternates: { canonical: `/indie-book-releases/${edition.slug}` },
    title: {
      absolute: `New Indie Book Releases — ${edition.monthLabel} | ${SITE_NAME}`,
    },
    description,
    openGraph: {
      title: `Indie book releases — ${edition.monthLabel}`,
      description,
      url: absoluteUrl(`/indie-book-releases/${edition.slug}`),
      type: "article",
      publishedTime: edition.publishedAt,
    },
  };
}

function formatDay(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
  });
}

export default async function ReleaseEditionPage({ params }: Props) {
  const { slug } = await params;
  const edition = getEditionBySlug(slug);

  if (!edition || edition.status === "draft") {
    notFound();
  }

  // Group by genre so a reader can scan to the shelf they care about.
  const byGenre = new Map<string, typeof edition.books>();
  for (const book of edition.books) {
    const list = byGenre.get(book.genre) ?? [];
    list.push(book);
    byGenre.set(book.genre, list);
  }
  const genres = [...byGenre.keys()].sort();

  // Book schema, but only for titles we actually list. An empty edition gets
  // no ItemList — an empty list in structured data is worse than none.
  const jsonLd =
    edition.books.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Indie book releases — ${edition.monthLabel}`,
          numberOfItems: edition.books.length,
          itemListElement: edition.books.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Book",
              name: b.title,
              author: { "@type": "Person", name: b.author },
              genre: b.genre,
              datePublished: b.releaseDate,
              ...(b.buyUrl ? { url: b.buyUrl } : {}),
              ...(b.coverImage ? { image: absoluteUrl(b.coverImage) } : {}),
            },
          })),
        }
      : null;

  return (
    <main className={styles.main}>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <header className={styles.hero}>
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Indie Book Releases", href: "/indie-book-releases" },
              { name: edition.monthLabel },
            ]}
          />
          <p className={styles.eyebrow}>Monthly edition</p>
          <h1 className={styles.title}>
            Indie Book Releases &mdash; {edition.monthLabel}
          </h1>
          <p className={styles.intro}>{edition.intro}</p>
        </div>
      </header>

      {edition.books.length === 0 ? (
        <section className={styles.empty}>
          <div className="container">
            <div className={styles.emptyInner}>
              <h2 className={styles.emptyHeading}>
                No titles confirmed yet
              </h2>
              <p>
                We would rather show you an empty month than a padded one.
                Nothing goes on this list until we can say how we know the
                author published it themselves and that the release date is
                real &mdash; so this page fills up as submissions come in and
                get checked, not before.
              </p>
              {edition.status === "open" && (
                <p>
                  Submissions for {edition.monthLabel} close on{" "}
                  <strong>{formatDay(edition.submissionsCloseAt)}</strong>.
                </p>
              )}
              <Link href="/contact?topic=indie-release" className={styles.emptyCta}>
                Submit a release
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className={styles.listing}>
          <div className="container">
            {genres.map((genre) => (
              <div key={genre} className={styles.genreBlock}>
                <h2 className={styles.genreHeading}>{genre}</h2>
                <ul className={styles.bookList}>
                  {byGenre.get(genre)!.map((book) => (
                    <li key={`${book.title}-${book.author}`} className={styles.book}>
                      {book.coverImage && (
                        <div className={styles.coverWrap}>
                          <Image
                            src={book.coverImage}
                            alt={`${book.title} by ${book.author}`}
                            fill
                            sizes="(max-width: 700px) 30vw, 120px"
                            className={styles.cover}
                          />
                        </div>
                      )}
                      <div className={styles.bookBody}>
                        <h3 className={styles.bookTitle}>{book.title}</h3>
                        <p className={styles.bookAuthor}>
                          {book.author}
                          {book.authorInstagram && (
                            <span className={styles.handle}> {book.authorInstagram}</span>
                          )}
                        </p>
                        <p className={styles.bookDate}>
                          Out {formatDay(book.releaseDate)}
                        </p>
                        <p className={styles.blurb}>{book.blurb}</p>
                        <p className={styles.verified}>
                          Verified: {book.verifiedVia}
                        </p>
                        {book.buyUrl && (
                          <a
                            href={book.buyUrl}
                            className={styles.buyLink}
                            rel="nofollow noopener"
                            target="_blank"
                          >
                            Where to buy &rarr;
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className={styles.footerNav}>
        <div className="container">
          <Link href="/indie-book-releases" className={styles.backLink}>
            &larr; All monthly editions
          </Link>
        </div>
      </section>
    </main>
  );
}
