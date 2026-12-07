import type { Metadata } from "next";
import Link from "next/link";
import {
  FiMapPin,
  FiArrowRight,
  FiPhoneCall,
  FiClock,
  FiHelpCircle,
  FiCheckCircle,
  FiShield,
  FiTruck,
  FiUsers,
  FiCalendar,
  FiAward,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { LOCAL_BUSINESS_DETAILS, SITE } from "@/config/site";
import { connectMongo } from "@/lib/mongodb";
import LocationItem from "@/models/LocationItem";
import { getScopedFaqs } from "@/lib/faqStore";
import { ALL_LOCATIONS_DATA } from "@/data/locationsData";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "Housekeeping & Deep Cleaning Service Areas in Mumbai, Thane, Navi Mumbai & Pune | 24housekeeping",
  description:
    "Explore 24housekeeping's active service locations across Mumbai, Thane, Navi Mumbai & Pune. Book police-verified home deep cleaning, sofa shampooing, and 24/7 corporate housekeeping near you.",
  alternates: { canonical: `${SITE.domain}/locations` },
  openGraph: {
    title:
      "Housekeeping & Deep Cleaning Service Areas | 24housekeeping Mumbai & Pune",
    description:
      "Explore 24housekeeping cleaning service areas across Mumbai, Thane, Navi Mumbai, Pune, and nearby communities. Confirm service scope, appointment availability, and quote for your address.",
    url: `${SITE.domain}/locations`,
    type: "website",
  },
};

const DISPATCH_PILLARS = [
  {
    icon: FiTruck,
    title: "Hyper-Local Crew Hubs",
    desc: "Dedicated cleaning teams stationed across South Mumbai, Western & Central Suburbs, Thane, Navi Mumbai, and Pune for on-time arrival.",
  },
  {
    icon: FiShield,
    title: "Clear Quotes Before Booking",
    desc: "Confirm the service scope, appointment availability, and any travel charges for your address before you book.",
  },
  {
    icon: FiUsers,
    title: "Society & Corporate Ready",
    desc: "Uniformed, police-verified in-house staff with valid IDs for smooth MyGate, NoBrokerHood, and IT park security clearance.",
  },
  {
    icon: FiCalendar,
    title: "Same-Day & 24/7 Slots",
    desc: "Book morning, afternoon, weekend, or night-shift commercial cleaning slots 7 days a week across every active zone.",
  },
];

const POPULAR_LOCAL_SERVICES = [
  {
    name: "Full Home Deep Cleaning",
    href: "/services",
    desc: "1–4 BHK flats, villas & bungalows",
  },
  {
    name: "Corporate & Office Housekeeping",
    href: "/services",
    desc: "Daily janitors, pantry & monthly AMC",
  },
  {
    name: "Sofa & Carpet Shampooing",
    href: "/services",
    desc: "Fabric, leather & deep allergen extraction",
  },
  {
    name: "Kitchen & Chimney Degreasing",
    href: "/services",
    desc: "Oil removal, cabinets & steam sanitization",
  },
  {
    name: "Bathroom Descaling & Sanitization",
    href: "/services",
    desc: "Hard-water stain & grout restoration",
  },
  {
    name: "Move-In / Move-Out Cleaning",
    href: "/services",
    desc: "Empty flats & post-renovation handover",
  },
];

const FALLBACK_LOCATION_FAQS = [
  {
    question:
      "Do you charge extra conveyance fees for Thane, Navi Mumbai, or Pune?",
    answer: `Any applicable travel charge is shown in your quote before you confirm a booking with ${SITE.name}.`,
  },
  {
    question: "How quickly can a cleaning team reach my locality?",
    answer:
      "Appointment times depend on the requested service and current team availability. Contact us with your address and preferred time to confirm a slot.",
  },
  {
    question: "Do your teams bring all machines and chemicals to my address?",
    answer:
      "Yes. Every local team arrives fully equipped with commercial single-disc scrubbers, wet-and-dry HEPA vacuums, microfiber kits, ladders, and eco-friendly biodegradable cleaning solutions.",
  },
  {
    question: "What if my exact locality is not listed on this page?",
    answer:
      "We serve all surrounding residential complexes, townships, and commercial hubs across MMR and Pune. Call or WhatsApp our operations desk with your pin code for instant confirmation.",
  },
];

function normalizeLocationSlug(raw: string): string {
  return String(raw || "")
    .replace(/^\/locations\//, "")
    .replace(/^\/+/, "");
}

export default async function LocationsPage() {
  await connectMongo();
  const [rawLocations, dbLocationFaqs] = await Promise.all([
    LocationItem.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 })
      .lean(),
    getScopedFaqs({ scope: "location", slug: "all" }),
  ]);

  const locationsBySlug = new Map(
    ALL_LOCATIONS_DATA.map((location) => [
      location.slug,
      {
        id: location.slug,
        slug: location.slug,
        name: location.name,
        region: location.region,
        responseTime: location.responseTime,
        heroSummary: location.heroSummary,
        nearbyLocalities: location.nearbyLocalities,
      },
    ])
  );

  for (const location of rawLocations) {
    const slug = normalizeLocationSlug(location.slug);
    if (locationsBySlug.has(slug)) continue;

    locationsBySlug.set(slug, {
      id: String(location._id),
      slug,
      name: location.name,
      region: location.region || "Mumbai MMR",
      responseTime: location.responseTime || "Same-Day Dispatch",
      heroSummary: location.heroSummary || "",
      nearbyLocalities: Array.isArray(location.nearbyLocalities)
        ? location.nearbyLocalities
        : [],
    });
  }

  const locations = Array.from(locationsBySlug.values());

  const activeFaqs =
    dbLocationFaqs.length > 0 ? dbLocationFaqs : FALLBACK_LOCATION_FAQS;
  const midFaq = Math.ceil(activeFaqs.length / 2);
  const leftFaqs = activeFaqs.slice(0, midFaq);
  const rightFaqs = activeFaqs.slice(midFaq);

  const uniqueRegions = Array.from(
    new Set(locations.map((l) => l.region).filter(Boolean))
  );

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
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE.name} Service Locations Across Mumbai, Thane, Navi Mumbai & Pune`,
    numberOfItems: locations.length,
    itemListElement: locations.map((loc, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Place",
        name: `Housekeeping & Deep Cleaning in ${loc.name}`,
        description: loc.heroSummary,
        url: `${SITE.domain}/locations/${loc.slug}`,
      },
    })),
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.name,
    url: SITE.domain,
    telephone: SITE.phone,
    ...LOCAL_BUSINESS_DETAILS,
    areaServed:
      locations.length > 0
        ? locations.map((loc) => ({ "@type": "City", name: loc.name }))
        : ["Mumbai", "Thane", "Navi Mumbai", "Pune"],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: activeFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema,
            itemListSchema,
            localBusinessSchema,
            faqSchema,
          ]),
        }}
      />

      {/* 1. Light Editorial Local SEO Hero */}
      <section
        aria-labelledby="locations-hero-heading"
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
            <span className="font-bold text-brand-navy">Locations</span>
          </nav>

          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-primary">
                  <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{locations.length} Active Service Locations</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-bold text-brand-navy">
                  <FiAward
                    className="h-3.5 w-3.5 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>Zero Travel Surcharge</span>
                </span>
              </div>

              <h1
                id="locations-hero-heading"
                className="mt-4 border-l-4 border-brand-primary pl-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-brand-navy sm:text-4xl lg:text-[44px]"
              >
                Housekeeping &amp; Deep Cleaning Across{" "}
                <span className="text-brand-primary">
                  Mumbai, Thane, Navi Mumbai &amp; Pune
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
                Find your nearest{" "}
                <strong className="font-bold text-brand-navy">
                  {SITE.name}
                </strong>{" "}
                service hub. Our police-verified, uniformed crews bring
                commercial scrubbers, HEPA vacuums, and eco-safe chemicals
                directly to your home, housing society, or office.
              </p>

              {uniqueRegions.length > 0 && (
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                    Active Zones:
                  </span>
                  {uniqueRegions.map((region) => (
                    <span
                      key={region}
                      className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-bold text-brand-navy"
                    >
                      {region}
                    </span>
                  ))}
                </div>
              )}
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

      {/* 2. AEO Quick Dispatch Guide */}
      <section
        aria-labelledby="locations-aeo-heading"
        className="mx-auto max-w-7xl px-4 pt-10 pb-2 sm:px-6"
      >
        <div className="rounded-2xl border border-brand-primary/25 border-l-4 border-l-brand-primary bg-brand-light/50 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">
            Fast Local Coverage
          </p>
          <h2
            id="locations-aeo-heading"
            className="mt-1.5 text-xl font-extrabold text-brand-navy sm:text-2xl"
          >
            How quickly can {SITE.name} dispatch a cleaning crew to my locality?
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-700 sm:text-base">
            We offer housekeeping and cleaning services across{" "}
            <strong>
              South Mumbai, Western &amp; Central Suburbs, Thane, Navi Mumbai,
              and Pune
            </strong>
            . Share your address and preferred service so we can confirm the
            available appointment, scope, and quote before you book.
          </p>
        </div>
      </section>

      {/* 3. Dynamic Numbered Locations Grid */}
      <section
        aria-labelledby="all-locations-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-14"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-primary">
              <span
                className="h-1 w-6 rounded-full bg-brand-primary"
                aria-hidden="true"
              />
              <span>Select Your Locality</span>
            </span>
            <h2
              id="all-locations-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
            >
              All {locations.length} Active Service Areas
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-brand-primary hover:text-brand-dark sm:text-sm"
          >
            <span>Explore All Cleaning Services</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {locations.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
            No locations added yet. Add locations from{" "}
            <Link
              href="/admin/locations"
              className="font-bold text-brand-primary underline"
            >
              /admin/locations
            </Link>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((loc, idx) => (
              <article
                key={loc.id}
                className="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50/40 p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/50 hover:bg-white hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-light px-3 py-1 font-bold text-brand-primary">
                      <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {loc.region}
                    </span>
                    <span className="text-xs font-extrabold text-neutral-400">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-brand-navy transition-colors group-hover:text-brand-primary">
                    <Link href={`/locations/${loc.slug}`}>
                      Housekeeping in {loc.name}
                    </Link>
                  </h3>

                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500">
                    <FiClock
                      className="h-3.5 w-3.5 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span>{loc.responseTime}</span>
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    {loc.heroSummary}
                  </p>

                  {loc.nearbyLocalities.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {loc.nearbyLocalities.slice(0, 5).map((area: string) => (
                        <span
                          key={area}
                          className="rounded-md border border-neutral-200 bg-white px-2.5 py-0.5 text-xs font-medium text-neutral-700"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-neutral-200/70 pt-4">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy transition-colors hover:text-brand-primary"
                  >
                    <span>Explore {loc.name}</span>
                    <FiArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/contact"
                    className="rounded-full bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
                  >
                    Book Slot
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* 4. Regional Dispatch Standards */}
      <section
        aria-labelledby="dispatch-standards-heading"
        className="border-y border-neutral-200 bg-neutral-50 py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              Local Service Assurance
            </span>
            <h2
              id="dispatch-standards-heading"
              className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
            >
              Why Residents &amp; Offices Across Every Zone Prefer {SITE.name}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DISPATCH_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs transition-all hover:border-brand-primary/40 hover:shadow-md"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-extrabold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Internal SEO Link Hub: Popular Services Available in All Locations */}
      <section
        aria-labelledby="local-services-heading"
        className="bg-white py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                Available Across All Locations
              </span>
              <h2
                id="local-services-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
              >
                Popular Cleaning Services in Your Area
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary sm:text-sm"
            >
              <span>Explore Full Catalog</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_LOCAL_SERVICES.map((srv) => (
              <Link
                key={srv.name}
                href={srv.href}
                className="group flex items-start justify-between gap-3 rounded-2xl border border-neutral-200 bg-neutral-50/60 p-5 transition-all hover:border-brand-primary/50 hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <FiCheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-extrabold text-brand-navy group-hover:text-brand-primary">
                      {srv.name}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-600">{srv.desc}</p>
                  </div>
                </div>
                <FiArrowRight
                  className="mt-1 h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-primary"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Numbered 2-Column Location Coverage FAQs */}
      <section
        aria-labelledby="location-faqs-heading"
        className="border-t border-neutral-200 bg-neutral-50 py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiHelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Coverage &amp; Dispatch FAQs</span>
              </span>
              <h2
                id="location-faqs-heading"
                className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
              >
                Location Coverage Frequently Asked Questions
              </h2>
            </div>

            <Link
              href="/faq"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary sm:text-sm"
            >
              <span>Visit Full FAQ Center</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
            <div className="space-y-3.5">
              {leftFaqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-neutral-200 border-l-4 border-l-neutral-300 bg-white p-5 transition-all open:border-l-brand-primary open:shadow-md"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-brand-navy sm:text-base">
                    <span className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-xs font-extrabold text-brand-primary">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span>{faq.question}</span>
                    </span>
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

            <div className="space-y-3.5">
              {rightFaqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-neutral-200 border-l-4 border-l-neutral-300 bg-white p-5 transition-all open:border-l-brand-primary open:shadow-md"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-brand-navy sm:text-base">
                    <span className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-xs font-extrabold text-brand-primary">
                        {String(midFaq + idx + 1).padStart(2, "0")}.
                      </span>
                      <span>{faq.question}</span>
                    </span>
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
          </div>
        </div>
      </section>

      {/* 7. Light Emerald-Tinted Bottom CTA Strip */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-brand-primary/25 bg-brand-light/60 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary shadow-2xs">
                <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Don&apos;t See Your Pin Code?</span>
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-brand-navy sm:text-3xl">
                Check Instant Availability in Your Locality
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                We regularly service nearby townships, bungalows, and corporate
                parks across MMR and Pune. Call our supervisor for immediate
                slot confirmation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-dark"
              >
                <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call {SITE.phone}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-navy-dark"
              >
                <span>Request Free Quote</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}