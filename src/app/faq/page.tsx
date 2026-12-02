import type { Metadata } from "next";
import Link from "next/link";
import {
  FiPhoneCall,
  FiHelpCircle,
  FiCheckCircle,
  FiShield,
  FiClock,
  FiMapPin,
  FiArrowRight,
  FiClipboard,
  FiBriefcase,
  FiSliders,
} from "react-icons/fi";
import { FaWhatsapp, FaLeaf } from "react-icons/fa";
import { SITE } from "@/config/site";
import { SERVICE_AREAS } from "@/data/homeData";
import { getScopedFaqs } from "@/lib/faqStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Housekeeping & Deep Cleaning FAQs | 24housekeeping Mumbai",
  description:
    "Detailed answers on home deep cleaning checklists, eco-friendly chemicals, police-verified staff, service duration, booking slots, and corporate housekeeping AMC across Mumbai, Thane, Navi Mumbai & Pune.",
  alternates: { canonical: `${SITE.domain}/faq` },
  openGraph: {
    title: "Housekeeping & Deep Cleaning FAQs | 24housekeeping Mumbai",
    description:
      "Everything you need to know about mechanized home deep cleaning, sofa sanitization, and 24/7 corporate housekeeping by 24housekeeping.",
    url: `${SITE.domain}/faq`,
    type: "website",
  },
};

const PREP_CHECKLIST = [
  {
    title: "Secure Valuables & Fragile Items",
    desc: "Keep jewelry, cash, important documents, and delicate showpieces safely locked away before the crew arrives.",
  },
  {
    title: "Ensure Water & Power Access",
    desc: "Our commercial scrubbers, HEPA vacuums, and steam machines require standard electrical sockets and running water.",
  },
  {
    title: "Society Gate Pass / Entry Approval",
    desc: "Inform your building security or update MyGate / NoBrokerHood in advance so our uniformed team enters smoothly.",
  },
  {
    title: "Clear Kitchen Counters & Clutter",
    desc: "Removing loose utensils, food jars, and clothes from floors helps our team focus 100% on deep scrubbing and degreasing.",
  },
];

const SAFETY_STANDARDS = [
  {
    title: "pH-Neutral & Stone-Safe Solutions",
    desc: "We never use harsh hydrochloric acid on Italian marble, granite, or bathroom CP fittings—preventing dullness and etching.",
  },
  {
    title: "Child, Senior & Pet Safe",
    desc: "All cleaning agents are low-VOC and biodegradable, leaving zero toxic fumes so your family can use rooms safely right after drying.",
  },
  {
    title: "Color-Coded Microfiber Protocol",
    desc: "Separate microfiber cloths and scrub pads are used for kitchens, bathrooms, and living areas to eliminate cross-contamination.",
  },
  {
    title: "100% On-Spot Re-Clean Promise",
    desc: "Before sign-off, our supervisor conducts a room-by-room walkthrough with you. Any missed corner is re-cleaned immediately.",
  },
];

const CORPORATE_AMC_POINTS = [
  "Dedicated uniformed housekeeping janitors, pantry staff, and floor supervisors for offices, clinics, and housing societies.",
  "Flexible day-shift, night-shift, and 24/7 rotational rosters with guaranteed reliever backup on leaves.",
  "Monthly mechanized deep cleaning add-ons for carpets, workstations, glass facades, and restrooms.",
  "Complete statutory compliance, police-verified staff IDs, and GST-compliant monthly invoicing.",
];

export default async function FaqPage() {
  const globalFaqs = await getScopedFaqs({ scope: "global" });

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
      {
        "@type": "ListItem",
        position: 2,
        name: "FAQs",
        item: `${SITE.domain}/faq`,
      },
    ],
  };

  const faqSchema =
    globalFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: globalFaqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* 1. Executive FAQ Hero */}
      <section
        aria-labelledby="faq-hero-heading"
        className="border-b border-neutral-200 bg-white py-10 lg:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 text-xs font-medium text-neutral-600"
          >
            <Link
              href="/"
              className="transition-colors hover:text-brand-primary"
            >
              Home
            </Link>
            <span className="mx-2 text-neutral-400">/</span>
            <span className="font-bold text-brand-navy">FAQs</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/30 bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-navy">
              <FiHelpCircle
                className="h-3.5 w-3.5 text-brand-primary"
                aria-hidden="true"
              />
              <span>
                {globalFaqs.length > 0
                  ? `${globalFaqs.length} Verified Answers`
                  : "Help & Knowledge Center"}
              </span>
            </div>

            <h1
              id="faq-hero-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              Housekeeping &amp;{" "}
              <span className="text-brand-primary">Deep Cleaning FAQs</span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Everything you need to know about booking mechanized home deep
              cleaning, eco-safe chemicals, staff verification, preparation
              steps, and corporate housekeeping AMCs with{" "}
              <strong className="font-semibold text-brand-navy">
                {SITE.name}
              </strong>{" "}
              across Mumbai, Thane, Navi Mumbai, and Pune.
            </p>

            {/* Quick-Jump Scroll Navigation Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="#general-faqs"
                className="rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
              >
                All Questions
              </a>
              <a
                href="#preparation-guide"
                className="rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
              >
                Preparation Checklist
              </a>
              <a
                href="#safety-chemicals"
                className="rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
              >
                Safety &amp; Chemicals
              </a>
              <a
                href="#corporate-amc"
                className="rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
              >
                Corporate AMC
              </a>
              <a
                href="#service-areas"
                className="rounded-full border border-neutral-200 bg-neutral-50 px-4 py-1.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
              >
                Service Areas
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Scrollable 2-Column Content + Sticky Sidebar */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12">
        {/* Main Scrollable Content */}
        <div className="space-y-14 lg:col-span-8">
          {/* Section A: DB-Driven General FAQs */}
          <section id="general-faqs" className="scroll-mt-28">
            <div className="mb-6 border-b border-neutral-200 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                Most Asked Questions
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                General Housekeeping &amp; Deep Cleaning FAQs
              </h2>
            </div>

            {globalFaqs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
                No FAQs added yet. Add FAQs with scope{" "}
                <strong>Main /faq Page</strong> from{" "}
                <Link
                  href="/admin/faqs"
                  className="font-bold text-brand-primary underline"
                >
                  /admin/faqs
                </Link>
                .
              </div>
            ) : (
              <div className="space-y-3.5">
                {globalFaqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-xl border border-neutral-200 border-l-4 border-l-brand-navy bg-white p-5 shadow-xs transition-all open:border-l-brand-primary open:shadow-md"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-brand-navy sm:text-base">
                      <span>{faq.question}</span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-lg font-bold leading-none text-brand-primary transition-transform group-open:rotate-45 group-open:bg-brand-light">
                        +
                      </span>
                    </summary>
                    <p className="mt-3.5 border-t border-neutral-100 pt-3.5 text-sm leading-relaxed text-neutral-600">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            )}
          </section>

          {/* Section B: Pre-Cleaning Preparation Checklist */}
          <section id="preparation-guide" className="scroll-mt-28">
            <div className="mb-6 flex items-center gap-2.5 border-b border-neutral-200 pb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                <FiClipboard className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                  Before Our Crew Arrives
                </span>
                <h2 className="text-2xl font-extrabold text-brand-navy">
                  Pre-Cleaning Preparation Checklist
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PREP_CHECKLIST.map((item, idx) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-light text-xs font-extrabold text-brand-primary">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-base font-extrabold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Section C: Eco-Safe Chemicals & Quality Protocol */}
          <section id="safety-chemicals" className="scroll-mt-28">
            <div className="mb-6 flex items-center gap-2.5 border-b border-neutral-200 pb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                <FaLeaf className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                  Hygiene &amp; Surface Care
                </span>
                <h2 className="text-2xl font-extrabold text-brand-navy">
                  Eco-Safe Chemicals &amp; Quality Assurance
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SAFETY_STANDARDS.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 border-l-4 border-l-brand-primary bg-brand-sky-light/40 p-5"
                >
                  <h3 className="text-base font-extrabold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Section D: Corporate & Society AMC */}
          <section id="corporate-amc" className="scroll-mt-28">
            <div className="rounded-2xl border border-brand-navy/15 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                  <FiBriefcase className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                    B2B &amp; Facility Management
                  </span>
                  <h2 className="text-xl font-extrabold text-brand-navy sm:text-2xl">
                    Corporate Housekeeping &amp; Housing Society AMC
                  </h2>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                Looking for daily uniformed housekeeping staff for your office,
                clinic, showroom, or residential society? Our monthly AMC
                contracts are customized to your square footage and shift
                requirements.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm font-medium text-neutral-700">
                {CORPORATE_AMC_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <FiCheckCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark"
                >
                  <span>Request Corporate Proposal</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-2.5 text-sm font-bold text-brand-navy transition-colors hover:border-brand-primary hover:text-brand-primary"
                >
                  <span>Explore All Services</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Section E: Service Areas Internal SEO Links */}
          <section
            id="service-areas"
            className="scroll-mt-28 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8"
          >
            <h2 className="text-xl font-extrabold text-brand-navy">
              Areas We Serve Across Mumbai, Thane, Navi Mumbai &amp; Pune
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600">
              Select your locality to view local availability and dedicated
              housekeeping services in your area.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {SERVICE_AREAS.map((area) => (
                <li key={area.href}>
                  <Link
                    href={area.href}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:text-brand-primary"
                  >
                    <FiMapPin
                      className="h-3.5 w-3.5 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span>Housekeeping in {area.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            {/* Direct Supervisor Help Card */}
            <div className="overflow-hidden rounded-2xl border border-brand-navy/15 bg-white shadow-md">
              <div className="bg-brand-navy px-6 py-4 text-white">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-2.5 py-0.5 text-[11px] font-bold text-white">
                  <FiClock className="h-3 w-3" aria-hidden="true" />
                  <span>15-Min Callback</span>
                </div>
                <h2 className="mt-2 text-lg font-extrabold">
                  Still Have a Question?
                </h2>
                <p className="mt-0.5 text-xs text-sky-100">
                  Speak directly with our Mumbai operations supervisor.
                </p>
              </div>

              <div className="space-y-3 p-6">
                <a
                  href={`tel:+${SITE.phoneRaw}`}
                  className="flex items-center justify-center gap-2 rounded-lg bg-brand-primary py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-brand-dark"
                >
                  <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE.phone}</span>
                </a>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg border-2 border-brand-navy py-2.5 text-sm font-bold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                >
                  <FaWhatsapp
                    className="h-4 w-4 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Help</span>
                </a>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 rounded-lg bg-brand-sky-light py-3 text-sm font-bold text-brand-navy transition-colors hover:bg-brand-light hover:text-brand-primary"
                >
                  <span>Request Free Quote</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Quick Page Navigation Card */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2 text-sm font-extrabold text-brand-navy">
                <FiSliders
                  className="h-4 w-4 text-brand-primary"
                  aria-hidden="true"
                />
                <span>Jump to Section</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a
                    href="#general-faqs"
                    className="flex items-center justify-between rounded-lg px-3 py-2 font-semibold text-neutral-700 transition-colors hover:bg-brand-light/50 hover:text-brand-navy"
                  >
                    <span>General FAQs</span>
                    <FiArrowRight className="h-3.5 w-3.5 text-brand-primary" />
                  </a>
                </li>
                <li>
                  <a
                    href="#preparation-guide"
                    className="flex items-center justify-between rounded-lg px-3 py-2 font-semibold text-neutral-700 transition-colors hover:bg-brand-light/50 hover:text-brand-navy"
                  >
                    <span>Preparation Checklist</span>
                    <FiArrowRight className="h-3.5 w-3.5 text-brand-primary" />
                  </a>
                </li>
                <li>
                  <a
                    href="#safety-chemicals"
                    className="flex items-center justify-between rounded-lg px-3 py-2 font-semibold text-neutral-700 transition-colors hover:bg-brand-light/50 hover:text-brand-navy"
                  >
                    <span>Safety &amp; Chemicals</span>
                    <FiArrowRight className="h-3.5 w-3.5 text-brand-primary" />
                  </a>
                </li>
                <li>
                  <a
                    href="#corporate-amc"
                    className="flex items-center justify-between rounded-lg px-3 py-2 font-semibold text-neutral-700 transition-colors hover:bg-brand-light/50 hover:text-brand-navy"
                  >
                    <span>Corporate AMC</span>
                    <FiArrowRight className="h-3.5 w-3.5 text-brand-primary" />
                  </a>
                </li>
                <li>
                  <a
                    href="#service-areas"
                    className="flex items-center justify-between rounded-lg px-3 py-2 font-semibold text-neutral-700 transition-colors hover:bg-brand-light/50 hover:text-brand-navy"
                  >
                    <span>Areas We Serve</span>
                    <FiArrowRight className="h-3.5 w-3.5 text-brand-primary" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Trust Note */}
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 text-xs leading-relaxed text-neutral-600">
              <div className="flex items-center gap-2 font-bold text-brand-navy">
                <FiShield
                  className="h-4 w-4 text-brand-primary"
                  aria-hidden="true"
                />
                <span>100% Police-Verified Crew</span>
              </div>
              <p className="mt-2">
                All {SITE.name} cleaners are in-house, background-checked
                professionals trained on commercial scrubbing and eco-safe
                sanitization protocols.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}