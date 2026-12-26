import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getLiveShelves, getShelfBooks, shelfProblems } from "@/data/shelves";
import { SITE_URL } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: "Browse Books by Theme, Genre and Mood" },
  description:
    "Every book we have reviewed, grouped by what it is, what it is about and how it feels to read. Dystopias, survival stories, memoirs, hopeful books and more.",
  alternates: { canonical: "/shelves" },
  openGraph: {
    title: "Browse Books by Theme, Genre and Mood",
    description:
      "Every book we have reviewed, grouped by what it is about and how it feels to read.",
    url: `${SITE_URL}/shelves`,
    type: "website",
  },
};

export default function ShelvesPage() {
  const shelves = getLiveShelves();

  // Surfaced in the build log so a shelf that has quietly fallen below the
  // minimum, or lost its intro, is visible before the deploy rather than
  // after someone notices a thin page in Search Console.
  const problems = shelfProblems();
  if (problems.length) {
    console.warn(`[shelves] ${problems.length} shelf problem(s):\n  ${problems.join("\n  ")}`);
  }

  const itemList = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Browse books by theme, genre and mood",
    url: `${SITE_URL}/shelves`,
    hasPart: shelves.map((s) => ({
      "@type": "CollectionPage",
      name: s.title,
      url: `${SITE_URL}/shelves/${s.slug}`,
    })),
  };

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />

      <header className={styles.header}>
        <div className="container">
          <Breadcrumbs items={[{ name: "Shelves" }]} />
          <p className={styles.eyebrow}>The Shelves</p>
          <h1 className={styles.title}>Find your next book by how it feels</h1>
          <p className={styles.standfirst}>
            Nobody chooses a book by genre alone. You choose it because you want something
            propulsive, or because you have had a hard year and need a book that is hopeful
            without being soft about it. These shelves are built that way: every book on them
            is one we have read and reviewed in full.
          </p>
        </div>
      </header>

      <section className={styles.section}>
        <div className="container">
          <ul className={styles.grid}>
            {shelves.map((shelf) => {
              const books = getShelfBooks(shelf);
              return (
                <li key={shelf.slug} className={styles.card}>
                  <Link href={`/shelves/${shelf.slug}`} className={styles.cardLink}>
                    <h2 className={styles.cardTitle}>{shelf.title}</h2>
                    <p className={styles.cardCount}>
                      {books.length} book{books.length === 1 ? "" : "s"}
                    </p>
                    <p className={styles.cardIntro}>{shelf.intro[0]}</p>
                    <span className={styles.cardCta}>
                      Browse the shelf <span aria-hidden="true">&rarr;</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
