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
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";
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
  metaTitle: string;
  metaDescription: string;
  heroSummary: string;
  quickAnswer: string;
  startingPrice: string;
  image: string;
  imageAlt: string;
  inclusions: string[];
  exclusions: string[];
  pricing: { option: string; duration: string; price: string }[];
  faqs: { question: string; answer: string }[];
}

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

  if (!dbDoc) return null;

  const existing = getServiceBySlug(cleanSlug);
  const dbHighlights = Array.isArray(dbDoc.highlights) ? dbDoc.highlights : [];
  const priceText = dbDoc.price || "Starts ₹999";

  return {
    slug: cleanSlug,
    title: `${dbDoc.title} in Mumbai, Thane & Navi Mumbai`,
    shortTitle: dbDoc.title,
    metaTitle: `${dbDoc.title} in Mumbai | ${SITE.name}`,
    metaDescription: `${dbDoc.summary} Book police-verified in-house crew across Mumbai, Thane, Navi Mumbai & Pune. ${priceText}.`,
    heroSummary: dbDoc.summary,
    quickAnswer:
      existing?.quickAnswer ||
      `${SITE.name}'s ${dbDoc.title.toLowerCase()} includes commercial-grade machinery, eco-friendly non-toxic chemicals, and police-verified in-house cleaners across Mumbai, Thane, Navi Mumbai, and Pune. ${dbDoc.summary}`,
    startingPrice: priceText.replace(/^Starts\s*/i, ""),
    image: dbDoc.image || "/service1.png",
    imageAlt: dbDoc.imageAlt || `${dbDoc.title} by ${SITE.name} Mumbai`,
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
    pricing: existing?.pricing || [
      {
        option: `Standard ${dbDoc.title}`,
        duration: "2–4 Hours",
        price: priceText,
      },
      {
        option: "Deep Combo Package (2 BHK / Medium)",
        duration: "4–6 Hours",
        price: "Custom Quote",
      },
      {
        option: "Large Property / Commercial Site",
        duration: "6–8 Hours",
        price: "On Inspection",
      },
    ],
    faqs: existing?.faqs || [
      {
        question: `What is included in ${dbDoc.title}?`,
        answer: `${dbDoc.summary} Our team brings all commercial machines, microfiber tools, and eco-safe chemicals.`,
      },
      {
        question: `How much does ${dbDoc.title} cost in Mumbai?`,
        answer: `Pricing for ${dbDoc.title} ${priceText.toLowerCase()}, depending on property size and condition. Final rates are confirmed upfront with zero hidden charges.`,
      },
      {
        question: "Are the cleaning chemicals safe for kids and pets?",
        answer:
          "Yes. We use low-VOC, non-acidic, biodegradable solutions that leave zero harsh fumes and are completely safe for children, seniors, and pets.",
      },
      {
        question: "Do you offer same-day or weekend slots?",
        answer:
          "Yes, 24housekeeping operates 7 days a week across Mumbai, Thane, Navi Mumbai, and Pune with same-day and weekend availability.",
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
    .slice(0, 5);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    image: service.image.startsWith("http")
      ? service.image
      : `${SITE.domain}${service.image}`,
    provider: {
      "@type": "LocalBusiness",
      name: SITE.name,
      telephone: SITE.phone,
      url: SITE.domain,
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
          __html: JSON.stringify([serviceSchema, breadcrumbSchema, faqSchema]),
        }}
      />

      {/* 1. Split Hero Banner */}
      <section
        aria-labelledby="service-detail-heading"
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
            <Link
              href="/services"
              className="hover:text-brand-primary transition-colors"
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
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/30 bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-navy">
                <FiStar
                  className="h-3.5 w-3.5 fill-brand-accent text-brand-accent"
                  aria-hidden="true"
                />
                <span>4.9/5 Rated • Starts {service.startingPrice}</span>
              </div>

              <h1
                id="service-detail-heading"
                className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl lg:leading-[1.15]"
              >
                {service.title}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
                {service.heroSummary}
              </p>

              <ul className="mt-5 grid grid-cols-1 gap-2 text-sm font-medium text-neutral-800 sm:grid-cols-2">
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
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-brand-dark transition-colors"
                >
                  <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>Book Now: {SITE.phone}</span>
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
                  <span>Get WhatsApp Quote</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 shadow-lg">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    priority
                    unoptimized={service.image.startsWith("http")}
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
                    Verified In-House Crew
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <FiClock
                      className="h-3.5 w-3.5 text-brand-sky"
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

      {/* 2. Main Content + Sticky Sidebar */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          {/* AEO Quick Overview */}
          <section className="rounded-2xl border border-brand-navy/15 border-l-4 border-l-brand-navy bg-brand-sky-light/60 p-6 sm:p-7">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">
              Quick Overview
            </p>
            <h2 className="mt-1.5 text-xl font-extrabold text-brand-navy">
              What You Get with {service.shortTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-700 sm:text-base">
              {service.quickAnswer}
            </p>
          </section>

          {/* Inclusions & Exclusions */}
          <section>
            <h2 className="text-2xl font-extrabold text-brand-navy">
              Detailed Checklist: What&apos;s Included
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.inclusions.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-neutral-200 bg-white p-4 text-sm font-medium text-neutral-800 shadow-xs"
                >
                  <FiCheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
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

          {/* Pricing Table */}
          <section>
            <h2 className="text-2xl font-extrabold text-brand-navy">
              {service.shortTitle} Charges in Mumbai
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600">
              Upfront, transparent rates with commercial machines and eco-safe
              chemicals included.
            </p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-brand-navy/15 bg-white shadow-xs">
              <table className="w-full text-left text-sm">
                <thead className="bg-brand-navy text-white">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 font-bold">
                      Package
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-bold">
                      Est. Duration
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-bold">
                      Estimated Price
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-neutral-700">
                  {service.pricing.map((row) => (
                    <tr
                      key={row.option}
                      className="odd:bg-white even:bg-neutral-50/70 hover:bg-brand-light/40"
                    >
                      <td className="px-5 py-3.5 font-bold text-brand-navy">
                        {row.option}
                      </td>
                      <td className="px-5 py-3.5">{row.duration}</td>
                      <td className="px-5 py-3.5 font-extrabold text-brand-primary">
                        {row.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4-Step Process */}
          <section>
            <h2 className="text-2xl font-extrabold text-brand-navy">
              How Our 4-Step Cleaning Process Works
            </h2>
            <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CLEANING_PROCESS.map((step) => (
                <li
                  key={step.step}
                  className="rounded-xl border border-neutral-200 border-l-4 border-l-brand-primary bg-white p-5 shadow-xs"
                >
                  <span className="text-xs font-extrabold uppercase tracking-wider text-brand-primary">
                    Step {step.step}
                  </span>
                  <h3 className="mt-1 text-base font-extrabold text-brand-navy">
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
          <section>
            <h2 className="text-2xl font-extrabold text-brand-navy">
              Why Choose {SITE.name} for {service.shortTitle}?
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-neutral-200 bg-brand-sky-light/40 p-5"
                >
                  <h3 className="text-sm font-extrabold text-brand-navy sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Verified Reviews */}
          <section>
            <h2 className="text-2xl font-extrabold text-brand-navy">
              Verified Customer Reviews
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {TESTIMONIALS.slice(0, 2).map((review) => (
                <article
                  key={review.name}
                  className="rounded-xl border border-neutral-200 bg-white p-5 shadow-xs"
                >
                  <div
                    className="flex gap-1 text-brand-accent"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-bold text-brand-navy">
                    {review.name} •{" "}
                    <span className="font-medium text-neutral-500">
                      {review.location}
                    </span>
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Service FAQs */}
          <section>
            <h2 className="text-2xl font-extrabold text-brand-navy">
              Frequently Asked Questions
            </h2>
            <div className="mt-5 space-y-3">
              {activeFaqs.map((faq) => (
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
          </section>

          {/* Local Areas Internal Links */}
          <section className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <h2 className="text-lg font-extrabold text-brand-navy">
              {service.shortTitle} Available Across Mumbai &amp; Pune
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {SERVICE_AREAS.map((area) => (
                <li key={area.href}>
                  <Link
                    href={area.href}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-xs font-bold text-brand-navy hover:border-brand-primary hover:text-brand-primary transition-colors"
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

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-28 space-y-6">
            <div className="overflow-hidden rounded-2xl border border-brand-navy/15 bg-white shadow-md">
              <div className="bg-brand-navy px-6 py-4 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                  Instant Booking
                </p>
                <h2 className="mt-1 text-xl font-extrabold">
                  Book {service.shortTitle}
                </h2>
              </div>

              <div className="p-6">
                <p className="text-sm text-neutral-600">
                  Starting at{" "}
                  <strong className="text-base font-extrabold text-brand-primary">
                    {service.startingPrice}
                  </strong>
                  . Same-day slots available across Mumbai, Thane, Navi Mumbai
                  &amp; Pune.
                </p>

                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={`tel:+${SITE.phoneRaw}`}
                    className="flex items-center justify-center gap-2 rounded-lg bg-brand-primary py-3 text-sm font-bold text-white shadow-xs hover:bg-brand-dark transition-colors"
                  >
                    <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                    <span>Call {SITE.phone}</span>
                  </a>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-lg border-2 border-brand-navy py-2.5 text-sm font-bold text-brand-navy hover:bg-brand-navy hover:text-white transition-colors"
                  >
                    <FaWhatsapp
                      className="h-4 w-4 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span>WhatsApp Quote</span>
                  </a>
                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 rounded-lg bg-brand-sky-light py-3 text-sm font-bold text-brand-navy hover:bg-brand-light hover:text-brand-primary transition-colors"
                  >
                    <FiCalendar className="h-4 w-4" aria-hidden="true" />
                    <span>Request Callback</span>
                  </Link>
                </div>
              </div>
            </div>

            {relatedServices.length > 0 && (
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
                <h3 className="text-base font-extrabold text-brand-navy">
                  Related Cleaning Services
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {relatedServices.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        href={rel.slug}
                        className="flex items-center justify-between rounded-lg border border-neutral-100 px-3 py-2.5 font-semibold text-neutral-700 hover:border-brand-primary/40 hover:bg-brand-light/40 hover:text-brand-navy transition-colors"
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