import type { Metadata } from "next";
import Link from "next/link";
import { FiShield, FiPhoneCall, FiMail, FiCheckCircle } from "react-icons/fi";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE.name}`,
  description: `Read ${SITE.name}'s Privacy Policy to understand how we collect, use, and protect your personal information for housekeeping and deep cleaning bookings across Mumbai, Thane, Navi Mumbai & Pune.`,
  alternates: { canonical: `${SITE.domain}/privacy-policy` },
  robots: { index: true, follow: true },
};

const SECTIONS = [
  {
    title: "1. Information We Collect",
    points: [
      "Contact details you submit via quote forms, WhatsApp, or phone calls (full name, phone number, email address, and service address).",
      "Property and booking details such as flat size (1–4 BHK), commercial area, preferred cleaning slot, and special instructions.",
      "Basic technical analytics (browser type, device, and pages visited) to improve website speed and user experience.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    points: [
      "To provide accurate cleaning estimates, schedule supervisor callbacks, and dispatch our police-verified housekeeping crew.",
      "To send booking confirmations, slot updates, and service completion follow-ups via phone, SMS, or WhatsApp.",
      "To improve service quality, resolve customer support queries, and maintain GST billing records.",
    ],
  },
  {
    title: "3. Data Protection & Zero Spam Policy",
    points: [
      `${SITE.name} never sells, rents, or trades your personal contact details to third-party telemarketers or lead brokers.`,
      "Customer addresses and phone numbers are shared strictly with the assigned operations supervisor and cleaning team for service delivery.",
      "All lead submissions and booking records are stored securely with restricted administrative access.",
    ],
  },
  {
    title: "4. Cookies & Analytics",
    points: [
      "We use lightweight session storage and standard analytics cookies to remember quote popup preferences and measure site performance.",
      "You can disable cookies anytime through your browser settings without affecting your ability to call or book services.",
    ],
  },
  {
    title: "5. Your Rights & Contact",
    points: [
      "You may request access, correction, or deletion of your personal contact details from our records at any time.",
      `For privacy-related requests, call us at ${SITE.phone} or email our support desk.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
      {
        "@type": "ListItem",
        position: 2,
        name: "Privacy Policy",
        item: `${SITE.domain}/privacy-policy`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="border-b border-neutral-200 bg-white py-10 lg:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 text-xs font-medium text-neutral-600"
          >
            <Link href="/" className="hover:text-brand-primary">
              Home
            </Link>
            <span className="mx-2 text-neutral-400">/</span>
            <span className="font-bold text-brand-navy">Privacy Policy</span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
            <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Data Privacy &amp; Trust</span>
          </span>

          <h1 className="mt-4 border-l-4 border-brand-primary pl-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            Privacy Policy
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Last Updated: December 2026. This Privacy Policy explains how{" "}
            <strong className="font-bold text-brand-navy">{SITE.name}</strong>{" "}
            collects, uses, and safeguards your personal information when you
            book housekeeping or deep cleaning services across Mumbai, Thane,
            Navi Mumbai, and Pune.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="space-y-6">
          {SECTIONS.map((sec) => (
            <article
              key={sec.title}
              className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs"
            >
              <h2 className="text-lg font-extrabold text-brand-navy sm:text-xl">
                {sec.title}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-neutral-700">
                {sec.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <FiCheckCircle
                      className="mt-1 h-4 w-4 shrink-0 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-brand-primary/25 bg-brand-light/60 p-6 sm:p-8">
          <h2 className="text-lg font-extrabold text-brand-navy">
            Questions About Your Data?
          </h2>
          <p className="mt-1.5 text-sm text-neutral-700">
            Reach out to our operations desk for any privacy or data deletion
            requests.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={`tel:+${SITE.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-dark sm:text-sm"
            >
              <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Call {SITE.phone}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-bold text-brand-navy hover:border-brand-primary hover:text-brand-primary sm:text-sm"
            >
              <FiMail className="h-4 w-4 text-brand-primary" aria-hidden="true" />
              <span>Contact Support</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}