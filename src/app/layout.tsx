
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyMobileBar from "@/components/layout/StickyMobileBar";
import { LOCAL_BUSINESS_DETAILS, SITE } from "@/config/site";
import QuickActionButtons from "@/components/QuickActionButtons";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "Home & Office Cleaning in Mumbai | 24 Housekeeping",
    template: "%s | 24 Housekeeping",
  },
  description:
    "Book trusted home deep cleaning and housekeeping in Mumbai, Thane, Navi Mumbai & Pune. Verified teams, transparent pricing, and 24/7 booking.",
  alternates: { canonical: "/" },
  verification: {
    google: "tusBpfkBnq5hUaCSOMN9TvBjQks_K2I1oBfGp7z2_GI",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.domain,
    siteName: SITE.name,
    title: "Home & Office Cleaning in Mumbai | 24 Housekeeping",
    description:
      "Book trusted home deep cleaning and housekeeping in Mumbai, Thane, Navi Mumbai & Pune. Verified teams, transparent pricing, and 24/7 booking.",
    images: [SITE.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [SITE.ogImage],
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
  ...LOCAL_BUSINESS_DETAILS,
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
      <head>
        <meta
          name="google-site-verification"
          content="tusBpfkBnq5hUaCSOMN9TvBjQks_K2I1oBfGp7z2_GI"
        />
      </head>
      <body className={`${inter.className} bg-white text-slate-900 antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-brand-navy focus:shadow-lg"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <QuickActionButtons />
        <StickyMobileBar />
      </body>
    </html>
  );
}
