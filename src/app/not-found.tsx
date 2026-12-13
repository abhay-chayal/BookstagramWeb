import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "That page does not exist. Browse our services, reviews and journal instead.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main style={{ padding: "160px 1.5rem 120px", textAlign: "center" }}>
      <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: "1rem" }}>
        Page Not Found
      </h1>
      <p style={{ color: "var(--color-text-body)", maxWidth: "46ch", margin: "0 auto 2rem" }}>
        That page does not exist, or it has moved. These might be what you were
        looking for.
      </p>
      <p style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
        <Link href="/solutions">Our services</Link>
        <Link href="/reviews">Book reviews</Link>
        <Link href="/journal">The journal</Link>
        <Link href="/contact">Contact</Link>
      </p>
    </main>
  );
}
