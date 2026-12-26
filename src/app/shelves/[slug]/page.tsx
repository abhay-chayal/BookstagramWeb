import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getLiveShelves, getShelf, getShelfBooks } from "@/data/shelves";
import { GENRE_LABELS, MOOD_LABELS } from "@/data/taxonomy";
import { SITE_URL } from "@/lib/site";
import styles from "./page.module.css";

export function generateStaticParams() {
  // Only shelves that pass the fullness and intro checks get a page at all,
  // so a thin shelf 404s rather than being published and indexed.
  return getLiveShelves().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const shelf = getShelf(slug);
  if (!shelf) return {};
  return {
    title: { absolute: shelf.seoTitle },
    description: shelf.seoDescription,
    alternates: { canonical: `/shelves/${shelf.slug}` },
    openGraph: {
      title: shelf.seoTitle,
      description: shelf.seoDescription,
      url: `${SITE_URL}/shelves/${shelf.slug}`,
      type: "website",
    },
  };
}

export default async function ShelfPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const shelf = getShelf(slug);
  if (!shelf) notFound();

  const books = getShelfBooks(shelf);
  // Matches generateStaticParams: an under-filled shelf is not a page.
  if (books.length < 4) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: shelf.title,
    description: shelf.seoDescription,
    url: `${SITE_URL}/shelves/${shelf.slug}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: books.length,
      itemListElement: books.map((book, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Book",
          name: book.bookTitle,
          author: { "@type": "Person", name: book.author },
          url: `${SITE_URL}/reviews/${book.id}`,
        },
      })),
    },
  };

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className={styles.header}>
        <div className="container">
          <Breadcrumbs
            items={[{ name: "Shelves", href: "/shelves" }, { name: shelf.title }]}
          />
          <p className={styles.eyebrow}>
            {books.length} book{books.length === 1 ? "" : "s"} &middot; each reviewed in full
          </p>
          <h1 className={styles.title}>{shelf.title}</h1>
          {shelf.intro.map((para) => (
            <p key={para.slice(0, 40)} className={styles.intro}>
              {para}
            </p>
          ))}
        </div>
      </header>

      <section className={styles.section}>
        <div className="container">
          <ul className={styles.grid}>
            {books.map((book) => (
              <li key={book.id} className={styles.card}>
                <Link href={`/reviews/${book.id}`} className={styles.cardLink}>
                  <div className={styles.cover}>
                    <Image
                      src={book.coverImage}
                      alt={`Cover of ${book.bookTitle} by ${book.author}`}
                      fill
                      sizes="(max-width: 600px) 40vw, 160px"
                      className={styles.coverImg}
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <h2 className={styles.bookTitle}>{book.bookTitle}</h2>
                    <p className={styles.bookAuthor}>{book.author}</p>
                    <p className={styles.tags}>
                      {[
                        ...book.genres.slice(0, 1).map((g) => GENRE_LABELS[g]),
                        ...book.moods.slice(0, 2).map((m) => MOOD_LABELS[m]),
                      ].join(" · ")}
                    </p>
                    <span className={styles.readMore}>
                      Read the review <span aria-hidden="true">&rarr;</span>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.more}>
        <div className="container">
          <h2 className={styles.moreTitle}>Other shelves</h2>
          <ul className={styles.moreList}>
            {getLiveShelves()
              .filter((s) => s.slug !== shelf.slug)
              .map((s) => (
                <li key={s.slug}>
                  <Link href={`/shelves/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
