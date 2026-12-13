import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_URL, SITE_NAME } from "@/lib/site";
import styles from "./page.module.css";

/**
 * A page clients can be pointed at so linking back takes one copy-paste.
 *
 * Deliberately noindex: it is a utility for clients, not content for search,
 * and it should not compete with the pages that are.
 */
export const metadata: Metadata = {
  title: "Link Kit",
  description: "Ready-made badges and links for authors featured by Bookstagram Club.",
  robots: { index: false, follow: false },
};

const SNIPPETS: Array<{ id: string; label: string; note: string; code: string }> = [
  {
    id: "featured",
    label: "Featured badge — for a book page or press section",
    note: "The strongest kind of link: in your page content, in a sentence that makes sense to a reader.",
    code: `<p>
  Featured on <a href="${SITE_URL}/journal">${SITE_NAME}</a> —
  <a href="${SITE_URL}/journal/introducing-beyond-the-rumors">read the feature</a>.
</p>`,
  },
  {
    id: "review",
    label: "Review link — if we wrote an editorial review of your book",
    note: "Replace the URL with your own review page. Quote a line from it if you like.",
    code: `<p>
  Read the full editorial review at
  <a href="${SITE_URL}/reviews/your-book-slug">${SITE_NAME}</a>.
</p>`,
  },
  {
    id: "credit",
    label: "Site credit — for the footer of a site we built",
    note: "Plain brand name as the link text. Please don't change it to keyword phrases — that helps nobody and search engines treat it as a link scheme.",
    code: `<p>Website by <a href="${SITE_URL}">${SITE_NAME}</a></p>`,
  },
  {
    id: "markdown",
    label: "Markdown — for a README, Substack or Notion page",
    note: "Same links in Markdown.",
    code: `Featured on [${SITE_NAME}](${SITE_URL}/journal) — [read the feature](${SITE_URL}/journal/introducing-beyond-the-rumors).`,
  },
];

export default function LinkKitPage() {
  return (
    <main className={styles.main}>
      <div className="container">
        <Breadcrumbs items={[{ name: "Link Kit" }]} />

        <header className={styles.header}>
          <p className={styles.eyebrow}>For Authors We Work With</p>
          <h1 className={styles.title}>Link Kit</h1>
          <p className={styles.standfirst}>
            If we have written about your book or built your site, linking back helps
            readers find the feature — and helps both our sites. Copy whichever of these
            fits and paste it into your page.
          </p>
        </header>

        <section className={styles.section}>
          {SNIPPETS.map((s) => (
            <div key={s.id} className={styles.snippet}>
              <h2>{s.label}</h2>
              <p className={styles.note}>{s.note}</p>
              <pre className={styles.code}>
                <code>{s.code}</code>
              </pre>
            </div>
          ))}
        </section>

        <section className={styles.section}>
          <h2>Two small requests</h2>
          <ul className={styles.asks}>
            <li>
              <strong>Use our name as the link text.</strong> Not
              &ldquo;best book promotion service&rdquo; or similar. Keyword-stuffed links
              across many sites are treated as a link scheme and would hurt us both.
            </li>
            <li>
              <strong>Please don&rsquo;t add <code>rel=&quot;nofollow&quot;</code></strong>{" "}
              to an editorial mention. A genuine mention in your own words is exactly the
              kind of link that should count.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
