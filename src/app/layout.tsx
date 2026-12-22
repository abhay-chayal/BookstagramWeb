import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SiteChrome from "@/components/SiteChrome";
import "./globals.css";
import { SITE_URL, SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION, CONTACT_EMAIL, SOCIAL_PROFILES, absoluteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport = {
  themeColor: "#1C2530",
};

export const metadata: Metadata = {
  // metadataBase makes every relative OG/Twitter image resolve to an absolute
  // URL, and is what `alternates.canonical` is measured against.
  metadataBase: new URL(SITE_URL),
  title: {
    // `${SITE_NAME} | ${SITE_TAGLINE}` ran to 69 characters and spent the
    // first 16 on a brand nobody searches for — Search Console shows zero
    // brand queries. The homepage ranks at 9.3; the title is what has to
    // earn the click, so it leads with what an author is looking for.
    default: "Book Promotion for Authors — Bookstagram Campaigns That Work",
    template: `%s | ${SITE_NAME}`,
  },
  // SITE_DESCRIPTION is 170 characters and is reused in JSON-LD, where
  // length does not matter. The meta tag needs to fit in what Google shows.
  description:
    "We get books in front of the readers most likely to want them: Instagram campaigns, editorial reviews and author websites. One-time pricing from $99.",
  keywords: ["Book Promotion", "Author Marketing", "Bookstagram", "Instagram Book Promotion", "Book Launch Campaign", "Book Reviews"],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
  },
  openGraph: {
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: "Great books deserve to be discovered. Strategic Instagram promotion, creative content, and launch campaigns for authors.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Professional Book Promotion`,
    description: "Great books deserve to be discovered. Strategic book promotion and author marketing.",
  },
  // Search Console / Bing ownership tokens. Set in the host's environment so
  // verifying needs no code change; omitted from the page when unset.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": SITE_NAME,
  "url": SITE_URL,
  "logo": absoluteUrl("/images/logo.png"),
  "description": "Professional Book Promotion, Author Marketing & Literary Community Ecosystem.",
  "sameAs": SOCIAL_PROFILES,
  "contactPoint": {
    "@type": "ContactPoint",
    "email": CONTACT_EMAIL,
    "contactType": "Customer Service",
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": SITE_NAME,
  "url": SITE_URL,
  "description": SITE_DESCRIPTION,
  "publisher": { "@type": "Organization", "name": SITE_NAME, "url": SITE_URL },
  "inLanguage": "en-US",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <SiteChrome>
          <Navbar />
        </SiteChrome>
        <main>{children}</main>
        <SiteChrome>
          <Footer />
        </SiteChrome>
      </body>
    </html>
  );
}
