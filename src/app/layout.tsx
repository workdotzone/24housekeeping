import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyMobileBar from "@/components/layout/StickyMobileBar";
import { SITE } from "@/config/site";
import QuickActionButtons from "@/components/QuickActionButtons";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "24 Housekeeping | Best Home Deep Cleaning & Housekeeping in Mumbai",
    template: "%s | 24 Housekeeping",
  },
  description:
    "Book 24/7 professional home deep cleaning, sofa cleaning, and corporate housekeeping services in Mumbai, Thane, Navi Mumbai & Pune. Verified staff & eco-friendly solutions.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.domain,
    siteName: SITE.name,
    title: "24 Housekeeping | Home Deep Cleaning & Corporate Housekeeping",
    description:
      "Trusted 24/7 home deep cleaning & housekeeping services across Mumbai, Thane, Navi Mumbai & Pune.",
  },
  robots: { index: true, follow: true },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HousekeepingService",
  name: SITE.name,
  url: SITE.domain,
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  areaServed: SITE.serviceAreas,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-slate-900 antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <QuickActionButtons />
        <StickyMobileBar />
      </body>
    </html>
  );
}