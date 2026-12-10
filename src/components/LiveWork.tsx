import Image from "next/image";
import Link from "next/link";
import { getClientWork } from "@/data/clientWork";
import styles from "./LiveWork.module.css";

/**
 * Work a visitor can actually open.
 *
 * The site described campaigns at length but showed none of them. Every item
 * here links to something live — a site we built, a feature we published, a
 * review that exists — so an author can check the work rather than take it on
 * trust.
 */
export default function LiveWork() {
  const work = getClientWork();
  if (work.length === 0) return null;

  return (
    <section className={styles.section} aria-labelledby="live-work">
      <div className="container">
        <div className={styles.head}>
          <span className={styles.eyebrow}>See It For Yourself</span>
          <h2 id="live-work">Work You Can Open</h2>
          <p>
            Every piece below is live. Click through and judge it — that is rather the
            point.
          </p>
        </div>

        <ul className={styles.grid}>
          {work.map((w) => (
            <li key={w.id} className={styles.card}>
              {w.image && (
                <div className={styles.imageWrap}>
                  <Image
                    src={w.image}
                    alt={`${w.title} by ${w.author}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={styles.image}
                  />
                </div>
              )}

              <div className={styles.body}>
                <span className={styles.kind}>{w.kind}</span>
                <h3 className={styles.title}>{w.title}</h3>
                <p className={styles.author}>by {w.author}</p>
                <p className={styles.summary}>{w.summary}</p>

                <div className={styles.links}>
                  {w.links.map((l) =>
                    l.href.startsWith("http") ? (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                      >
                        {l.label} &#8599;
                      </a>
                    ) : (
                      <Link key={l.href} href={l.href} className={styles.link}>
                        {l.label} &rarr;
                      </Link>
                    )
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
