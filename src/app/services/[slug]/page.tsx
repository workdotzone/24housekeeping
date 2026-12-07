import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiCheckCircle,
  FiXCircle,
  FiPhoneCall,
  FiArrowRight,
  FiStar,
  FiShield,
  FiClock,
  FiMapPin,
  FiCalendar,
  FiAward,
  FiSliders,
  FiHelpCircle,
} from "react-icons/fi";
import { FaWhatsapp, FaLeaf } from "react-icons/fa";
import { LOCAL_BUSINESS_DETAILS, SITE } from "@/config/site";
import { connectMongo } from "@/lib/mongodb";
import ServiceItem from "@/models/ServiceItem";
import { getServiceBySlug } from "@/data/servicesData";
import {
  CLEANING_PROCESS,
  WHY_CHOOSE_US,
  TESTIMONIALS,
  SERVICE_AREAS,
} from "@/data/homeData";
import { getScopedFaqs } from "@/lib/faqStore";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

interface ResolvedService {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  metaTitle: string;
  metaDescription: string;
  heroSummary: string;
  quickAnswer: string;
  image: string;
  imageAlt: string;
  inclusions: string[];
  exclusions: string[];
  faqs: { question: string; answer: string }[];
}

const SERVICE_STANDARDS = [
  {
    tag: "Mechanized Precision",
    title: "Commercial-Grade Machinery",
    desc: "Single-disc floor scrubbers, wet-and-dry HEPA vacuum extractors, and high-temperature steam sanitizers for deep hygiene.",
  },
  {
    tag: "Family & Pet Safe",
    title: "Eco-Friendly Non-Toxic Agents",
    desc: "pH-neutral, low-VOC biodegradable solutions that eliminate 99.9% of surface bacteria without acid burns or harsh fumes.",
  },
  {
    tag: "Quality Guarantee",
    title: "42-Point Supervisor Walkthrough",
    desc: "Room-by-room supervisor audit before handover, backed by our 100% on-spot re-clean satisfaction guarantee.",
  },
];

function normalizeSlug(raw: string): string {
  return raw.replace(/^\/services\//, "").replace(/^\/+/, "");
}

async function resolveService(slug: string): Promise<ResolvedService | null> {
  const cleanSlug = normalizeSlug(slug);
  await connectMongo();

  const dbDoc = await ServiceItem.findOne({
    isActive: true,
    $or: [{ slug: cleanSlug }, { slug: `/services/${cleanSlug}` }],
  }).lean();

  const existing = getServiceBySlug(cleanSlug);
  if (!dbDoc) {
    if (!existing) return null;

    return {
      slug: cleanSlug,
      title: existing.title,
      shortTitle: existing.shortTitle,
      category: existing.category || "Residential & Commercial",
      metaTitle: existing.metaTitle,
      metaDescription: existing.metaDescription,
      heroSummary: existing.heroSummary,
      quickAnswer: existing.quickAnswer,
      image: "/service1.png",
      imageAlt: `${existing.shortTitle} by ${SITE.name} in Mumbai`,
      inclusions: existing.inclusions,
      exclusions: existing.exclusions,
      faqs: existing.faqs,
    };
  }

  const dbHighlights = Array.isArray(dbDoc.highlights) ? dbDoc.highlights : [];

  return {
    slug: cleanSlug,
    title: `${dbDoc.title} in Mumbai, Thane, Navi Mumbai & Pune`,
    shortTitle: dbDoc.title,
    category: dbDoc.category || "Residential & Commercial",
    metaTitle: `${dbDoc.title} in Mumbai, Thane & Pune | ${SITE.name}`,
    metaDescription: `${dbDoc.summary} Book police-verified in-house cleaning crew with commercial machinery & eco-safe chemicals across Mumbai, Thane, Navi Mumbai & Pune.`,
    heroSummary: dbDoc.summary,
    quickAnswer:
      existing?.quickAnswer ||
      `${SITE.name}'s ${dbDoc.title.toLowerCase()} includes commercial-grade machinery, eco-friendly non-toxic chemicals, and police-verified in-house cleaners across Mumbai, Thane, Navi Mumbai, and Pune. ${dbDoc.summary}`,
    image: dbDoc.image || "/service1.png",
    imageAlt: dbDoc.imageAlt || `${dbDoc.title} by ${SITE.name} in Mumbai`,
    inclusions:
      dbHighlights.length > 0
        ? [
            ...dbHighlights,
            "Commercial-grade scrubbing and HEPA vacuum equipment",
            "100% biodegradable, child- and pet-safe cleaning agents",
            "Supervisor room-by-room quality inspection before checkout",
          ]
        : existing?.inclusions || [
            "Commercial-grade scrubbing and HEPA vacuum equipment",
            "100% biodegradable, child- and pet-safe cleaning agents",
            "Supervisor room-by-room quality inspection before checkout",
          ],
    exclusions: existing?.exclusions || [
      "Heavy structural repairs, plumbing, or electrical fixture work",
      "Moving heavy loaded almirahs or fragile antiques without supervision",
      "Permanent chemical burns or deeply etched stone damage",
    ],
    faqs: existing?.faqs || [
      {
        question: `What is included in ${dbDoc.title}?`,
        answer: `${dbDoc.summary} Our team brings all commercial machines, microfiber tools, and eco-safe chemicals.`,
      },
      {
        question: `How can I get an exact estimate for ${dbDoc.title}?`,
        answer: `Share your property size and cleaning requirements via call or WhatsApp. Our supervisor provides an upfront, transparent custom quote with zero hidden charges.`,
      },
      {
        question: "Are the cleaning chemicals safe for kids and pets?",
        answer:
          "Yes. We use low-VOC, non-acidic, biodegradable solutions that leave zero harsh fumes and are completely safe for children, seniors, and pets.",
      },
      {
        question: "Do you offer same-day or weekend slots?",
        answer: `Yes, ${SITE.name} operates 7 days a week across Mumbai, Thane, Navi Mumbai, and Pune with same-day and weekend availability.`,
      },
    ],
  };
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await resolveService(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `${SITE.domain}/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${SITE.domain}/services/${service.slug}`,
      type: "website",
      images: [
        {
          url: service.image.startsWith("http")
            ? service.image
            : `${SITE.domain}${service.image}`,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await resolveService(slug);
  if (!service) notFound();

  const [scopedFaqs, allDbServices] = await Promise.all([
    getScopedFaqs({
      scope: "service",
      slug: service.slug,
    }),
    ServiceItem.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 })
      .lean(),
  ]);

  const activeFaqs = scopedFaqs.length > 0 ? scopedFaqs : service.faqs;

  const relatedServices = allDbServices
    .map((s) => ({
      title: s.title,
      slug: s.slug.startsWith("/services/") ? s.slug : `/services/${s.slug}`,
      cleanSlug: normalizeSlug(s.slug),
    }))
    .filter((s) => s.cleanSlug !== service.slug)
    .slice(0, 6);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.shortTitle,
    description: service.metaDescription,
    url: `${SITE.domain}/services/${service.slug}`,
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
    areaServed: SITE.serviceAreas,
  };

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
      {
        "@type": "ListItem",
        position: 3,
        name: service.shortTitle,
        item: `${SITE.domain}/services/${service.slug}`,
      },
    ],
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How ${SITE.name} Performs ${service.shortTitle}`,
    description: `Step-by-step mechanized ${service.shortTitle.toLowerCase()} workflow by ${SITE.name}.`,
    step: CLEANING_PROCESS.map((item, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: item.title,
      text: item.desc,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: activeFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            serviceSchema,
            breadcrumbSchema,
            howToSchema,
            faqSchema,
          ]),
        }}
      />

      {/* 1. Light Editorial Split Hero */}
      <section
        aria-labelledby="service-detail-heading"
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
            <Link
              href="/services"
              className="transition-colors hover:text-brand-primary"
            >
              Services
            </Link>
            <span className="mx-2 text-neutral-400">/</span>
            <span className="font-bold text-brand-navy">
              {service.shortTitle}
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-primary">
                  <FiAward className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{service.category}</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-bold text-brand-navy">
                  <FiStar
                    className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                  <span>4.9/5 Rated Service</span>
                </span>
              </div>

              <h1
                id="service-detail-heading"
                className="mt-4 border-l-4 border-brand-primary pl-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-brand-navy sm:text-4xl lg:text-[42px]"
              >
                {service.title}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {service.heroSummary}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 text-xs font-semibold text-neutral-800 sm:grid-cols-2 sm:text-sm">
                <li className="flex items-center gap-2">
                  <FiCheckCircle
                    className="h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>Police-verified in-house staff</span>
                </li>
                <li className="flex items-center gap-2">
                  <FiCheckCircle
                    className="h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>All machines &amp; eco chemicals</span>
                </li>
                <li className="flex items-center gap-2">
                  <FiCheckCircle
                    className="h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>Same-day &amp; weekend slots</span>
                </li>
                <li className="flex items-center gap-2">
                  <FiCheckCircle
                    className="h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>100% on-spot re-clean promise</span>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`tel:+${SITE.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-dark"
                >
                  <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>Book Now: {SITE.phone}</span>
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

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 p-2.5 shadow-lg">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-neutral-100">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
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
                    15-Min Callback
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
      </section>

      {/* 2. Main Editorial Content + Sticky Sidebar */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          {/* AEO Quick Overview */}
          <section
            id="overview"
            className="scroll-mt-28 rounded-2xl border border-brand-primary/25 border-l-4 border-l-brand-primary bg-brand-light/50 p-6 sm:p-7"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">
              Quick Service Overview
            </p>
            <h2 className="mt-1.5 text-xl font-extrabold text-brand-navy sm:text-2xl">
              What You Get with {service.shortTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-700 sm:text-base">
              {service.quickAnswer}
            </p>
          </section>

          {/* Detailed Inclusions & Exclusions */}
          <section id="checklist" className="scroll-mt-28">
            <div className="border-b border-neutral-200 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                Room-by-Room Scope
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                Detailed Checklist: What&apos;s Included
              </h2>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.inclusions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-neutral-200 bg-white p-4 text-sm font-medium text-neutral-800 shadow-2xs"
                >
                  <FiCheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
              <h3 className="text-base font-extrabold text-brand-navy">
                What&apos;s Not Included (For Complete Transparency)
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                {service.exclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <FiXCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Equipment, Eco-Safe Chemicals & Quality Protocol (Replaces Static Pricing) */}
          <section id="standards" className="scroll-mt-28">
            <div className="border-b border-neutral-200 pb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiSliders className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Equipment &amp; Safety Standards</span>
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                How We Deliver {service.shortTitle} Safely
              </h2>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {SERVICE_STANDARDS.map((std) => (
                <article
                  key={std.title}
                  className="rounded-2xl border border-neutral-200 bg-neutral-50/60 p-5 transition-all hover:border-brand-primary/50 hover:bg-white hover:shadow-sm"
                >
                  <span className="inline-block rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-brand-primary">
                    {std.tag}
                  </span>
                  <h3 className="mt-3 text-base font-extrabold text-brand-navy">
                    {std.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                    {std.desc}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* 4-Step Process */}
          <section id="process" className="scroll-mt-28">
            <div className="border-b border-neutral-200 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                Standardized Workflow
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                How Our 4-Step Cleaning Process Works
              </h2>
            </div>

            <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CLEANING_PROCESS.map((step) => (
                <li
                  key={step.step}
                  className="rounded-2xl border border-neutral-200 border-l-4 border-l-brand-primary bg-white p-5 shadow-2xs"
                >
                  <span className="inline-flex items-center rounded-md bg-brand-light px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider text-brand-primary">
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

          {/* Why Choose Us */}
          <section id="why-us" className="scroll-mt-28">
            <div className="border-b border-neutral-200 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                Trust &amp; Quality
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                Why Choose {SITE.name} for {service.shortTitle}?
              </h2>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-neutral-200 bg-neutral-50/60 p-5"
                >
                  <div className="flex items-start gap-3">
                    <FiCheckCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-extrabold text-brand-navy sm:text-base">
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
          </section>

          {/* Verified Reviews */}
          <section id="reviews" className="scroll-mt-28">
            <div className="border-b border-neutral-200 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                Client Feedback
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                Verified Customer Reviews
              </h2>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {TESTIMONIALS.slice(0, 2).map((review) => (
                <article
                  key={review.name}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs"
                >
                  <div>
                    <div
                      className="flex gap-0.5 text-amber-500"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <FiStar key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <blockquote className="mt-3 text-sm leading-relaxed text-neutral-700">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>
                  <p className="mt-4 border-t border-neutral-100 pt-3 text-xs font-bold text-brand-navy">
                    {review.name} •{" "}
                    <span className="font-medium text-neutral-500">
                      {review.location}
                    </span>
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Numbered Service FAQs */}
          <section id="faqs" className="scroll-mt-28">
            <div className="border-b border-neutral-200 pb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiHelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Service FAQs</span>
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-5 space-y-3">
              {activeFaqs.map((faq, idx) => (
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

          {/* Local Areas Internal Links */}
          <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <h2 className="text-lg font-extrabold text-brand-navy">
              {service.shortTitle} Available Across Mumbai, Thane, Navi Mumbai
              &amp; Pune
            </h2>
            <p className="mt-1 text-xs text-neutral-600 sm:text-sm">
              Dedicated local cleaning crews stationed across every operational
              zone with zero extra travel charges.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SERVICE_AREAS.map((area) => (
                <li key={area.href}>
                  <Link
                    href={area.href}
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light/40 hover:text-brand-primary"
                  >
                    <FiMapPin
                      className="h-3.5 w-3.5 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span>{area.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sticky Sidebar (Light Editorial Style — Zero Blue/Charcoal) */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            {/* Instant Booking Card */}
            <div className="overflow-hidden rounded-3xl border border-brand-primary/25 bg-white shadow-md">
              <div className="border-b border-brand-primary/15 bg-brand-light/70 px-6 py-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-primary shadow-2xs">
                  <FiShield className="h-3 w-3" aria-hidden="true" />
                  <span>15-Min Callback</span>
                </span>
                <h2 className="mt-2.5 text-xl font-extrabold text-brand-navy">
                  Book {service.shortTitle}
                </h2>
                <p className="mt-1 text-xs text-neutral-700">
                  Get a fast, transparent custom estimate for your property.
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

            {/* Related Services Internal SEO Hub */}
            {relatedServices.length > 0 && (
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xs">
                <h3 className="text-base font-extrabold text-brand-navy">
                  Related Cleaning Services
                </h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {relatedServices.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        href={rel.slug}
                        className="flex items-center justify-between rounded-xl border border-neutral-100 bg-neutral-50/70 px-3.5 py-2.5 font-semibold text-neutral-700 transition-colors hover:border-brand-primary/40 hover:bg-brand-light/40 hover:text-brand-navy"
                      >
                        <span>{rel.title}</span>
                        <FiArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-brand-primary"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}