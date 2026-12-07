import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://kyekye-logistics-dave-da3c.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Kyekye Logistics — Road, Air & Ocean Freight in Ghana (SAMPLE DEMO)",
  description:
    "Sample demo for Kyekye Logistics, a fictional Ghanaian logistics company. Track shipments, get an instant GH₵ quote and book a pickup. Sample data only.",
  alternates: { canonical: SITE_URL + "/" },
  openGraph: {
    type: "website",
    url: SITE_URL + "/",
    siteName: "Kyekye Logistics (Sample Demo)",
    title: "Kyekye Logistics — Ghana moves on Kyekye",
    description:
      "Road, air and ocean freight, warehousing and last-mile delivery across Ghana — tracked at every checkpoint. Sample demo.",
    images: [{ url: "https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=1200", width: 1200, height: 800, alt: "White box trucks driving on a road at sunset" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kyekye Logistics — Ghana moves on Kyekye",
    description: "Road, air and ocean freight across Ghana, tracked at every checkpoint. Sample demo.",
  },
};

const ORG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Kyekye Logistics Ltd",
  description: "Fictional Ghanaian logistics company (sample demo): road, air and ocean freight, warehousing and last-mile delivery.",
  address: { "@type": "PostalAddress", addressLocality: "Accra", addressCountry: "GH" },
  telephone: "+233-30-274-8100",
  email: "hello@kyekye-logistics.com",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSON_LD) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
