import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import StaggeredText from "@/components/StaggeredText";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: `Free Tools for Indie Authors | ${SITE_NAME}` },
  description:
    "Free planning tools for self-published authors — no sign-up, no email, nothing stored. Built from how book launches actually run.",
  alternates: { canonical: "/tools" },
};

const TOOLS = [
  {
    href: "/tools/book-launch-timeline",
    name: "Book Launch Timeline Planner",
    blurb:
      "Enter your publication date and get every milestone dated backwards from it — including the ARC outreach deadline most launches miss.",
    status: "Live",
  },
];

export default function ToolsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Free Tools for Indie Authors",
    description: metadata.description,
    url: absoluteUrl("/tools"),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: TOOLS.length,
      itemListElement: TOOLS.map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t.name,
        url: absoluteUrl(t.href),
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
        <div className="container">
          <Breadcrumbs items={[{ name: "Tools" }]} />
          <StaggeredText text="Free Tools" as="h1" className={styles.title} />
          <p className={styles.subtitle}>
            Planning tools for authors publishing themselves. No sign-up, no
            email capture, nothing stored &mdash; they run in your browser.
          </p>
        </div>
      </section>

      <section className={styles.grid}>
        <div className="container">
          <ul className={styles.list}>
            {TOOLS.map((t) => (
              <li key={t.href} className={styles.item}>
                <Link href={t.href} className={styles.card}>
                  <span className={styles.status}>{t.status}</span>
                  <h2 className={styles.cardTitle}>{t.name}</h2>
                  <p className={styles.cardBlurb}>{t.blurb}</p>
                  <span className={styles.cardCta}>Open the planner &rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
