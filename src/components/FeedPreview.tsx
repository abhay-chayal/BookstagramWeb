import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM_URL } from "@/lib/site";
import styles from "./FeedPreview.module.css";

/**
 * Real client posts shown where they belong: inside a phone, in a feed.
 *
 * The site sells Instagram promotion and showed its work as flat rectangles
 * on a page, which asks an author to imagine the result. This shows it.
 *
 * Deliberately no like or comment counts. The chrome is there because it
 * frames the work; inventing engagement numbers under real client posts
 * would be a lie, and the whole site is built on not telling those.
 *
 * Pure CSS — no JS, no animation library. The scroll is one keyframe on a
 * doubled list, and it stops for anyone who asks for reduced motion.
 */
const POSTS = [
  { src: "/images/work/launch-carousel.webp", alt: "Launch carousel for Beyond the Rumors by Sri Lekha Vempati" },
  { src: "/images/work/quote-graphic.webp", alt: "Quote graphic for Beyond the Rumors" },
  { src: "/images/work/themes-carousel.webp", alt: "Themes carousel slide for Beyond the Rumors" },
  { src: "/images/work/author-feature.webp", alt: "Author feature post for Sri Lekha Vempati" },
  { src: "/images/work/story-carousel.webp", alt: "Story carousel slide for Beyond the Rumors" },
];

function Glyph({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const HEART = "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8z";
const COMMENT = "M21 11.5a8.4 8.4 0 0 1-9 8.4 8.4 8.4 0 0 1-3.8-.9L3 20.5l1.5-5.2a8.4 8.4 0 0 1-.9-3.8 8.4 8.4 0 0 1 8.4-9 8.4 8.4 0 0 1 9 9z";
const SEND = "M22 2 11 13M22 2l-7 20-4-9-9-4z";
const BOOKMARK = "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z";

export default function FeedPreview() {
  // Doubled so the loop has no visible seam.
  const reel = [...POSTS, ...POSTS];

  return (
    <section className={styles.section} aria-labelledby="feed-preview-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>This Is What It Looks Like</span>
          <h2 id="feed-preview-title" className={styles.title}>
            Your book, in the feed
          </h2>
          <p className={styles.lead}>
            Every post here was made for a real author we work with. Not
            templates, not stock, not examples — the actual graphics that went
            out for their book.
          </p>
          <p className={styles.body}>
            Covers, quote cards, carousels and author features, built to sit
            naturally in a reader&rsquo;s feed rather than shout at them. This
            is the work you are commissioning, shown the way a reader meets it.
          </p>
          <div className={styles.actions}>
            <Link href="/portfolio" className={styles.primary}>
              See the full portfolio &rarr;
            </Link>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
              className={styles.secondary}>
              Visit the page &#8599;
            </a>
          </div>
        </div>

        <div className={styles.phoneWrap}>
          <div className={styles.phone}>
            <div className={styles.notch} aria-hidden="true" />
            <div className={styles.screen}>
              <header className={styles.appBar}>
                <span className={styles.avatar} aria-hidden="true">B</span>
                <span className={styles.handle}>bookstagram.club_</span>
              </header>

              {/* Decorative: the same posts are reachable on /portfolio. */}
              <div className={styles.viewport} aria-hidden="true">
                <ul className={styles.reel}>
                  {reel.map((p, i) => (
                    <li key={i} className={styles.post}>
                      <div className={styles.media}>
                        <Image src={p.src} alt="" fill sizes="260px"
                          className={styles.img}
                          loading={i < 2 ? "eager" : "lazy"} />
                      </div>
                      <div className={styles.bar}>
                        <span className={styles.icon}><Glyph d={HEART} /></span>
                        <span className={styles.icon}><Glyph d={COMMENT} /></span>
                        <span className={styles.icon}><Glyph d={SEND} /></span>
                        <span className={styles.spacer} />
                        <span className={styles.icon}><Glyph d={BOOKMARK} /></span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
