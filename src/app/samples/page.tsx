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
 * Rules for this page: everything shown is work we actually made. No follower,
 * reach or satisfaction numbers, and no claim that an author hired us unless
 * they did. Add a client's reel here only with their written OK.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/samples" },
  title: "Examples of Our Work",
  description:
    "Reels, author websites, posts and features from Bookstagram Club, with what each package includes.",
  robots: { index: false, follow: false },
};

/*
 * Our own reels, self-hosted. Instagram's embed renders blank behind tracking
 * blockers, which is the one failure this page cannot afford, so the files are
 * served from /public instead.
 *
 * The outro card that sends Instagram viewers to our profile is trimmed off
 * each file: on a web page it is only dead air at the end.
 *
 * `ratio` is per video on purpose - these are not all the same shape.
 */
const VIDEOS = [
  {
    id: "beyond-the-rumors-trailer",
    label: "Book trailer",
    title: "Beyond the Rumors",
    ratio: "16 / 9",
    note: "A cinematic trailer for Sri Lekha Vempati's novel, following Grace from a childhood summer to the day her past catches up with her.",
  },
  {
    id: "beyond-the-rumors-hook",
    label: "Hook reel",
    title: "What would you do on Monday?",
    ratio: "9 / 16",
    note: "A short vertical reel for the same novel, built around one question aimed straight at the reader.",
  },
  {
    id: "the-time-keeper",
    label: "Cinematic reel",
    title: "The Time Keeper",
    ratio: "16 / 9",
    note: "A reel built around Mitch Albom's novel: a granddaughter, a glass case and the book her grandfather left behind.",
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
            reels, video ads, posts and author websites. Everything on this page is work we made
            ourselves.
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
                  style={{ aspectRatio: v.ratio }}
                  src={`/videos/${v.id}.mp4`}
                  poster={`/videos/${v.id}.webp`}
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
            Just reply to the message we sent you with what you&rsquo;re planning, whether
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
