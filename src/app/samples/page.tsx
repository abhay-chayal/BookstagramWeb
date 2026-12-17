import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import LiveWork from "@/components/LiveWork";
import { CONTACT_EMAIL, INSTAGRAM_URL } from "@/lib/site";
import styles from "./page.module.css";

/**
 * The sample kit: the one link sent to an author who replied "yes, send me
 * some examples" to an outreach message.
 *
 * Deliberately noindex and kept out of the nav and sitemap: it is written for
 * someone who already asked, not for search.
 *
 * Rules for this page: everything shown is real client work, or is labelled
 * plainly as a concept made for our own page. No follower, reach or
 * satisfaction numbers. Add a client's reel here only with their written OK.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/samples" },
  title: "Examples of Our Work",
  description:
    "Reels, author websites, posts and features from Bookstagram Club, with what each package includes.",
  robots: { index: false, follow: false },
};

const VIDEOS = [
  {
    id: "cinematic-reel",
    src: "/videos/cinematic-reel.mp4",
    poster: "/videos/cinematic-reel.webp",
    label: "Cinematic reel",
    title: "Where a book can take you",
    note: "An 18-second cinematic reel in the style we make for launches: one mood, a few strong images, a line of text per beat. Made for our own page.",
  },
  {
    id: "description-fix",
    src: "/videos/description-fix.mp4",
    poster: "/videos/description-fix.webp",
    label: "Video ad · concept",
    title: "Same book. Now readers stop.",
    note: "A 13-second ad showing a book description rewritten so it opens with the conflict. The book and its page are invented for the demo; with your book, we use your real cover and your own lines.",
  },
];

const POSTS = [
  { src: "/images/work/quote-graphic.webp", alt: "Quote graphic made for Beyond the Rumors by Sri Lekha Vempati", caption: "Quote graphic" },
  { src: "/images/work/launch-carousel.webp", alt: "Launch carousel made for Beyond the Rumors", caption: "Launch carousel" },
  { src: "/images/work/author-feature.webp", alt: "Author feature post made for Sri Lekha Vempati", caption: "Author feature post" },
];

const PACKAGES = [
  {
    name: "Reel Pack",
    price: "$99",
    fit: "The easiest way to start: content you keep and post anywhere.",
    items: ["3 short reels made for your book", "2 custom graphics", "Sized for Instagram, TikTok and Facebook"],
  },
  {
    name: "Starter Author Website",
    price: "$199",
    fit: "A professional, central home online for you and your books.",
    items: ["Books, bio and buy links", "Mobile-friendly design", "On your own domain"],
  },
  {
    name: "Spotlight",
    price: "$329",
    fit: "A focused push for a book that's already out.",
    items: ["Book positioning and reader profile", "Review and feature page on our site", "Instagram posts, stories and quote graphics"],
  },
  {
    name: "Signature Launch",
    price: "$649",
    fit: "A full campaign before, during and after launch.",
    items: ["Everything in Spotlight", "Launch plan and timeline", "Cinematic promotional reel", "Author feature and interview, newsletter feature"],
  },
  {
    name: "Author Brand",
    price: "$1,199",
    fit: "For authors building a long-term presence.",
    items: ["Everything in Signature Launch", "Custom author website", "Newsletter setup and brand messaging", "Strategy calls throughout"],
  },
];

export default function SamplesPage() {
  return (
    <div className={styles.main}>
      <header className={styles.header}>
        <div className="container">
          <p className={styles.eyebrow}>Bookstagram Club</p>
          <h1 className={styles.title}>A few examples of our work</h1>
          <p className={styles.standfirst}>
            Thanks for asking to see these. We&rsquo;re a small book marketing studio: we make
            reels, video ads, posts and author websites. Everything here is either real work for
            an author or clearly marked as a concept.
          </p>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="reels">
        <div className="container">
          <h2 id="reels" className={styles.sectionTitle}>Reels and video ads</h2>
          <div className={styles.videoGrid}>
            {VIDEOS.map((v) => (
              <figure key={v.id} className={styles.videoCard}>
                <video
                  className={styles.video}
                  src={v.src}
                  poster={v.poster}
                  controls
                  playsInline
                  preload="none"
                />
                <figcaption className={styles.videoBody}>
                  <span className={styles.kind}>{v.label}</span>
                  <h3>{v.title}</h3>
                  <p>{v.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="posts">
        <div className="container">
          <h2 id="posts" className={styles.sectionTitle}>Posts and carousels</h2>
          <p className={styles.sectionNote}>Made for Sri Lekha Vempati&rsquo;s debut, <em>Beyond the Rumors</em>.</p>
          <div className={styles.postGrid}>
            {POSTS.map((p) => (
              <figure key={p.src} className={styles.post}>
                <div className={styles.postImage}>
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className={styles.img} />
                </div>
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Author websites and published features, each with a live link. */}
      <LiveWork />

      <section className={styles.section} aria-labelledby="packages">
        <div className="container">
          <h2 id="packages" className={styles.sectionTitle}>What it costs</h2>
          <p className={styles.sectionNote}>One-time packages, starting at $99. No monthly retainer.</p>
          <div className={styles.packageGrid}>
            {PACKAGES.map((p) => (
              <div key={p.name} className={styles.package}>
                <h3>{p.name}</h3>
                <p className={styles.price}>{p.price}</p>
                <p className={styles.fit}>{p.fit}</p>
                <ul>
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className={styles.sectionNote}>
            Facebook and Instagram ad creatives are available as an add-on. Full details are on
            the <Link href="/pricing">pricing page</Link>.
          </p>
        </div>
      </section>

      <section className={styles.next} aria-labelledby="next">
        <div className="container">
          <h2 id="next">Want something like this for your book?</h2>
          <p>
            Just reply to the message Abhi sent you with what you&rsquo;re planning, whether
            that&rsquo;s a launch, a series or a book that&rsquo;s already out. You can also write to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <div className={styles.actions}>
            <Button href="/contact" variant="primary">Tell us about your book</Button>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={styles.igLink}>
              Message us on Instagram &#8599;
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
