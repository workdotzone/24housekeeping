import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiPhoneCall,
  FiCheckCircle,
  FiStar,
  FiShield,
  FiMapPin,
  FiClock,
  FiHome,
  FiBriefcase,
  FiLayers,
  FiTool,
  FiAward,
  FiHelpCircle,
  FiSliders,
} from "react-icons/fi";
import { FaWhatsapp, FaLeaf } from "react-icons/fa";
import { LOCAL_BUSINESS_DETAILS, SITE } from "@/config/site";
import { connectMongo } from "@/lib/mongodb";
import ServiceItem from "@/models/ServiceItem";
import {
  HOME_STATS,
  SECTORS_SERVED,
  CLEANING_PROCESS,
  WHY_CHOOSE_US,
  TESTIMONIALS,
  SERVICE_AREAS,
} from "@/data/homeData";
import {
  RESIDENTIAL_BOOKING_FAQS,
  PRICING_SAFETY_CORPORATE_FAQS,
} from "@/data/homeFaqs14";
import { getScopedFaqs } from "@/lib/faqStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "Housekeeping & Home Deep Cleaning Services in Mumbai, Thane, Navi Mumbai & Pune | 24housekeeping",
  description:
    "Explore mechanized home deep cleaning, corporate housekeeping AMC, sofa & carpet shampooing, kitchen degreasing, bathroom descaling & move-in cleaning across Mumbai, Thane, Navi Mumbai & Pune.",
  alternates: { canonical: `${SITE.domain}/services` },
  openGraph: {
    title:
      "All Housekeeping & Home Deep Cleaning Services in Mumbai | 24housekeeping",
    description:
      "Mechanized home deep cleaning, sofa sanitization & 24/7 corporate housekeeping across Mumbai, Thane, Navi Mumbai & Pune. Eco-safe chemicals & verified in-house crew.",
    url: `${SITE.domain}/services`,
    type: "website",
    images: [{ url: `${SITE.domain}/service1.png`, width: 1200, height: 630 }],
  },
};

const SECTOR_ICONS = [
  FiHome,
  FiBriefcase,
  FiShield,
  FiLayers,
  FiTool,
  FiAward,
];

const AVATAR_BG = [
  "bg-brand-primary",
  "bg-brand-navy",
  "bg-emerald-600",
  "bg-teal-700",
  "bg-emerald-700",
];

const HYGIENE_STANDARDS = [
  {
    tag: "Mechanized Precision",
    title: "Commercial-Grade Cleaning Machinery",
    desc: "We deploy industrial single-disc floor scrubbers, wet-and-dry HEPA vacuum extractors, and high-temperature steam sanitizers that remove deep-seated grime far beyond manual cleaning.",
    points: [
      "Single-disc rotary scrubbers for tile, granite & marble",
      "HEPA vacuum systems for dust mites & upholstery allergens",
      "High-pressure steam units for kitchen & bathroom sanitization",
    ],
  },
  {
    tag: "Family & Pet Safe",
    title: "Eco-Friendly, Non-Toxic Formulations",
    desc: "Every surface is treated with pH-neutral, biodegradable solutions that eliminate 99.9% of surface bacteria without harsh acid fumes, residue, or stone etching.",
    points: [
      "Zero-acid marble, wood & granite-safe cleaners",
      "Low-VOC degreasers safe for children, seniors & pets",
      "Color-coded microfiber cloths to prevent cross-contamination",
    ],
  },
  {
    tag: "Quality Assurance",
    title: "42-Point Supervisor Inspection",
    desc: "Every home deep clean and corporate housekeeping shift is audited room-by-room by an on-site supervisor before handover, backed by our on-spot re-clean guarantee.",
    points: [
      "Detailed room-by-room digital hygiene checklist",
      "Police-verified, uniformed in-house housekeeping staff",
      "100% on-spot re-clean satisfaction guarantee",
    ],
  },
];

export default async function ServicesPage() {
  await connectMongo();

  const [dbServices, adminServiceFaqs] = await Promise.all([
    ServiceItem.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 })
      .lean(),
    getScopedFaqs({
      scope: "service",
      slug: "all",
    }),
  ]);

  const services = dbServices.map((s) => ({
    id: String(s._id),
    slug: s.slug.startsWith("/services/") ? s.slug : `/services/${s.slug}`,
    title: s.title,
    category: s.category || "Residential",
    summary: s.summary,
    image: s.image || "/service1.png",
    imageAlt: s.imageAlt || `${s.title} by ${SITE.name} in Mumbai`,
    highlights: Array.isArray(s.highlights) ? s.highlights : [],
  }));

  const featuredService = services[0] || null;
  const remainingServices = services.slice(1);

  const heroImage = services[0]?.image || "/service1.png";
  const heroImageAlt =
    services[0]?.imageAlt ||
    "24housekeeping professional deep cleaning and corporate housekeeping team in Mumbai";

  const col1Faqs = [...adminServiceFaqs, ...RESIDENTIAL_BOOKING_FAQS];
  const col2Faqs = PRICING_SAFETY_CORPORATE_FAQS;
  const allFaqs = [...col1Faqs, ...col2Faqs];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${SITE.domain}/services`,
      },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE.name} Cleaning & Facility Services in Mumbai, Thane, Navi Mumbai & Pune`,
    numberOfItems: services.length,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.summary,
        url: `${SITE.domain}${service.slug}`,
        image: service.image.startsWith("http")
          ? service.image
          : `${SITE.domain}${service.image}`,
        provider: {
          "@type": "LocalBusiness",
          name: SITE.name,
          telephone: SITE.phone,
          url: SITE.domain,
          ...LOCAL_BUSINESS_DETAILS,
        },
        areaServed: ["Mumbai", "Thane", "Navi Mumbai", "Pune"],
      },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How ${SITE.name}'s 4-Step Deep Cleaning Process Works`,
    description: `Standardized 4-step mechanized home deep cleaning and corporate housekeeping process by ${SITE.name}.`,
    step: CLEANING_PROCESS.map((item, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: item.title,
      text: item.desc,
    })),
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.name,
    url: SITE.domain,
    telephone: SITE.phone,
    ...LOCAL_BUSINESS_DETAILS,
    areaServed: SERVICE_AREAS.map((area) => ({
      "@type": "City",
      name: area.name,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((faq) => ({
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
            howToSchema,
            localBusinessSchema,
            faqSchema,
          ]),
        }}
      />

      {/* 1. Light Editorial Services Hero */}
      <section
        aria-labelledby="services-hero-heading"
        className="border-b border-neutral-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:pb-14 lg:pt-10">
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
            <span className="font-bold text-brand-navy">Services</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-primary">
                  <FiAward className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{services.length} Active Cleaning Services</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-bold text-brand-navy">
                  <FiStar
                    className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                  <span>4.9/5 Rated</span>
                </span>
              </div>

              <h1
                id="services-hero-heading"
                className="mt-4 border-l-4 border-brand-primary pl-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-brand-navy sm:text-4xl lg:text-[44px]"
              >
                Housekeeping &amp;{" "}
                <span className="text-brand-primary">
                  Deep Cleaning Services
                </span>{" "}
                in Mumbai
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                From full 1–4 BHK home deep cleaning and upholstery shampooing
                to 24/7 corporate housekeeping and marble restoration,{" "}
                <strong className="font-bold text-brand-navy">
                  {SITE.name}
                </strong>{" "}
                delivers mechanized, eco-safe hygiene across{" "}
                <strong className="font-bold text-brand-navy">
                  Mumbai, Thane, Navi Mumbai, and Pune
                </strong>
                .
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 text-xs font-semibold text-neutral-800 sm:grid-cols-2 sm:text-sm">
                <li className="flex items-center gap-2">
                  <FiCheckCircle
                    className="h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>Police-verified in-house crew</span>
                </li>
                <li className="flex items-center gap-2">
                  <FiCheckCircle
                    className="h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>Commercial scrubbers &amp; HEPA vacuums</span>
                </li>
                <li className="flex items-center gap-2">
                  <FiCheckCircle
                    className="h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>Same-day &amp; weekend availability</span>
                </li>
                <li className="flex items-center gap-2">
                  <FiCheckCircle
                    className="h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>100% on-spot re-clean guarantee</span>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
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
                <a
                  href="#all-services-heading"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy hover:text-brand-primary sm:text-sm"
                >
                  <span>Browse Catalog</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 p-2.5 shadow-lg">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-neutral-100">
                  <Image
                    src={heroImage}
                    alt={heroImageAlt}
                    width={1200}
                    height={750}
                    priority
                    fetchPriority="high"
                    quality={85}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-brand-navy">
                  <span className="inline-flex items-center gap-1.5">
                    <FaLeaf
                      className="h-3.5 w-3.5 text-brand-primary"
                      aria-hidden="true"
                    />
                    Eco-Safe Chemicals
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiClock
                      className="h-3.5 w-3.5 text-brand-primary"
                      aria-hidden="true"
                    />
                    24/7 • 15-Min Callback
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiMapPin
                      className="h-3.5 w-3.5 text-brand-primary"
                      aria-hidden="true"
                    />
                    Mumbai • Thane • Pune
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Clean Metrics Bar */}
        <div className="border-t border-neutral-200 bg-neutral-50">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-4 sm:divide-x sm:divide-neutral-200 sm:px-6">
            {HOME_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <dd className="text-xl font-extrabold text-brand-navy sm:text-2xl">
                  {stat.value}
                </dd>
                <dt className="text-xs font-semibold text-neutral-600">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. AEO Quick Service Selection Guide */}
      <section
        aria-labelledby="services-aeo-heading"
        className="mx-auto max-w-7xl px-4 pt-12 pb-2 sm:px-6"
      >
        <div className="rounded-2xl border border-brand-primary/25 border-l-4 border-l-brand-primary bg-brand-light/50 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">
            Quick Service Guide
          </p>
          <h2
            id="services-aeo-heading"
            className="mt-1.5 text-xl font-extrabold text-brand-navy sm:text-2xl"
          >
            Which cleaning service should I book for my home or office?
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-700 sm:text-base">
            Book <strong>Full Home Deep Cleaning</strong> every 3–6 months for
            complete floor scrubbing, kitchen degreasing, and bathroom
            descaling. Choose <strong>Move-In / Move-Out Cleaning</strong> for
            empty flats, <strong>Sofa &amp; Carpet Shampooing</strong> for
            upholstery allergens, and <strong>Corporate Housekeeping AMC</strong>{" "}
            for daily uniformed office janitors across Mumbai, Thane, Navi
            Mumbai, and Pune.
          </p>
        </div>
      </section>

      {/* 3. Editorial Services Catalog (Featured Lead Card + Numbered Grid) */}
      <section
        aria-labelledby="all-services-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-primary">
              <span
                className="h-1 w-6 rounded-full bg-brand-primary"
                aria-hidden="true"
              />
              <span>Complete Service Catalog</span>
            </span>
            <h2
              id="all-services-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
            >
              All {services.length} Housekeeping &amp; Deep Cleaning Services
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Every service includes commercial-grade machinery, biodegradable
              solutions, and a dedicated supervisor walkthrough.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-brand-dark sm:text-sm"
          >
            <span>Request Custom Quote</span>
            <FiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {services.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
            No active services found. Add services from{" "}
            <strong className="text-brand-navy">/admin/services</strong> to
            display them here.
          </div>
        ) : (
          <div className="space-y-8">
            {/* Featured Lead Service Card */}
            {featuredService && (
              <article className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50/50 shadow-xs transition-all duration-300 hover:border-brand-primary/50 hover:shadow-xl lg:grid-cols-12">
                <Link
                  href={featuredService.slug}
                  aria-label={`View ${featuredService.title}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-neutral-100 lg:col-span-6 lg:aspect-auto lg:min-h-[340px]"
                >
                  <Image
                    src={featuredService.image}
                    alt={featuredService.imageAlt}
                    width={1200}
                    height={750}
                    quality={85}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand-primary">
                        {featuredService.category}
                      </span>
                      <span className="text-xs font-extrabold tracking-widest text-neutral-400">
                        01 • FEATURED
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-extrabold leading-snug text-brand-navy transition-colors group-hover:text-brand-primary">
                      <Link href={featuredService.slug}>
                        {featuredService.title}
                      </Link>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                      {featuredService.summary}
                    </p>

                    {featuredService.highlights.length > 0 && (
                      <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-neutral-100 pt-5 text-xs font-semibold text-neutral-700 sm:grid-cols-2 sm:text-sm">
                        {featuredService.highlights.slice(0, 4).map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <FiCheckCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-5">
                    <Link
                      href={featuredService.slug}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-brand-dark sm:text-sm"
                    >
                      <span>View Full Checklist</span>
                      <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <Link
                      href="/contact"
                      className="rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-navy hover:bg-brand-navy hover:text-white"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* Remaining Services Numbered Grid */}
            {remainingServices.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {remainingServices.map((service, idx) => {
                  const cardNumber = String(idx + 2).padStart(2, "0");
                  return (
                    <article
                      key={service.id}
                      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/50 hover:shadow-xl"
                    >
                      <div>
                        <Link
                          href={service.slug}
                          aria-label={`View ${service.title}`}
                          className="relative block aspect-[16/10] w-full overflow-hidden bg-neutral-100"
                        >
                          <Image
                            src={service.image}
                            alt={service.imageAlt}
                            width={1200}
                            height={750}
                            quality={85}
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                        </Link>

                        <div className="p-6 pb-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-brand-light px-3 py-1 text-[11px] font-bold text-brand-primary">
                              {service.category}
                            </span>
                            <span className="text-xs font-extrabold text-neutral-400">
                              {cardNumber}
                            </span>
                          </div>

                          <h3 className="mt-3.5 text-lg font-extrabold leading-snug text-brand-navy transition-colors group-hover:text-brand-primary">
                            <Link href={service.slug}>{service.title}</Link>
                          </h3>

                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600">
                            {service.summary}
                          </p>

                          {service.highlights.length > 0 && (
                            <ul className="mt-4 space-y-2 border-t border-neutral-100 pt-4 text-xs font-medium text-neutral-700">
                              {service.highlights.slice(0, 3).map((point) => (
                                <li
                                  key={point}
                                  className="flex items-start gap-2"
                                >
                                  <FiCheckCircle
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary"
                                    aria-hidden="true"
                                  />
                                  <span className="line-clamp-1">{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-neutral-100 px-6 py-4">
                        <Link
                          href={service.slug}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy transition-colors hover:text-brand-primary"
                        >
                          <span>View Checklist</span>
                          <FiArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                        <Link
                          href="/contact"
                          className="rounded-full bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-primary transition-colors hover:bg-brand-primary hover:text-white"
                        >
                          Get Quote
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </section>

      {/* 4. Equipment, Eco-Safe Chemicals & 42-Point Quality Protocol */}
      <section
        aria-labelledby="services-standards-heading"
        className="border-y border-neutral-200 bg-neutral-50 py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiSliders className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Equipment &amp; Safety Standards</span>
              </span>
              <h2
                id="services-standards-heading"
                className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
              >
                How We Deliver Hospital-Grade Hygiene Safely
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                Every booking is backed by industrial machinery, certified
                biodegradable solutions, and a strict supervisor sign-off
                protocol.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-brand-dark sm:text-sm"
            >
              <span>Get Exact Custom Quote</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HYGIENE_STANDARDS.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs transition-all hover:border-brand-primary/50 hover:shadow-md"
              >
                <div>
                  <span className="inline-block rounded-full bg-brand-light px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 text-lg font-extrabold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {item.desc}
                  </p>
                </div>

                <ul className="mt-5 space-y-2 border-t border-neutral-100 pt-4 text-xs font-medium text-neutral-700">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <FiCheckCircle
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Asymmetric Sticky-Left + 2-Column Sectors Grid */}
      <section
        aria-labelledby="services-sectors-heading"
        className="bg-white py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                  What We Serve
                </span>
                <h2
                  id="services-sectors-heading"
                  className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-3xl"
                >
                  Properties &amp; Industries We Serve
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  Surface-specific machinery and trained in-house crews for
                  homes, villas, offices, clinics, and commercial facilities
                  across Mumbai, Thane, Navi Mumbai, and Pune.
                </p>
                <div className="mt-5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-brand-primary sm:text-sm"
                  >
                    <span>Request Site Inspection</span>
                    <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {SECTORS_SERVED.map((sector, idx) => {
                const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
                return (
                  <article
                    key={sector.name}
                    className="group rounded-2xl border border-neutral-200 bg-neutral-50/60 p-5 transition-all hover:-translate-y-0.5 hover:border-brand-primary/50 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand-primary shadow-2xs ring-1 ring-neutral-200/80 transition-colors group-hover:bg-brand-primary group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-extrabold text-neutral-400">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-base font-extrabold text-brand-navy sm:text-lg">
                      {sector.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                      {sector.desc}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Light Connected 4-Step Cleaning Process */}
      <section
        aria-labelledby="services-process-heading"
        className="border-y border-neutral-200 bg-neutral-50 py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                Standardized Workflow
              </span>
              <h2
                id="services-process-heading"
                className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
              >
                How Our 4-Step Cleaning Process Works
              </h2>
            </div>
            <Link
              href="/faq"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary sm:text-sm"
            >
              <span>Pre-Cleaning Checklist</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative mt-10">
            <div
              className="pointer-events-none absolute top-7 right-12 left-12 hidden h-0.5 bg-gradient-to-r from-brand-primary/30 via-brand-primary/60 to-brand-primary/30 lg:block"
              aria-hidden="true"
            />
            <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CLEANING_PROCESS.map((item) => (
                <li
                  key={item.step}
                  className="relative flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-brand-primary/50 hover:shadow-md sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary text-sm font-extrabold text-white shadow-xs">
                        0{item.step}
                      </span>
                      <span className="rounded-full bg-brand-light px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                        Step {item.step}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-brand-navy sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 border-t border-neutral-100 pt-3 text-xs font-bold text-brand-primary">
                    <FiCheckCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Supervisor verified</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 7. Why Choose Us */}
      <section
        aria-labelledby="services-why-heading"
        className="bg-white py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              Trust &amp; Quality Assurance
            </span>
            <h2
              id="services-why-heading"
              className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
            >
              Why 10,000+ Clients Choose {SITE.name}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {WHY_CHOOSE_US.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-neutral-200 border-l-4 border-l-brand-primary bg-neutral-50/50 p-5 transition-all hover:bg-white hover:shadow-md sm:p-6"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-light text-brand-primary">
                    <FiCheckCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-extrabold text-brand-navy sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Verified Customer Reviews */}
      <section
        aria-labelledby="services-reviews-heading"
        className="border-t border-neutral-200 bg-neutral-50 py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                Verified Client Reviews
              </span>
              <h2
                id="services-reviews-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
              >
                What Our Customers Say About Our Services
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-primary px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-brand-dark sm:text-sm"
            >
              <span>Book Your Cleaning</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((review, idx) => (
              <article
                key={review.name}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex gap-0.5 text-amber-500"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FiStar key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-bold text-brand-primary">
                      <FiCheckCircle className="h-3 w-3" aria-hidden="true" />
                      Verified
                    </span>
                  </div>
                  <blockquote className="mt-3.5 text-sm leading-relaxed text-neutral-700">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-5 border-t border-neutral-100 pt-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white ${
                        AVATAR_BG[idx % AVATAR_BG.length]
                      }`}
                    >
                      {review.name.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="text-sm font-extrabold text-brand-navy">
                        {review.name}
                      </p>
                      <p className="text-xs font-medium text-neutral-500">
                        {review.location}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 inline-block rounded-md bg-neutral-50 px-2.5 py-1 text-[11px] font-bold text-brand-primary ring-1 ring-neutral-200/80">
                    Service: {review.service}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Split Local SEO Coverage Network */}
      <section
        aria-labelledby="services-areas-heading"
        className="border-y border-neutral-200 bg-white py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Local Service Network</span>
              </span>
              <h2
                id="services-areas-heading"
                className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
              >
                Available Across Mumbai, Thane, Navi Mumbai &amp; Pune
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                Select your area for same-day local dispatch with zero extra
                travel surcharge.
              </p>
              <Link
                href="/locations"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-primary hover:text-brand-dark sm:text-sm"
              >
                <span>Explore All Locations</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                {SERVICE_AREAS.map((area) => (
                  <li key={area.href}>
                    <Link
                      href={area.href}
                      className="group flex items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-neutral-50/70 px-4 py-3 text-xs font-bold text-brand-navy transition-all hover:border-brand-primary hover:bg-brand-light/40 hover:text-brand-primary sm:text-sm"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <FiMapPin
                          className="h-3.5 w-3.5 shrink-0 text-brand-primary"
                          aria-hidden="true"
                        />
                        <span className="truncate">{area.name}</span>
                      </span>
                      <FiArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-neutral-400 group-hover:text-brand-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Numbered 2-Column Service FAQs */}
      <section
        aria-labelledby="services-faq-heading"
        className="bg-neutral-50 py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiHelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Service FAQs</span>
              </span>
              <h2
                id="services-faq-heading"
                className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
              >
                Frequently Asked Questions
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

          <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            <div className="space-y-3.5">
              <h3 className="border-b-2 border-brand-primary pb-2 text-base font-extrabold text-brand-navy sm:text-lg">
                Home Deep Cleaning &amp; Booking
              </h3>
              {col1Faqs.map((faq, idx) => (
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
              <h3 className="border-b-2 border-brand-navy pb-2 text-base font-extrabold text-brand-navy sm:text-lg">
                Safety, Equipment &amp; Corporate AMC
              </h3>
              {col2Faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-neutral-200 border-l-4 border-l-neutral-300 bg-white p-5 transition-all open:border-l-brand-primary open:shadow-md"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-brand-navy sm:text-base">
                    <span className="flex items-start gap-2.5">
                      <span className="mt-0.5 text-xs font-extrabold text-brand-primary">
                        {String(col1Faqs.length + idx + 1).padStart(2, "0")}.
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

      {/* 11. Light Emerald-Tinted Custom Consultation CTA */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-brand-primary/25 bg-brand-light/60 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary shadow-2xs">
                <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Custom Residential &amp; Corporate Packages</span>
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-brand-navy sm:text-3xl">
                Need a Custom Cleaning Plan or Monthly Office AMC?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                Call our Mumbai operations supervisor for bungalows,
                post-renovation sites, housing societies, or tailored corporate
                housekeeping contracts.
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