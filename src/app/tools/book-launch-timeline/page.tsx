import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import StaggeredText from "@/components/StaggeredText";
import Planner from "./Planner";
import { LAUNCH_MILESTONES } from "@/data/launchTimeline";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: {
    absolute: `Book Launch Timeline Planner — Free Schedule From Your Launch Date | ${SITE_NAME}`,
  },
  description:
    "Enter your publication date and get a working-back launch schedule: when to lock the manuscript, when ARC outreach has to start, what happens in launch week, and what to do after. Free, no sign-up.",
  alternates: { canonical: "/tools/book-launch-timeline" },
  openGraph: {
    title: "Book Launch Timeline Planner — free, no sign-up",
    description:
      "Put in your launch date, get every milestone dated — built around the one deadline that decides whether launch week is loud or quiet.",
    url: absoluteUrl("/tools/book-launch-timeline"),
    type: "website",
  },
};

const FAQ = [
  {
    q: "Is it really free?",
    a: "Yes. No sign-up, no email, nothing stored. The planner runs entirely in your browser — we never see the date you type in.",
  },
  {
    q: "Where do these timings come from?",
    a: "They are built around ARC lead time: a reviewer needs roughly six to eight weeks to fit a book into their queue, read it and post. Everything else is sequenced around that. They are a planning default from how campaigns are actually run, not a measured result, and the planner says so wherever a date is a judgement call.",
  },
  {
    q: "My launch is in three weeks. Is it too late?",
    a: "Not too late to launch, but too late for a full ARC cycle. The planner will tell you that plainly rather than printing a schedule you cannot follow — and gives you the two honest options: move the date, or launch on time and treat reviews as a wave that lands after launch day.",
  },
  {
    q: "Does this work for a book that is already out?",
    a: "Yes. Enter the date it was published and the after-launch section still applies. Most indie sales happen after launch month, so that half of the schedule is often the more useful one.",
  },
  {
    q: "Do I need to hire anyone to use it?",
    a: "No. The schedule is the same whether you run it yourself or someone runs it for you. It is a planning tool, not a sales funnel.",
  },
];

export default function BookLaunchTimelinePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${absoluteUrl("/tools/book-launch-timeline")}#app`,
        name: "Book Launch Timeline Planner",
        url: absoluteUrl("/tools/book-launch-timeline"),
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        description: metadata.description,
        isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}#website` },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${absoluteUrl("/tools/book-launch-timeline")}#faq`,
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
          <Breadcrumbs
            items={[{ name: "Tools", href: "/tools" }, { name: "Launch Timeline Planner" }]}
          />
          <StaggeredText
            text="Book Launch Timeline Planner"
            as="h1"
            className={styles.title}
          />
          <p className={styles.subtitle}>
            Put in the date your book comes out. Get every milestone dated
            backwards from it &mdash; including the one deadline most indie
            launches miss.
          </p>
          <p className={styles.freeNote}>
            Free, no sign-up, nothing stored. It runs in your browser; the date
            you type never reaches us.
          </p>
        </div>
      </section>

      <section className={styles.plannerSection}>
        <div className="container">
          <Planner />
        </div>
      </section>

      <section className={styles.method} aria-labelledby="method">
        <div className="container">
          <div className={styles.methodInner}>
            <h2 id="method" className={styles.methodHeading}>
              What this is built on
            </h2>
            <p>
              The whole schedule hangs on one constraint: a bookstagrammer who
              agrees to read your book needs weeks, not days. They have a
              reading queue, they read around a job, and a reviewer asked for a
              post in five days will either decline or skim. Outreach at eight
              weeks is what puts reviews in launch week. Outreach at two weeks
              is the most common reason a launch lands flat.
            </p>
            <p>
              The other {LAUNCH_MILESTONES.length - 1} milestones are placed
              around that. Where a date is a judgement call rather than a hard
              deadline &mdash; pre-orders, for instance, which help on some
              stores and do almost nothing on others &mdash; the planner says so
              in the entry instead of presenting it as a rule.
            </p>
            <p className={styles.methodCaveat}>
              To be clear about what these numbers are: a planning default drawn
              from how launches are sequenced, not a measured finding from a
              dataset. Treat them as a sensible starting schedule to adapt, not
              as research.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="faq-heading">
        <div className="container">
          <h2 id="faq-heading" className={styles.faqHeading}>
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
          <p className={styles.related}>
            Planning a launch and want the reviewer outreach handled?{" "}
            <Link href="/solutions/launch-strategy">See how launch campaigns work</Link>, or{" "}
            <Link href="/indie-book-releases">get your release listed free</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
