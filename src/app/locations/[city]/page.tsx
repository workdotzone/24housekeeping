import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiMapPin,
  FiPhoneCall,
  FiCheckCircle,
  FiArrowRight,
  FiHelpCircle,
  FiClock,
  FiShield,
  FiCalendar,
  FiAward,
  FiStar,
} from "react-icons/fi";
import { FaWhatsapp, FaLeaf } from "react-icons/fa";
import { LOCAL_BUSINESS_DETAILS, SITE } from "@/config/site";
import { connectMongo } from "@/lib/mongodb";
import LocationItem from "@/models/LocationItem";
import ServiceItem from "@/models/ServiceItem";
import { CLEANING_PROCESS } from "@/data/homeData";
import { getScopedFaqs } from "@/lib/faqStore";
import { getLocationBySlug } from "@/data/locationsData";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ city: string }>;
}

function normalizeLocationSlug(raw: string): string {
  return String(raw || "")
    .toLowerCase()
    .replace(/^\/locations\//, "")
    .replace(/^\/+/, "");
}

function normalizeServiceSlug(raw: string): string {
  const clean = String(raw || "")
    .replace(/^\/services\//, "")
    .replace(/^\/+/, "");
  return `/services/${clean}`;
}

async function getLocationByCity(city: string) {
  const cleanSlug = normalizeLocationSlug(city);
  const sourceLocation = getLocationBySlug(cleanSlug);
  if (sourceLocation) return sourceLocation;

  await connectMongo();
  return LocationItem.findOne({
    isActive: true,
    $or: [{ slug: cleanSlug }, { slug: `/locations/${cleanSlug}` }],
  }).lean();
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { city } = await params;
  const location = await getLocationByCity(city);

  if (!location) return { title: "Location Not Found" };

  const cleanSlug = normalizeLocationSlug(location.slug);
  const title =
    location.metaTitle ||
    `Housekeeping & Deep Cleaning Services in ${location.name} | ${SITE.name}`;
  const description =
    location.metaDescription ||
    `Book police-verified home deep cleaning, sofa shampooing, kitchen degreasing & 24/7 corporate housekeeping in ${location.name}. Same-day dispatch & eco-safe chemicals.`;

  return {
    title,
    description,
    alternates: { canonical: `${SITE.domain}/locations/${cleanSlug}` },
    openGraph: {
      title,
      description,
      url: `${SITE.domain}/locations/${cleanSlug}`,
      type: "website",
    },
  };
}

export default async function LocationDetailPage({ params }: PageProps) {
  const { city } = await params;
  const location = await getLocationByCity(city);

  if (!location) notFound();

  const cleanSlug = normalizeLocationSlug(location.slug);
  const nearbyLocalities: string[] = Array.isArray(location.nearbyLocalities)
    ? location.nearbyLocalities
    : [];

  const [services, otherLocations, dbLocationFaqs] = await Promise.all([
    ServiceItem.find({ isActive: true }).sort({ order: 1, createdAt: -1 }).lean(),
    LocationItem.find({
      isActive: true,
      slug: { $nin: [cleanSlug, `/locations/${cleanSlug}`, location.slug] },
    })
      .sort({ order: 1 })
      .limit(10)
      .lean(),
    getScopedFaqs({ scope: "location", slug: cleanSlug }),
  ]);

  const fallbackFaqs = [
    {
      question: `How fast can ${SITE.name} send a cleaning team in ${location.name}?`,
      answer: `Appointment times in ${location.name} depend on the requested service and current team availability. We confirm an available slot before you book.`,
    },
    {
      question: `Do you charge any extra travel fee for ${location.name}?`,
      answer: `Any applicable travel charge is included in the quote for your address before you confirm the booking.`,
    },
    {
      question: `What cleaning equipment do your teams bring to ${location.name} homes?`,
      answer:
        "Equipment and cleaning products are selected for the requested service and surface types. Share any special materials or sensitivities when requesting your quote.",
    },
    {
      question: `Do you provide monthly office or society housekeeping AMC in ${location.name}?`,
      answer: `Contact us with your property type, staffing needs, and schedule. We will confirm the available housekeeping options and terms for ${location.name}.`,
    },
  ];

  const sourceFaqs = getLocationBySlug(cleanSlug)?.faqs || [];
  const faqs =
    dbLocationFaqs.length > 0
      ? dbLocationFaqs
      : sourceFaqs.length > 0
        ? sourceFaqs
        : fallbackFaqs;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
      {
        "@type": "ListItem",
        position: 2,
        name: "Locations",
        item: `${SITE.domain}/locations`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: location.name,
        item: `${SITE.domain}/locations/${cleanSlug}`,
      },
    ],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${SITE.name} — ${location.name}`,
    url: `${SITE.domain}/locations/${cleanSlug}`,
    telephone: SITE.phone,
    ...LOCAL_BUSINESS_DETAILS,
    areaServed: [
      { "@type": "City", name: location.name },
      ...nearbyLocalities.map((area) => ({ "@type": "Place", name: area })),
    ],
  };

  const servicesListSchema =
    services.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Housekeeping & Deep Cleaning Services in ${location.name}`,
          numberOfItems: services.length,
          itemListElement: services.map((s, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "Service",
              name: `${s.title} in ${location.name}`,
              description: s.summary,
              url: `${SITE.domain}${normalizeServiceSlug(s.slug)}`,
              areaServed: location.name,
            },
          })),
        }
      : null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const schemas = [
    breadcrumbSchema,
    localBusinessSchema,
    servicesListSchema,
    faqSchema,
  ].filter(Boolean);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      {/* 1. Light Editorial Location Hero */}
      <section
        aria-labelledby="location-detail-heading"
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
            <Link
              href="/locations"
              className="transition-colors hover:text-brand-primary"
            >
              Locations
            </Link>
            <span className="mx-2 text-neutral-400">/</span>
            <span className="font-bold text-brand-navy">{location.name}</span>
          </nav>

          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-primary">
                  <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {location.region || "Mumbai MMR"} •{" "}
                    {location.responseTime || "Same-Day Dispatch"}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-bold text-brand-navy">
                  <FiStar
                    className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                  <span>4.9/5 Local Rating</span>
                </span>
              </div>

              <h1
                id="location-detail-heading"
                className="mt-4 border-l-4 border-brand-primary pl-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-brand-navy sm:text-4xl lg:text-[44px]"
              >
                Home Deep Cleaning &amp;{" "}
                <span className="text-brand-primary">
                  Housekeeping Services in {location.name}
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                {location.heroSummary}
              </p>

              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-neutral-800 sm:text-sm">
                <li className="inline-flex items-center gap-1.5">
                  <FiCheckCircle
                    className="h-4 w-4 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>Quote confirmed before booking</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <FiCheckCircle
                    className="h-4 w-4 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>Police-verified local crew</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <FaLeaf
                    className="h-3.5 w-3.5 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>Eco-safe chemicals &amp; machines</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-dark"
              >
                <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call {SITE.phone}</span>
              </a>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
              >
                <FaWhatsapp
                  className="h-4 w-4 text-brand-primary"
                  aria-hidden="true"
                />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Local SEO Content + Sticky Sidebar */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          {/* Local AEO Insight Box */}
          <section className="rounded-2xl border border-brand-primary/25 border-l-4 border-l-brand-primary bg-brand-light/50 p-6 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">
              Local Service Overview
            </p>
            <h2 className="mt-1.5 text-xl font-extrabold text-brand-navy sm:text-2xl">
              Why Choose {SITE.name} in {location.name}?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-700 sm:text-base">
              {location.localInsight ||
                `${SITE.name} operates a dedicated local crew hub serving homes, housing societies, and corporate offices across ${location.name} with commercial scrubbers, HEPA vacuums, and biodegradable cleaning agents.`}
            </p>
          </section>

          {/* Nearby Localities Covered */}
          {nearbyLocalities.length > 0 && (
            <section>
              <div className="border-b border-neutral-200 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                  Hyper-Local Dispatch
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                  Localities Covered Around {location.name}
                </h2>
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {nearbyLocalities.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50/70 px-3.5 py-2.5 text-xs font-bold text-brand-navy sm:text-sm"
                  >
                    <FiCheckCircle
                      className="h-4 w-4 shrink-0 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span className="truncate">{area}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Services Available in This Location (Zero Price Badges) */}
          {services.length > 0 && (
            <section>
              <div className="flex flex-col justify-between gap-2 border-b border-neutral-200 pb-4 sm:flex-row sm:items-end">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                    Complete Service Catalog
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                    Services Available in {location.name}
                  </h2>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand-primary hover:text-brand-dark sm:text-sm"
                >
                  <span>View All Services</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {services.map((s) => {
                  const serviceHref = normalizeServiceSlug(s.slug);
                  return (
                    <article
                      key={String(s._id)}
                      className="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-brand-primary/50 hover:shadow-md"
                    >
                      <div>
                        <span className="inline-block rounded-full bg-brand-light px-3 py-0.5 text-[11px] font-bold text-brand-primary">
                          {s.category || "Residential"}
                        </span>
                        <h3 className="mt-2.5 text-base font-extrabold text-brand-navy transition-colors group-hover:text-brand-primary">
                          <Link href={serviceHref}>
                            {s.title} in {location.name}
                          </Link>
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                          {s.summary}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3">
                        <Link
                          href={serviceHref}
                          className="inline-flex items-center gap-1 text-xs font-bold text-brand-navy hover:text-brand-primary"
                        >
                          <span>View Checklist</span>
                          <FiArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>
                        <Link
                          href="/contact"
                          className="rounded-full bg-brand-light px-3 py-1 text-[11px] font-bold text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
                        >
                          Get Quote
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4-Step Standardized Local Workflow */}
          <section>
            <div className="border-b border-neutral-200 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                Standardized Workflow
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                How Booking Works in {location.name}
              </h2>
            </div>

            <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CLEANING_PROCESS.map((step) => (
                <li
                  key={step.step}
                  className="rounded-2xl border border-neutral-200 border-l-4 border-l-brand-primary bg-neutral-50/50 p-5"
                >
                  <span className="inline-block rounded-md bg-brand-light px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider text-brand-primary">
                    Step 0{step.step}
                  </span>
                  <h3 className="mt-2.5 text-base font-extrabold text-brand-navy">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {step.desc}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Numbered Location FAQs */}
          <section>
            <div className="border-b border-neutral-200 pb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiHelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Local FAQs</span>
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                {location.name} Housekeeping &amp; Cleaning FAQs
              </h2>
            </div>

            <div className="mt-5 space-y-3">
              {faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-neutral-200 border-l-4 border-l-neutral-300 bg-neutral-50/40 p-5 transition-all open:border-l-brand-primary open:bg-white open:shadow-md"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-brand-navy sm:text-base">
                    <span className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-xs font-extrabold text-brand-primary">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span>{faq.question}</span>
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-lg font-bold leading-none text-brand-primary shadow-2xs ring-1 ring-neutral-200/80 transition-transform group-open:rotate-45 group-open:bg-brand-light">
                      +
                    </span>
                  </summary>
                  <p className="mt-3.5 border-t border-neutral-200/70 pt-3.5 text-sm leading-relaxed text-neutral-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* Sticky Sidebar (Light Editorial Style) */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            {/* Instant Local Booking Card */}
            <div className="overflow-hidden rounded-3xl border border-brand-primary/25 bg-white shadow-md">
              <div className="border-b border-brand-primary/15 bg-brand-light/70 px-6 py-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-primary shadow-2xs">
                  <FiClock className="h-3 w-3" aria-hidden="true" />
                  <span>{location.responseTime || "Same-Day Dispatch"}</span>
                </span>
                <h2 className="mt-2.5 text-xl font-extrabold text-brand-navy">
                  Book Cleaning in {location.name}
                </h2>
                <p className="mt-1 text-xs text-neutral-700">
                  Direct supervisor callback within 15 minutes.
                </p>
              </div>

              <div className="space-y-2.5 p-6">
                <a
                  href={`tel:+${SITE.phoneRaw}`}
                  className="flex items-center justify-center gap-2 rounded-full bg-brand-primary py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-brand-dark"
                >
                  <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE.phone}</span>
                </a>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white py-2.5 text-sm font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
                >
                  <FaWhatsapp
                    className="h-4 w-4 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Quote</span>
                </a>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 rounded-full bg-brand-navy py-3 text-sm font-bold text-white transition-colors hover:bg-brand-navy-dark"
                >
                  <FiCalendar className="h-4 w-4" aria-hidden="true" />
                  <span>Request Free Callback</span>
                </Link>
              </div>
            </div>

            {/* Trust Badge Box */}
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 text-xs leading-relaxed text-neutral-600">
              <div className="flex items-center gap-2 font-extrabold text-brand-navy">
                <FiShield
                  className="h-4 w-4 text-brand-primary"
                  aria-hidden="true"
                />
                <span>100% On-Spot Re-Clean Guarantee</span>
              </div>
              <p className="mt-1.5">
                Every {location.name} crew is police-verified, uniformed, and
                supervised room-by-room before sign-off.
              </p>
            </div>

            {/* Other Service Locations Internal SEO Hub */}
            {otherLocations.length > 0 && (
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-extrabold text-brand-navy">
                    Other Service Locations
                  </h3>
                  <FiAward
                    className="h-4 w-4 text-brand-primary"
                    aria-hidden="true"
                  />
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-2 text-xs sm:text-sm">
                  {otherLocations.map((other) => {
                    const otherSlug = normalizeLocationSlug(other.slug);
                    return (
                      <li key={String(other._id)}>
                        <Link
                          href={`/locations/${otherSlug}`}
                          className="flex items-center gap-1.5 rounded-xl border border-neutral-100 bg-neutral-50/70 px-3 py-2 font-semibold text-neutral-700 transition-colors hover:border-brand-primary/40 hover:bg-brand-light/40 hover:text-brand-navy"
                        >
                          <FiArrowRight
                            className="h-3.5 w-3.5 shrink-0 text-brand-primary"
                            aria-hidden="true"
                          />
                          <span className="truncate">{other.name}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}