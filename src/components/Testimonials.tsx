import Image from "next/image";
import Link from "next/link";
import { getTestimonials } from "@/data/testimonials";
import styles from "./Testimonials.module.css";

/**
 * Client testimonials.
 *
 * Renders nothing at all when there are none, rather than showing an empty
 * shell or placeholder copy. Only real, permissioned quotes belong in
 * src/data/testimonials.ts.
 *
 * Deliberately carries no Review or AggregateRating schema: Google does not
 * support review rich results for self-serving reviews — a business publishing
 * reviews of itself — and marking these up would be ineligible at best.
 */
export default function Testimonials() {
  const items = getTestimonials();
  if (items.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="testimonials">
      <div className="container">
        <div className={styles.head}>
          <span className={styles.eyebrow}>In Their Words</span>
          <h2 id="testimonials">What Authors Say</h2>
        </div>

        <ul className={styles.grid}>
          {items.map((t) => (
            <li key={t.id} className={styles.card}>
              <blockquote className={styles.quote}>“{t.quote}”</blockquote>

              <div className={styles.person}>
                {t.photo && (
                  <div className={styles.photoWrap}>
                    <Image
                      src={t.photo}
                      alt={t.name}
                      fill
                      sizes="56px"
                      className={styles.photo}
                    />
                  </div>
                )}
                <div className={styles.meta}>
                  <span className={styles.name}>
                    {t.link ? (
                      <a href={t.link} target="_blank" rel="noopener noreferrer">
                        {t.name}
                      </a>
                    ) : (
                      t.name
                    )}
                  </span>
                  <span className={styles.role}>{t.role}</span>
                  {t.workDone && <span className={styles.work}>{t.workDone}</span>}
                </div>
              </div>

              {t.reviewSlug && (
                <Link href={`/reviews/${t.reviewSlug}`} className={styles.reviewLink}>
                  Read the review we wrote &rarr;
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
