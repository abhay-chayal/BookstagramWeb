import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ClientBooks from "@/components/ClientBooks";
import StaggeredText from "@/components/StaggeredText";
import { getLiveEditions, getOpenEdition } from "@/data/releases";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: { absolute: `New Indie Book Releases — Monthly Self-Published List | ${SITE_NAME}` },
  description:
    "A monthly list of new self-published and indie-author book releases, by genre. Every title is verified as author-published, with the release date confirmed. Free for authors to submit.",
  alternates: { canonical: "/indie-book-releases" },
  openGraph: {
    title: "New Indie Book Releases — a monthly self-published list",
    description:
      "No one keeps a current list of self-published releases. We do — monthly, by genre, every title verified.",
    url: absoluteUrl("/indie-book-releases"),
    type: "website",
  },
};

const FAQ = [
  {
    q: "What counts as an indie release here?",
    a: "A book published by the author themselves. Not a small press, not an independent imprint of a larger house, not a hybrid deal. Most lists that say 'indie' mean independent presses — this one does not.",
  },
  {
    q: "Does it cost anything to be listed?",
    a: "No. Submission is free and listing is free. We do not charge for inclusion, and paying us for a campaign does not get a book onto the list or move it up.",
  },
  {
    q: "How do you verify a book?",
    a: "Every listing records how we established it — an author submission we replied to, a confirmed self-published imprint, or a campaign we ran ourselves. A book we cannot verify does not go on the list, which is why a month may be short.",
  },
  {
    q: "When does each month go live?",
    a: "Submissions for a month close at the end of the month before it, and the edition publishes on the first. A book already out when we hear about it can still go in the following month's list.",
  },
  {
    q: "Can readers suggest a book?",
    a: "Yes. Readers can send a title the same way authors do. We still verify it before it is listed, and we will say in the entry that the book came from a reader.",
  },
];

export default function IndieBookReleasesPage() {
  const editions = getLiveEditions();
  const open = getOpenEdition();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl("/indie-book-releases")}#page`,
        name: "New Indie Book Releases",
        description: metadata.description,
        url: absoluteUrl("/indie-book-releases"),
        isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}#website` },
        about: {
          "@type": "Thing",
          name: "Self-published and indie-author book releases",
        },
        // Only live editions are listed. A draft month is not a real item.
        mainEntity: {
          "@type": "ItemList",
          itemListOrder: "https://schema.org/ItemListOrderDescending",
          numberOfItems: editions.length,
          itemListElement: editions.map((e, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `Indie book releases — ${e.monthLabel}`,
            url: absoluteUrl(`/indie-book-releases/${e.slug}`),
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${absoluteUrl("/indie-book-releases")}#faq`,
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <main className={styles.main}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ name: "Indie Book Releases" }]} />
          <StaggeredText text="New Indie Book Releases" as="h1" className={styles.title} />
          <p className={styles.subtitle}>
            A monthly list of books published by the authors themselves — not by
            independent presses. Every title is verified, every release date is
            real, and listing is free.
          </p>

          <div className={styles.gapNote}>
            <h2 className={styles.gapHeading}>Why this list exists</h2>
            <p>
              Search for new indie releases and you will find roundups from
              independent <em>presses</em> — Red Hen, Tupelo, Noemi — or lists
              of traditionally published titles filed under &ldquo;indie&rdquo;
              because they are not from a Big Five house. Authors who published
              themselves are almost entirely missing. The one self-published
              listing we could find had not been updated in eight months.
            </p>
            <p>
              So we keep this one. It is short on purpose: a book appears only
              when we can say how we know the author published it and that the
              date is real.
            </p>
          </div>
        </div>
      </section>

      {open && (
        <section className={styles.openCall} aria-labelledby="submit">
          <div className="container">
            <div className={styles.openCallInner}>
              <p className={styles.openEyebrow}>Now taking submissions</p>
              <h2 id="submit" className={styles.openHeading}>
                {open.monthLabel} is open until{" "}
                {new Date(open.submissionsCloseAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                })}
              </h2>
              <p className={styles.openBody}>
                Publishing a book yourself in {open.monthLabel.split(" ")[0]}?
                Send us the title, author name, genre, release date and a
                sentence about the book. There is no fee, and we do not ask you
                to buy anything. We reply to every submission, including the
                ones we cannot list.
              </p>
              <Link href="/contact?topic=indie-release" className={styles.openCta}>
                Submit your release
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className={styles.editions} aria-labelledby="editions">
        <div className="container">
          <h2 id="editions" className={styles.sectionHeading}>
            Monthly editions
          </h2>
          <ul className={styles.editionList}>
            {editions.map((e) => (
              <li key={e.slug} className={styles.editionItem}>
                <Link href={`/indie-book-releases/${e.slug}`} className={styles.editionLink}>
                  <span className={styles.editionMonth}>{e.monthLabel}</span>
                  <span className={styles.editionMeta}>
                    {e.books.length === 0
                      ? "Open for submissions"
                      : `${e.books.length} ${e.books.length === 1 ? "book" : "books"}`}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Real, verified indie books — the authors we have actually worked with.
          Keeps the page honest while the first month fills up. */}
      <ClientBooks />

      <section className={styles.faq} aria-labelledby="faq-heading">
        <div className="container">
          <h2 id="faq-heading" className={styles.sectionHeading}>
            Questions
          </h2>
          <dl className={styles.faqList}>
            {FAQ.map((f) => (
              <div key={f.q} className={styles.faqItem}>
                <dt className={styles.faqQ}>{f.q}</dt>
                <dd className={styles.faqA}>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
