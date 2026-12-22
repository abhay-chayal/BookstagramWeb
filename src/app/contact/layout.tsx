import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Contact Bookstagram Club — Free Quote for Your Book" },
  description:
    "Tell us about your book and where it is now. Every enquiry is read personally, and you get an honest assessment and a quote back. No obligation.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${SITE_NAME}`,
    description: "Tell us about your book and where it is right now. We read every enquiry personally and reply with a clear recommendation.",
    url: absoluteUrl("/contact"),
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
