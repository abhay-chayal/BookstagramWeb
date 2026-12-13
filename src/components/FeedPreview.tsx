import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM_URL } from "@/lib/site";
import styles from "./FeedPreview.module.css";

/**
 * Real client posts shown where they belong: in a feed, on a phone.
 *
 * The site sells Instagram promotion and contained no Instagram. These are
 * the actual graphics that went out for a client's book, framed the way a
 * reader meets them.
 *
 * Deliberately no like or comment counts. The icons are there because they
 * frame the work; inventing engagement numbers under real client posts would
 * be a lie, and this site is built on not telling those.
 *
 * Pure CSS. No "use client", no animation library.
 */
const POSTS = [
  {
    src: "/images/work/launch-carousel.webp",
    alt: "Launch carousel cover for Beyond the Rumors by Sri Lekha Vempati",
    caption: "Beyond the Rumors \u2014 a story of innocence, trust and becoming.",
    carousel: true,
  },
  {
    src: "/images/work/quote-graphic.webp",
    alt: "Quote graphic for Beyond the Rumors",
    caption: "\u201CSome rumors take everything from you.\u201D",
  },
  {
    src: "/images/work/themes-carousel.webp",
    alt: "Themes carousel slide for Beyond the Rumors",
    caption: "Betrayal, friendship, healing \u2014 the journey at the heart of the book.",
    carousel: true,
  },
  {
    src: "/images/work/author-feature.webp",
    alt: "Author feature post for Sri Lekha Vempati",
    caption: "Meet the author: Sri Lekha Vempati.",
  },
  {
    src: "/images/work/story-carousel.webp",
    alt: "Story carousel slide for Beyond the Rumors",
    caption: "At five, Grace believed she lived in the happiest family in the world.",
    carousel: true,
  },
];

/* Instagram's feed glyphs, drawn to their real proportions. */
const ICONS: Record<string, string> = {
  heart:
    "M16.8 3.1c-1.9 0-3.5 1-4.8 2.8C10.7 4.1 9.1 3.1 7.2 3.1 4 3.1 1.5 5.7 1.5 9c0 4.5 4.6 8 10.5 12.4C17.9 17 22.5 13.5 22.5 9c0-3.3-2.5-5.9-5.7-5.9z",
  comment:
    "M20.7 3.3H3.3a1.8 1.8 0 0 0-1.8 1.8v10.8a1.8 1.8 0 0 0 1.8 1.8h3.2v4.1l4.6-4.1h9.6a1.8 1.8 0 0 0 1.8-1.8V5.1a1.8 1.8 0 0 0-1.8-1.8z",
  share: "M22 3 2 10.3l7.2 3.2L22 3zM22 3l-6.1 18.3-3.6-7.6L22 3z",
  save: "M20 21l-8-5.6L4 21V4.8A1.8 1.8 0 0 1 5.8 3h12.4A1.8 1.8 0 0 1 20 4.8z",
  more: "M6 12h.01M12 12h.01M18 12h.01",
  carousel:
    "M8.5 2.5h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2zM2.5 6.9v12a2.6 2.6 0 0 0 2.6 2.6h12",
};

function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}

export default function FeedPreview() {
  // The list is the posts twice over, so translating by exactly -50% lands
  // on an identical frame and the loop has no seam.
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
            templates, not stock, not examples &mdash; the actual graphics
            that went out for their book.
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
            <div className={styles.screen}>
              {/* Status bar, with the Dynamic Island floating over it. */}
              <div className={styles.statusBar} aria-hidden="true">
                <span className={styles.time}>9:41</span>
                <span className={styles.island} />
                <span className={styles.statusIcons}>
                  <svg viewBox="0 0 18 12" className={styles.statusGlyph}>
                    <rect x="0" y="8" width="3" height="4" rx="1" />
                    <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
                    <rect x="10" y="3" width="3" height="9" rx="1" />
                    <rect x="15" y="0" width="3" height="12" rx="1" />
                  </svg>
                  <svg viewBox="0 0 16 12" className={styles.statusGlyph}>
                    <path d="M8 10.4 10.2 8a3.1 3.1 0 0 0-4.4 0zM8 5.1a6 6 0 0 1 4.3 1.8l1.5-1.6a8.2 8.2 0 0 0-11.6 0l1.5 1.6A6 6 0 0 1 8 5.1z" />
                  </svg>
                  <svg viewBox="0 0 26 12" className={styles.statusGlyph}>
                    <rect x="0.6" y="0.6" width="21" height="10.8" rx="3"
                      fill="none" stroke="currentColor" strokeWidth="1.2"
                      opacity="0.45" />
                    <rect x="2.3" y="2.3" width="16" height="7.4" rx="1.7" />
                    <path d="M23.4 4.3v3.4a2 2 0 0 0 0-3.4z" opacity="0.45" />
                  </svg>
                </span>
              </div>

              {/* Decorative: the same posts are reachable on /portfolio. */}
              <div className={styles.viewport} aria-hidden="true">
                <ul className={styles.reel}>
                  {reel.map((p, i) => (
                    <li key={i} className={styles.post}>
                      <div className={styles.postHead}>
                        <span className={styles.ring}>
                          <span className={styles.avatar}>
                            <Image src="/images/avatar.webp" alt="" width={56}
                              height={56} className={styles.avatarImg} />
                          </span>
                        </span>
                        <span className={styles.handle}>bookstagram.club_</span>
                        <Icon name="more" className={styles.more} />
                      </div>

                      <div className={styles.media}>
                        <Image src={p.src} alt="" fill sizes="268px"
                          className={styles.img}
                          loading={i < 2 ? "eager" : "lazy"} />
                        {p.carousel && (
                          <span className={styles.carouselTag}>
                            <Icon name="carousel" className={styles.tagGlyph} />
                          </span>
                        )}
                      </div>

                      <div className={styles.bar}>
                        <Icon name="heart" className={styles.icon} />
                        <Icon name="comment" className={styles.icon} />
                        <Icon name="share" className={styles.icon} />
                        <span className={styles.spacer} />
                        <Icon name="save" className={styles.icon} />
                      </div>

                      <p className={styles.caption}>
                        <strong>bookstagram.club_</strong> {p.caption}
                      </p>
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
