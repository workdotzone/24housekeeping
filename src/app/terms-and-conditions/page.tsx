import type { Metadata } from "next";
import Link from "next/link";
import { FiFileText, FiCheckCircle, FiPhoneCall, FiArrowRight } from "react-icons/fi";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${SITE.name}`,
  description: `Review ${SITE.name}'s Terms & Conditions for residential deep cleaning, sofa shampooing, and corporate housekeeping AMC bookings in Mumbai, Thane, Navi Mumbai & Pune.`,
  alternates: { canonical: `${SITE.domain}/terms-and-conditions` },
  robots: { index: true, follow: true },
};

const TERMS_SECTIONS = [
  {
    title: "1. Service Scope & Booking Confirmation",
    points: [
      "All residential deep cleaning, upholstery shampooing, and corporate housekeeping bookings are confirmed via phone call or WhatsApp by our operations supervisor.",
      "Service scope is defined by the package selected. Additional add-ons (such as inside appliances, heavy post-renovation debris, or terrace scrubbing) are quoted transparently before work begins.",
    ],
  },
  {
    title: "2. Customer Site Requirements",
    points: [
      "Customers must provide continuous water supply, standard electrical power sockets for commercial scrubbers/vacuums, and society gate entry permissions (MyGate / NoBrokerHood).",
      "Valuables, cash, jewelry, and fragile antiques should be secured safely prior to the crew's arrival.",
    ],
  },
  {
    title: "3. Rescheduling & Cancellation Policy",
    points: [
      "Bookings can be rescheduled free of charge with at least 4 hours' prior notice before the scheduled slot.",
      "Last-minute cancellations after crew dispatch may attract a nominal conveyance fee.",
    ],
  },
  {
    title: "4. Quality Walkthrough & On-Spot Re-Clean Guarantee",
    points: [
      "Upon completion, our supervisor conducts a room-by-room walkthrough with the customer.",
      "Any missed spot reported during inspection is re-cleaned on the spot at zero extra cost.",
    ],
  },
  {
    title: "5. Payment & Corporate AMC Billing",
    points: [
      "Residential bookings are payable upon satisfactory service completion via UPI, bank transfer, or cash.",
      "Corporate and housing society AMC contracts follow agreed monthly GST invoicing and payment terms.",
    ],
  },
  {
    title: "6. Liability & Exclusions",
    points: [
      "We use pH-neutral, surface-safe solutions; however, pre-existing chemical burns, loose tiles, faded fabrics, or structural plumbing/electrical defects are excluded from liability.",
      "Our staff does not perform heavy carpentry, electrical repairs, or move overloaded heavy furniture without customer supervision.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
      {
        "@type": "ListItem",
        position: 2,
        name: "Terms & Conditions",
        item: `${SITE.domain}/terms-and-conditions`,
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
            <span className="font-bold text-brand-navy">
              Terms &amp; Conditions
            </span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
            <FiFileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Service Agreement</span>
          </span>

          <h1 className="mt-4 border-l-4 border-brand-primary pl-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            Terms &amp; Conditions
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Last Updated: December 2026. By booking or using housekeeping and
            deep cleaning services provided by{" "}
            <strong className="font-bold text-brand-navy">{SITE.name}</strong>,
            you agree to the following transparent service terms.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="space-y-6">
          {TERMS_SECTIONS.map((sec) => (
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
            Need Clarification Before Booking?
          </h2>
          <p className="mt-1.5 text-sm text-neutral-700">
            Speak directly with our supervisor or check our full FAQ center.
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
              href="/privacy-policy"
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-bold text-brand-navy hover:border-brand-primary hover:text-brand-primary sm:text-sm"
            >
              <span>Read Privacy Policy</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}