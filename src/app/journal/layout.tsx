import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

// Regenerated daily so scheduled articles appear on their publication date
// without a redeploy. Set on the layout because the page is a client component.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: { absolute: "The Journal — Book Marketing Advice for Indie Authors" },
  description:
    "Essays and guides on book marketing, launches and Bookstagram for self-published authors: what works, what it costs, and what nobody can honestly guarantee.",
  alternates: { canonical: "/journal" },
  openGraph: {
    title: `The Journal | ${SITE_NAME}`,
    description: "Essays, author spotlights and deep dives into the world of publishing.",
    url: absoluteUrl("/journal"),
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
