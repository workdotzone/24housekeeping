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
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";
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
    "All Housekeeping & Home Deep Cleaning Services in Mumbai | 24housekeeping",
  description:
    "Explore professional home deep cleaning, corporate housekeeping, sofa shampooing, kitchen degreasing, bathroom descaling & move-in cleaning services in Mumbai, Thane, Navi Mumbai & Pune.",
  alternates: { canonical: `${SITE.domain}/services` },
  openGraph: {
    title:
      "All Housekeeping & Home Deep Cleaning Services in Mumbai | 24housekeeping",
    description:
      "Mechanized home deep cleaning, sofa sanitization & 24/7 corporate housekeeping across Mumbai, Thane, Navi Mumbai & Pune. Eco-safe chemicals & verified in-house crew.",
    url: `${SITE.domain}/services`,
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
  "bg-brand-navy",
  "bg-brand-primary",
  "bg-brand-sky",
  "bg-emerald-700",
  "bg-sky-700",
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
    name: "24housekeeping Cleaning & Facility Services in Mumbai",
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
        },
        areaServed: ["Mumbai", "Thane", "Navi Mumbai", "Pune"],
      },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section
        aria-labelledby="services-hero-heading"
        className="border-b border-neutral-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 lg:pb-16 lg:pt-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 text-xs font-medium text-neutral-600"
          >
            <Link
              href="/"
              className="hover:text-brand-primary transition-colors"
            >
              Home
            </Link>
            <span className="mx-2 text-neutral-400">/</span>
            <span className="font-bold text-brand-navy">Services</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/30 bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-navy">
                <FiStar
                  className="h-3.5 w-3.5 fill-brand-accent text-brand-accent"
                  aria-hidden="true"
                />
                <span>
                  {services.length} Active Cleaning &amp; Facility Services
                </span>
              </div>

              <h1
                id="services-hero-heading"
                className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
              >
                Housekeeping &amp;{" "}
                <span className="text-brand-primary">
                  Deep Cleaning Services
                </span>{" "}
                in Mumbai
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
                From full 1–4 BHK home deep cleaning and sofa shampooing to
                24/7 corporate housekeeping and marble polishing,{" "}
                <strong className="font-semibold text-brand-navy">
                  {SITE.name}
                </strong>{" "}
                delivers mechanized, eco-safe hygiene across{" "}
                <strong className="font-semibold text-brand-navy">
                  Mumbai, Thane, Navi Mumbai, and Pune
                </strong>
                .
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2 text-sm font-medium text-neutral-800 sm:grid-cols-2">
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
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-brand-dark transition-colors"
                >
                  <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE.phone}</span>
                </a>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-brand-navy bg-white px-5 py-3 text-sm font-bold text-brand-navy hover:bg-brand-navy hover:text-white transition-colors"
                >
                  <FaWhatsapp
                    className="h-4 w-4 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Quote</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-lg">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={heroImage}
                    alt={heroImageAlt}
                    fill
                    priority
                    unoptimized={heroImage.startsWith("http")}
                    fetchPriority="high"
                    quality={85}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 bg-brand-sky-light px-4 py-2.5 text-xs font-semibold text-brand-navy">
                  <span className="inline-flex items-center gap-1.5">
                    <FiShield
                      className="h-3.5 w-3.5 text-brand-primary"
                      aria-hidden="true"
                    />
                    100% Eco-Friendly Chemicals
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiClock
                      className="h-3.5 w-3.5 text-brand-sky"
                      aria-hidden="true"
                    />
                    24/7 Service • 15-Min Callback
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

        <div className="border-t border-neutral-200 bg-brand-sky-light">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-4">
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

      <section
        aria-labelledby="services-aeo-heading"
        className="mx-auto max-w-7xl px-4 pt-12 pb-4"
      >
        <div className="rounded-2xl border border-brand-navy/15 border-l-4 border-l-brand-navy bg-brand-sky-light/60 p-6 sm:p-8">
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

      <section
        aria-labelledby="all-services-heading"
        className="mx-auto max-w-7xl px-4 py-12"
      >
        <div className="mb-10 max-w-3xl">
          <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
            Complete Service Catalog
          </span>
          <h2
            id="all-services-heading"
            className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
          >
            All {services.length} Housekeeping &amp; Deep Cleaning Services
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Every service includes commercial-grade machinery, biodegradable
            solutions, and a dedicated supervisor walkthrough.
          </p>
        </div>

        {services.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
            No active services found. Add services from{" "}
            <strong>/admin/services</strong> to display them here.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-brand-primary/50 hover:shadow-lg"
              >
                <figure className="relative aspect-[16/10] w-full overflow-hidden bg-brand-sky-light">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    unoptimized={service.image.startsWith("http")}
                    quality={80}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 flex items-center gap-2">
                    <span className="rounded-md bg-brand-navy/90 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                      {service.category}
                    </span>
                  </div>
                </figure>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="text-lg font-extrabold text-brand-navy group-hover:text-brand-primary transition-colors">
                      <Link href={service.slug}>{service.title}</Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {service.summary}
                    </p>
                    {service.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-neutral-100 pt-3.5 text-xs font-medium text-neutral-700">
                        {service.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <FiCheckCircle
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
                    <Link
                      href={service.slug}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy hover:text-brand-primary transition-colors"
                    >
                      <span>View Checklist</span>
                      <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/contact"
                      className="rounded-lg bg-brand-light px-3 py-1.5 text-xs font-bold text-brand-primary hover:bg-brand-primary hover:text-white transition-colors"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Equipment, Eco-Safe Chemicals & 42-Point Quality Protocol (Replaces Pricing Table) */}
      <section
        aria-labelledby="services-standards-heading"
        className="border-y border-neutral-200 bg-brand-sky-light/60 py-14"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/20 bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiSliders className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Equipment &amp; Safety Standards</span>
              </span>
              <h2
                id="services-standards-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
              >
                How We Deliver Hospital-Grade Hygiene Safely
              </h2>
              <p className="mt-2 text-sm text-neutral-700">
                Every booking is backed by industrial machinery, certified
                biodegradable solutions, and a strict supervisor sign-off
                protocol.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark transition-colors"
            >
              Get Exact Custom Quote
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HYGIENE_STANDARDS.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-brand-navy/15 bg-white p-6 shadow-xs transition-all hover:border-brand-primary/50 hover:shadow-md"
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

      <section
        aria-labelledby="services-sectors-heading"
        className="bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              What We Serve
            </span>
            <h2
              id="services-sectors-heading"
              className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
            >
              Properties &amp; Industries We Serve
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS_SERVED.map((sector, idx) => {
              const Icon = SECTOR_ICONS[idx % SECTOR_ICONS.length];
              return (
                <article
                  key={sector.name}
                  className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs hover:border-brand-primary/50 hover:shadow-md transition-all"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-navy via-brand-sky to-brand-primary"
                    aria-hidden="true"
                  />
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-sky-light text-brand-navy group-hover:bg-brand-primary group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-extrabold text-brand-navy">
                      {sector.name}
                    </h3>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-neutral-600">
                    {sector.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="services-process-heading"
        className="bg-brand-navy py-16 text-white"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              Standardized Workflow
            </span>
            <h2
              id="services-process-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              How Our 4-Step Cleaning Process Works
            </h2>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLEANING_PROCESS.map((item) => (
              <li
                key={item.step}
                className="flex flex-col rounded-2xl border border-white/15 bg-white p-6 text-neutral-900 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary text-base font-extrabold text-white">
                    {item.step}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-sky">
                    Step {item.step}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-brand-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {item.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="services-why-heading"
        className="bg-brand-sky-light/50 py-16"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-brand-primary/20 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              Trust &amp; Quality Assurance
            </span>
            <h2
              id="services-why-heading"
              className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
            >
              Why 10,000+ Clients Choose {SITE.name}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_CHOOSE_US.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-neutral-200 border-l-4 border-l-brand-navy bg-white p-6 shadow-xs hover:border-l-brand-primary transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <FiCheckCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-extrabold text-brand-navy sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="services-reviews-heading"
        className="border-t border-neutral-200 bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4">
          <h2
            id="services-reviews-heading"
            className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
          >
            What Our Customers Say About Our Services
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((review, idx) => (
              <article
                key={review.name}
                className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-neutral-100 pb-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white ${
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
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-bold text-brand-primary">
                      <FiCheckCircle className="h-3 w-3" aria-hidden="true" />
                      Verified
                    </span>
                  </div>

                  <div
                    className="mt-4 flex gap-1 text-brand-accent"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-neutral-100 pt-3">
                  <p className="text-xs font-bold text-brand-sky">
                    Service: {review.service}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="services-areas-heading"
        className="border-y border-neutral-200 bg-brand-sky-light/50 py-14"
      >
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2
            id="services-areas-heading"
            className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
          >
            Available Across Mumbai, Thane, Navi Mumbai &amp; Pune
          </h2>
          <ul className="mt-7 flex flex-wrap justify-center gap-3">
            {SERVICE_AREAS.map((area) => (
              <li key={area.href}>
                <Link
                  href={area.href}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-navy/15 bg-white px-4 py-2.5 text-sm font-semibold text-brand-navy hover:border-brand-primary hover:text-brand-primary transition-colors"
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
        </div>
      </section>

      <section
        aria-labelledby="services-faq-heading"
        className="bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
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

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-3">
              <h3 className="border-b-2 border-brand-primary pb-2 text-lg font-extrabold text-brand-navy">
                Home Deep Cleaning &amp; Booking
              </h3>
              {col1Faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-neutral-200 border-l-4 border-l-brand-navy bg-white p-5 open:border-l-brand-primary"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-brand-navy sm:text-base">
                    <span>{faq.question}</span>
                    <span className="text-xl font-bold leading-none text-brand-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            <div className="space-y-3">
              <h3 className="border-b-2 border-brand-sky pb-2 text-lg font-extrabold text-brand-navy">
                Safety, Equipment &amp; Corporate AMC
              </h3>
              {col2Faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-neutral-200 border-l-4 border-l-brand-navy bg-white p-5 open:border-l-brand-primary"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-brand-navy sm:text-base">
                    <span>{faq.question}</span>
                    <span className="text-xl font-bold leading-none text-brand-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-brand-navy/15 bg-brand-sky-light p-6 shadow-sm sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">
              Custom Residential &amp; Corporate Packages
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-brand-navy">
              Need a Custom Cleaning Plan or Monthly Office AMC?
            </h2>
            <p className="mt-2 text-sm text-neutral-700">
              Call us for bungalows, post-renovation sites, housing societies,
              or tailored corporate housekeeping contracts.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`tel:+${SITE.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3.5 text-sm font-bold text-white shadow-xs hover:bg-brand-dark transition-colors"
            >
              <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Call {SITE.phone}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-navy px-6 py-3.5 text-sm font-bold text-white hover:bg-brand-navy-dark transition-colors"
            >
              <span>Request Free Quote</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}