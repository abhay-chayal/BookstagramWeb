import Image from "next/image";
import Link from "next/link";
import styles from "./ClientBooks.module.css";

/**
 * A strip of real client book covers, high on the homepage.
 *
 * The homepage previously led with stock photographs of anonymous
 * bookshelves. Competitors in this space lead with the actual books they have
 * worked on — Books Forward's hero is a wall of client covers — because for an
 * author deciding whether to trust an agency, a real cover is evidence and a
 * stock photo is decoration.
 */
const BOOKS = [
  { title: "Encouraging Poetics", author: "Kalandice Thomas", cover: "/images/books/encouraging-poetics.webp", href: "/journal/case-study-encouraging-poetics" },
  { title: "Beyond the Rumors", author: "Sri Lekha Vempati", cover: "/images/books/beyond-the-rumors.webp", href: "/journal/introducing-beyond-the-rumors" },
  { title: "The Queen of Nordern", author: "Zari", cover: "/images/books/queen-of-nordern.webp", href: "/reviews/queen-of-nordern" },
  { title: "Faucet", author: "Mara Aurora", cover: "/images/books/faucet.webp", href: "/reviews/faucet" },
  { title: "The Space Traveller's Lover", author: "Omara Williams", cover: "/images/books/space-travellers-lover.webp", href: "/reviews/space-travellers-lover" },
  { title: "Infectious Injustice", author: "Justin Cook", cover: "/images/books/infectious-injustice.webp", href: "/reviews/infectious-injustice" },
  { title: "Flare Chronicles", author: "Ryan Null", cover: "/images/books/flare-chronicles.webp", href: "/reviews/flare-chronicles" },
];

export default function ClientBooks() {
  return (
    <section className={styles.section} aria-labelledby="client-books">
      <div className="container">
        <div className={styles.head}>
          <h2 id="client-books">Books we&rsquo;ve worked on</h2>
          <Link href="/portfolio" className={styles.allLink}>
            See the work &rarr;
          </Link>
        </div>

        <ul className={styles.row}>
          {BOOKS.map((b) => (
            <li key={b.title} className={styles.item}>
              <Link href={b.href} className={styles.link}>
                <span className={styles.coverWrap}>
                  <Image
                    src={b.cover}
                    alt={`${b.title} by ${b.author}`}
                    fill
                    sizes="(max-width: 700px) 40vw, 160px"
                    className={styles.cover}
                  />
                </span>
                <span className={styles.title}>{b.title}</span>
                <span className={styles.author}>{b.author}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
