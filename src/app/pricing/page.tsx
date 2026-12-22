import Button from "@/components/Button";
import FadeIn from "@/components/FadeIn";
import StaggeredText from "@/components/StaggeredText";
import styles from "./page.module.css";

// Search Console, 22 Dec 2026: 113 impressions landed at average position 8
// or better and produced zero clicks, where benchmark CTR for positions 5-7
// predicts four to six. Rank is not the problem; the snippet is. Titles here
// lead with what someone searched rather than the brand — there are no brand
// queries in the data at all, so "| Bookstagram Club" was spending the most
// valuable characters on a word nobody types.
export const metadata = {
  alternates: { canonical: "/pricing" },
  title: { absolute: "Book Promotion Pricing — Packages From $99, No Retainer" },
  description: "Book promotion packages from $99: a reel pack, author websites from $199, and full launch campaigns. One-time pricing, no monthly retainer, no lock-in.",
};


const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is this a subscription or a one-time payment?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "One-time. Each package is a single campaign with a defined scope, agreed before we begin. There is no monthly retainer, no recurring charge, and no lock-in. If you later want another campaign for another book, that is a fresh package."
      }
    },
    {
      "@type": "Question",
      "name": "Do you guarantee book sales or bestseller status?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. We will not promise sales figures, bestseller rankings, review counts, or follower numbers — no one honestly can, because reader behavior cannot be controlled. What we commit to is the work itself: professional promotional content made specifically for your book, and consistent, targeted exposure to readers who are genuinely likely to be interested in it."
      }
    },
    {
      "@type": "Question",
      "name": "My book isn’t finished yet. Is it too early?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It is usually the opposite — most authors come to us too late. If your book is still at manuscript or pre-publication stage, we can work on positioning, target readership, and the promotional plan before release, which is the most valuable window for building anticipation."
      }
    },
    {
      "@type": "Question",
      "name": "My book was published a while ago. Can you still help?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. A book does not stop deserving readers after its launch week. We regularly run promotional campaigns for books published months or years ago, reintroducing them to readers who never encountered them the first time."
      }
    },
    {
      "@type": "Question",
      "name": "I’m traditionally published. Can I still work with you?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Many traditionally published authors work with us alongside their publisher’s own marketing, particularly for social media presence and author brand — areas publishers often leave to the author."
      }
    },
    {
      "@type": "Question",
      "name": "I only need a website, or only AI/tech work.",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "That is fine — those can be booked on their own. Our Starter Author Website is $199. Larger custom author websites, and our AI & technology work for bookstores, publishers, and book businesses, are scoped and quoted individually. Get in touch and tell us what you need."
      }
    }
  ]
};

export default function PricingPage() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <header className={styles.header}>
        <div className={`container ${styles.headerContainer}`}>
          <StaggeredText text="Promotion Packages" className={styles.headerTitle} />
          <FadeIn delay={0.4}>
            <p className={styles.headerSubtitle}>
              One-time packages, priced per campaign. No monthly retainer and no lock-in — you pay once for the campaign we agree on. Choose the package that fits where your book is right now.
            </p>
          </FadeIn>
        </div>
      </header>

      <section className={styles.pricingSection}>
        <div className="container">
          <FadeIn direction="up">
            <div className={styles.starterHeader}>
              <h2>Start Here: Starter Offers</h2>
              <p>A simple, affordable way to work with us. One-time, and everything we make is yours to keep.</p>
            </div>
          </FadeIn>
          <div className={styles.addonsGrid}>
            <FadeIn direction="up" delay={0.1} className={`${styles.pricingCard} ${styles.starterCard}`}>
              <div className={styles.badge}>Starter</div>
              <div className={styles.cardHeader}>
                <h3>Starter Author Website</h3>
                <p className={styles.price}><span className={styles.currency}>$</span>199<span className={styles.term}>one-time</span></p>
                <p className={styles.description}>An author website that gives you a professional, central home online: one place for readers, media and bookstores to find you and your books.</p>
              </div>
              <ul className={styles.featureList}>
                <li>Your books, author bio &amp; photo</li>
                <li>Buy links to Amazon &amp; other stores</li>
                <li>Mobile-friendly, professional design</li>
                <li>Contact or newsletter sign-up</li>
                <li>Set up on your own domain (you own it)</li>
              </ul>
              <div className={styles.cardFooter}>
                <Button href="/contact?plan=starter-website" variant="primary" className={styles.fullWidthBtn}>Get Started</Button>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.2} className={`${styles.pricingCard} ${styles.starterCard}`}>
              <div className={styles.badge}>Starter</div>
              <div className={styles.cardHeader}>
                <h3>Reel Pack</h3>
                <p className={styles.price}><span className={styles.currency}>$</span>99<span className={styles.term}>one-time</span></p>
                <p className={styles.description}>Ready-made content for your book that you keep and can post anywhere.</p>
              </div>
              <ul className={styles.featureList}>
                <li>3 short reels made for your book</li>
                <li>2 custom graphics for your book</li>
                <li>Sized for Instagram, TikTok &amp; Facebook</li>
                <li>Yours to keep and post anywhere</li>
              </ul>
              <div className={styles.cardFooter}>
                <Button href="/contact?plan=reel-pack" variant="primary" className={styles.fullWidthBtn}>Get Started</Button>
              </div>
            </FadeIn>
          </div>

          <FadeIn direction="up">
            <div className={styles.addonsHeader}>
              <h2>Full Campaign Packages</h2>
            </div>
          </FadeIn>
        </div>

        <div className={`container ${styles.pricingGrid}`}>
          {/* Plan 1 */}
          <FadeIn direction="up" delay={0.1} className={styles.pricingCard}>
            <div className={styles.cardHeader}>
              <h3>Spotlight</h3>
              <p className={styles.price}><span className={styles.currency}>$</span>329<span className={styles.term}>one-time</span></p>
              <p className={styles.description}>A focused promotional push for a single book — ideal for a book already published that deserves more visibility.</p>
            </div>
            <ul className={styles.featureList}>
              <li>Book positioning &amp; reader profile</li>
              <li>Professional book review &amp; feature page</li>
              <li>Dedicated Instagram feed posts</li>
              <li>Instagram stories &amp; quote graphics</li>
              <li>Custom promotional graphics</li>
            </ul>
            <div className={styles.cardFooter}>
              <Button href="/contact?plan=promotion" variant="outline" className={styles.fullWidthBtn}>Get Started</Button>
            </div>
          </FadeIn>

          {/* Plan 2 */}
          <FadeIn direction="up" delay={0.2} className={`${styles.pricingCard} ${styles.featured}`}>
            <div className={styles.badge}>Most Popular</div>
            <div className={styles.cardHeader}>
              <h3>Signature Launch</h3>
              <p className={styles.price}><span className={styles.currency}>$</span>649<span className={styles.term}>one-time</span></p>
              <p className={styles.description}>Our complete launch campaign, running across pre-launch, release week, and the period after.</p>
            </div>
            <ul className={styles.featureList}>
              <li>Everything in Spotlight</li>
              <li>Full launch strategy &amp; campaign timeline</li>
              <li>Pre-launch, launch-week &amp; post-launch content</li>
              <li>Cinematic promotional reel</li>
              <li>Author feature &amp; interview</li>
              <li>Newsletter feature to our reader list</li>
            </ul>
            <div className={styles.cardFooter}>
              <Button href="/contact?plan=launch" variant="primary" className={styles.fullWidthBtn}>Get Started</Button>
            </div>
          </FadeIn>

          {/* Plan 3 */}
          <FadeIn direction="up" delay={0.3} className={styles.pricingCard}>
            <div className={styles.cardHeader}>
              <h3>Author Brand</h3>
              <p className={styles.price}><span className={styles.currency}>$</span>1,199<span className={styles.term}>one-time</span></p>
              <p className={styles.description}>For authors building a long-term presence, not just promoting one title.</p>
            </div>
            <ul className={styles.featureList}>
              <li>Everything in Signature Launch</li>
              <li>Custom author website</li>
              <li>Newsletter &amp; subscriber setup</li>
              <li>Author brand positioning &amp; messaging</li>
              <li>Extended promotional campaign</li>
              <li>Direct strategy calls throughout</li>
            </ul>
            <div className={styles.cardFooter}>
              <Button href="/contact?plan=brand" variant="outline" className={styles.fullWidthBtn}>Get Started</Button>
            </div>
          </FadeIn>
        </div>

        <div className="container">
          <FadeIn direction="up">
            <div className={styles.addonsHeader}>
              <h2>Add-ons: Facebook &amp; Instagram Ads</h2>
              <p>Add to any package, or book on their own. You keep every ad, and your ad budget always goes straight from you to Meta.</p>
            </div>
          </FadeIn>
          <div className={styles.addonsGrid}>
            <FadeIn direction="up" delay={0.1} className={styles.pricingCard}>
              <div className={styles.cardHeader}>
                <h3>Ad Creative Pack</h3>
                <p className={styles.price}><span className={styles.currency}>$</span>179<span className={styles.term}>one-time</span></p>
                <p className={styles.description}>$129 when added to any package. Ready-to-run ads you can use on your own account, or hand to anyone you choose.</p>
              </div>
              <ul className={styles.featureList}>
                <li>3 to 5 ad videos and images</li>
                <li>Sized for Reels, Stories &amp; Feed</li>
                <li>3 versions of ad copy</li>
                <li>2 to 3 suggested reader audiences</li>
              </ul>
              <div className={styles.cardFooter}>
                <Button href="/contact?plan=ads" variant="outline" className={styles.fullWidthBtn}>Get Started</Button>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.2} className={styles.pricingCard}>
              <div className={styles.cardHeader}>
                <h3>Launch Campaign Setup</h3>
                <p className={styles.price}><span className={styles.currency}>$</span>179<span className={styles.term}>+ ad budget</span></p>
                <p className={styles.description}>For series authors and launches or price promotions. Requires the Ad Creative Pack and a minimum $150 ad budget, paid by you to Meta.</p>
              </div>
              <ul className={styles.featureList}>
                <li>One campaign on your own Meta ad account</li>
                <li>14 days of monitoring &amp; adjustments</li>
                <li>A short report: spend, reach, clicks &amp; best ad</li>
                <li>One-time, with no monthly commitment</li>
              </ul>
              <div className={styles.cardFooter}>
                <Button href="/contact?plan=ads" variant="outline" className={styles.fullWidthBtn}>Get Started</Button>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="container">
          <FadeIn direction="up" delay={0.4}>
            <div className={styles.customQuote}>
              <h3>Need something outside these packages?</h3>
              <p>Multi-book campaigns, series launches, publisher and bookstore work, standalone author websites, and AI &amp; technology projects are all scoped and quoted individually. Tell us what you need and we&rsquo;ll come back with a clear price.</p>
              <Button href="/contact" variant="secondary">Request a Quote</Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ Section (NEW) */}
      <section className={styles.faqSection}>
        <div className={`container ${styles.faqContainer}`}>
          <FadeIn direction="up">
            <h2 className={styles.faqTitle}>Frequently Asked Questions</h2>
          </FadeIn>
          
          <div className={styles.faqList}>
            <FadeIn direction="up" delay={0.1}>
              <details className={styles.faqItem}>
                <summary>Is this a subscription or a one-time payment?</summary>
                <div className={styles.faqAnswer}>
                  <p>One-time. Each package is a single campaign with a defined scope, agreed before we begin. There is no monthly retainer, no recurring charge, and no lock-in. If you later want another campaign for another book, that is a fresh package.</p>
                </div>
              </details>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <details className={styles.faqItem}>
                <summary>Do you guarantee book sales or bestseller status?</summary>
                <div className={styles.faqAnswer}>
                  <p>No. We will not promise sales figures, bestseller rankings, review counts, or follower numbers — no one honestly can, because reader behavior cannot be controlled. What we commit to is the work itself: professional promotional content made specifically for your book, and consistent, targeted exposure to readers who are genuinely likely to be interested in it.</p>
                </div>
              </details>
            </FadeIn>

            <FadeIn direction="up" delay={0.3}>
              <details className={styles.faqItem}>
                <summary>My book isn&rsquo;t finished yet. Is it too early?</summary>
                <div className={styles.faqAnswer}>
                  <p>It is usually the opposite — most authors come to us too late. If your book is still at manuscript or pre-publication stage, we can work on positioning, target readership, and the promotional plan before release, which is the most valuable window for building anticipation.</p>
                </div>
              </details>
            </FadeIn>

            <FadeIn direction="up" delay={0.4}>
              <details className={styles.faqItem}>
                <summary>My book was published a while ago. Can you still help?</summary>
                <div className={styles.faqAnswer}>
                  <p>Yes. A book does not stop deserving readers after its launch week. We regularly run promotional campaigns for books published months or years ago, reintroducing them to readers who never encountered them the first time.</p>
                </div>
              </details>
            </FadeIn>

            <FadeIn direction="up" delay={0.5}>
              <details className={styles.faqItem}>
                <summary>I&rsquo;m traditionally published. Can I still work with you?</summary>
                <div className={styles.faqAnswer}>
                  <p>Yes. Many traditionally published authors work with us alongside their publisher&rsquo;s own marketing, particularly for social media presence and author brand — areas publishers often leave to the author.</p>
                </div>
              </details>
            </FadeIn>

            <FadeIn direction="up" delay={0.6}>
              <details className={styles.faqItem}>
                <summary>I only need a website, or only AI/tech work.</summary>
                <div className={styles.faqAnswer}>
                  <p>That is fine — those can be booked on their own. Our Starter Author Website is $199. Larger custom author websites, and our AI &amp; technology work for bookstores, publishers, and book businesses, are scoped and quoted individually. Get in touch and tell us what you need.</p>
                </div>
              </details>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
