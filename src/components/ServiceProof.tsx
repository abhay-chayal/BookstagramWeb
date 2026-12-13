import Link from "next/link";
import { getServiceProof } from "@/data/serviceProof";
import styles from "./ServiceProof.module.css";

/**
 * Live proof on a service page. Renders nothing for services that do not yet
 * have a real, visitable result — an empty "examples" shell would be worse
 * than none.
 */
export default function ServiceProof({ serviceId }: { serviceId: string }) {
  const proof = getServiceProof(serviceId);
  if (!proof) return null;

  return (
    <aside className={styles.block} aria-labelledby="service-proof">
      <span className={styles.eyebrow}>{proof.eyebrow}</span>
      <h2 id="service-proof" className={styles.heading}>
        {proof.heading}
      </h2>
      <p className={styles.intro}>{proof.intro}</p>

      <ul className={styles.points}>
        {proof.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>

      <div className={styles.actions}>
        <a
          href={proof.visitUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.primary}
        >
          {proof.visitLabel} &#8599;
        </a>
        {proof.caseStudyUrl && (
          <Link href={proof.caseStudyUrl} className={styles.secondary}>
            Read the full case study &rarr;
          </Link>
        )}
      </div>
    </aside>
  );
}
