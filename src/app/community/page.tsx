import Image from "next/image";
import Button from "@/components/Button";
import FadeIn from "@/components/FadeIn";
import StaggeredText from "@/components/StaggeredText";
import styles from "./page.module.css";

export const metadata = {
  alternates: { canonical: "/community" },
  // Targets "bookstagram community" — a term this page competes for and
  // previously did not use anywhere in its title, description or H1.
  title: { absolute: "The Bookstagram Community — Readers, Reviewers and ARCs" },
  description:
    "Join the Bookstagram community: over 10,000 readers, reviewers and book influencers sharing honest reviews, advance reader copies and real literary talk.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the Bookstagram community?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Bookstagram is the book community on Instagram: readers, reviewers and authors who post about what they are reading. It has no central organisation and no membership. It runs on hashtags, shared photography conventions and genre-specific reading habits, and it is one of the few places online where readers actively seek out books they have never heard of."
      }
    },
    {
      "@type": "Question",
      "name": "How do I join the Bookstagram community?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You start posting about books and talking to people who post about the same books. There is nothing to sign up for. The accounts that grow are the ones that behave like readers rather than advertisers, which means commenting, recommending other people's books, and being specific about what you liked and did not."
      }
    },
    {
      "@type": "Question",
      "name": "Do I need a big following to be part of it?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Reviewer accounts with a few hundred engaged followers routinely influence what their readers buy more than accounts with tens of thousands of passive ones. For authors, campaigns work through other people's audiences anyway, so your own follower count is rarely the limiting factor."
      }
    },
    {
      "@type": "Question",
      "name": "What does the community expect from authors?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Participation rather than broadcasting. Authors who read, review and engage with other people's books are treated very differently from accounts that appear only when they have something to sell. The community is unusually quick to notice the difference."
      }
    },
    {
      "@type": "Question",
      "name": "What is an ARC, and how does it work here?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "An ARC is an Advance Reader Copy — a finished but unreleased version of a book sent to readers before publication, in the hope they review it near release day. Reviewers read it in their own time and post honestly. No reviewer is asked to promise a rating, and we would not work with anyone who did."
      }
    },
    {
      "@type": "Question",
      "name": "Which genres are most active on Bookstagram?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Romance, fantasy, romantasy, thriller and young adult have the largest and most active reader bases. Literary fiction, memoir and non-fiction have smaller but real communities. A campaign that ignores which segment a book belongs to reaches people, but not the right ones."
      }
    }
  ]
};

export default function CommunityPage() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* Header */}
      <header className={styles.header}>
        <div className={`container ${styles.headerContainer}`}>
          <StaggeredText text="The Bookstagram Community" className={styles.headerTitle} />
          <FadeIn delay={0.3}>
            <p className={styles.headerSubtitle}>
              The Bookstagram community is where readers, reviewers and authors meet. We connect passionate readers and active bookstagrammers with the authors who need them — through honest reviews, advance reader copies, and genuine literary conversation.
            </p>
          </FadeIn>
        </div>
      </header>

      {/* Intro & Aesthetic Collage */}
      <section className={styles.introSection}>
        <div className={`container ${styles.introGrid}`}>
          <FadeIn direction="right" className={styles.textContent}>
            <h2>Where Stories Find Their Advocates</h2>
            <p>
              A great book needs great champions. At Bookstagram Club, we have cultivated a thriving ecosystem of over 10,000 avid readers, Bookstagram creators, and BookTok voices who are constantly seeking their next favorite read.
            </p>
            <p>
              We bridge the divide between authors and readers with curated Advance Reader Copy (ARC) tours, honest editorial showcases, and authentic engagement that drives lasting word-of-mouth momentum.
            </p>
            
            <div className={styles.statsRow}>
              <div className={styles.statBox}>
                <span className={styles.statNumber}>10k+</span>
                <span className={styles.statLabel}>Active Reviewers</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNumber}>50+</span>
                <span className={styles.statLabel}>Genres Covered</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNumber}>2.4M+</span>
                <span className={styles.statLabel}>Monthly Impressions</span>
              </div>
            </div>
          </FadeIn>

          {/* Real Aesthetic Collage (Replacing Old Placeholder) */}
          <FadeIn direction="left" delay={0.2} className={styles.collageGrid}>
            <div className={styles.collageItem}>
              <Image
                src="/images/stock/u-1512820790803-83ca734da794-800.jpg"
                alt="Cozy reading moment with open book"
                fill
                className={styles.collageImage}
                sizes="(max-width: 768px) 100vw, 30vw"
              />
            </div>
            <div className={styles.collageItem}>
              <Image
                src="/images/stock/u-1497633762265-9d179a990aa6-800.jpg"
                alt="Stack of aesthetic books and coffee"
                fill
                className={styles.collageImage}
                sizes="(max-width: 768px) 100vw, 20vw"
              />
            </div>
            <div className={styles.collageItem}>
              <Image
                src="/images/stock/u-1481627834876-b7833e8f5570-800.jpg"
                alt="Library shelves with warm ambient lighting"
                fill
                className={styles.collageImage}
                sizes="(max-width: 768px) 100vw, 20vw"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* The ARC Reviewer Journey */}
      {/* Depth for the "bookstagram community" query. */}
      <section className={styles.introSection}>
        <div className="container">
          <div className={styles.textContent}>
            <h2>What the Bookstagram Community Actually Is</h2>
            <p>
              Bookstagram is not a platform, a company or a club you can join. It is the
              very large number of people who use Instagram primarily to talk about books,
              and who over the years have built their own conventions for doing it:
              recognizable photography styles, shared hashtags, and reading habits that
              cluster tightly by genre.
            </p>
            <p>
              That informality is the point. There is no gatekeeper, which means a debut
              novelist and a twenty-year veteran reach readers the same way — by being
              worth talking about. It also means the community reacts badly to being
              treated as an advertising channel, because it was never built as one.
            </p>

            <h2>Why Readers Trust It More Than Advertising</h2>
            <p>
              A reader scrolling past an advertisement knows someone paid to put it there.
              A reader seeing a book in the hands of someone whose taste they have followed
              for two years is getting a recommendation. Those are different events, and
              they convert differently.
            </p>
            <p>
              This is why reviews matter more than reach here, and why we treat
              credibility as the first problem to solve rather than the last. A book with
              honest reader reactions behind it gives a stranger enough to take a chance
              on. A book without them is asking for blind trust.
            </p>

            <h2>Readers, Reviewers and Authors</h2>
            <p>
              The community holds three overlapping groups, and most people are more than
              one of them. <strong>Readers</strong> are here to find their next book.{" "}
              <strong>Reviewers</strong> read early and post honestly, often specializing
              tightly by genre. <strong>Authors</strong> are readers too, and the ones who
              do best are visibly part of the community rather than visiting it.
            </p>
            <p>
              Our reviewer circle sits in the middle of that. We match books to readers who
              already read in the genre, because a thriller reader reviewing a thriller
              tells other thriller readers something useful, and a reluctant reader
              reviewing outside their taste tells them nothing.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.arcSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <FadeIn direction="up">
              <h2>The ARC Reviewer Experience</h2>
              <p>How our community members receive, read, and champion upcoming titles before release day.</p>
            </FadeIn>
          </div>

          <div className={styles.stepsGrid}>
            <FadeIn direction="up" delay={0.1} className={styles.stepCard}>
              <span className={styles.stepNumber}>01</span>
              <h3>Apply & Match</h3>
              <p>Tell us your favorite genres, reading platforms, and review styles. We match you with books you will genuinely love.</p>
            </FadeIn>

            <FadeIn direction="up" delay={0.2} className={styles.stepCard}>
              <span className={styles.stepNumber}>02</span>
              <h3>Receive Pre-Release ARCs</h3>
              <p>Get exclusive early digital and physical copies weeks before official release directly to your e-reader or doorstep.</p>
            </FadeIn>

            <FadeIn direction="up" delay={0.3} className={styles.stepCard}>
              <span className={styles.stepNumber}>03</span>
              <h3>Read & Review Honestly</h3>
              <p>We value authentic, constructive perspectives. No paid positive requirements — only genuine passion for literature.</p>
            </FadeIn>

            <FadeIn direction="up" delay={0.4} className={styles.stepCard}>
              <span className={styles.stepNumber}>04</span>
              <h3>Share & Spotlight</h3>
              <p>Post your review on Instagram, Goodreads, and Amazon during release week to amplify the author&rsquo;s debut.</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Community Member Perks */}
      <section className={styles.perksSection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <FadeIn direction="up">
              <h2>Why Join Our Reviewer Circle?</h2>
              <p>More than just free books — be part of a curated literary society.</p>
            </FadeIn>
          </div>

          <div className={styles.perksGrid}>
            <FadeIn direction="up" delay={0.1} className={styles.perkCard}>
              <div className={styles.perkIcon}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
              </div>
              <h3>Exclusive Early Access</h3>
              <p>Read anticipated releases from indie trailblazers and bestselling authors before they hit bookstore shelves.</p>
            </FadeIn>

            <FadeIn direction="up" delay={0.2} className={styles.perkCard}>
              <div className={styles.perkIcon}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </div>
              <h3>Creator Spotlight</h3>
              <p>Get your Instagram or BookTok profile featured in our weekly reader newsletter and on our official channels.</p>
            </FadeIn>

            <FadeIn direction="up" delay={0.3} className={styles.perkCard}>
              <div className={styles.perkIcon}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 12 20 22 4 22 4 12" />
                  <rect x="2" y="7" width="20" height="5" />
                  <line x1="12" y1="22" x2="12" y2="7" />
                  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                </svg>
              </div>
              <h3>Giveaways &amp; Book Swag</h3>
              <p>Participate in exclusive book box unboxings, signed author merchandise, and community giveaway events.</p>
            </FadeIn>
          </div>

          {/* Bottom Dual CTA */}
          <FadeIn direction="up">
            <div className={styles.cta}>
              <h2>Ready to Dive into the Community?</h2>
              <p>
                Whether you want to discover fresh stories as a reviewer or distribute your book to our enthusiastic reader network, we&rsquo;d love to welcome you.
              </p>
              <div className={styles.ctaButtons}>
                <Button href="/contact" variant="primary">
                  Apply as a Reviewer
                </Button>
                <Button href="/solutions" variant="outline">
                  Author ARC Distribution
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Question-shaped headings with direct answers: the format featured
          snippets and AI answer engines quote from. */}
      <section className={styles.introSection}>
        <div className="container">
          <div className={styles.textContent}>
            <h2>Bookstagram Community: Common Questions</h2>
            <dl>
              <dt>What is the Bookstagram community?</dt>
              <dd>Bookstagram is the book community on Instagram: readers, reviewers and authors who post about what they are reading. It has no central organisation and no membership. It runs on hashtags, shared photography conventions and genre-specific reading habits, and it is one of the few places online where readers actively seek out books they have never heard of.</dd>
              <dt>How do I join the Bookstagram community?</dt>
              <dd>You start posting about books and talking to people who post about the same books. There is nothing to sign up for. The accounts that grow are the ones that behave like readers rather than advertisers, which means commenting, recommending other people&rsquo;s books, and being specific about what you liked and did not.</dd>
              <dt>Do I need a big following to be part of it?</dt>
              <dd>No. Reviewer accounts with a few hundred engaged followers routinely influence what their readers buy more than accounts with tens of thousands of passive ones. For authors, campaigns work through other people&rsquo;s audiences anyway, so your own follower count is rarely the limiting factor.</dd>
              <dt>What does the community expect from authors?</dt>
              <dd>Participation rather than broadcasting. Authors who read, review and engage with other people&rsquo;s books are treated very differently from accounts that appear only when they have something to sell. The community is unusually quick to notice the difference.</dd>
              <dt>What is an ARC, and how does it work here?</dt>
              <dd>An ARC is an Advance Reader Copy — a finished but unreleased version of a book sent to readers before publication, in the hope they review it near release day. Reviewers read it in their own time and post honestly. No reviewer is asked to promise a rating, and we would not work with anyone who did.</dd>
              <dt>Which genres are most active on Bookstagram?</dt>
              <dd>Romance, fantasy, romantasy, thriller and young adult have the largest and most active reader bases. Literary fiction, memoir and non-fiction have smaller but real communities. A campaign that ignores which segment a book belongs to reaches people, but not the right ones.</dd>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
