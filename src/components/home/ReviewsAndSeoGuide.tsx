import Link from "next/link";
import {
  FiMapPin,
  FiStar,
  FiCheckCircle,
  FiHelpCircle,
  FiPhoneCall,
  FiArrowRight,
  FiShield,
  FiClock,
  FiAward,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { LOCAL_BUSINESS_DETAILS, SITE } from "@/config/site";
import { SERVICE_AREAS } from "@/data/homeData";
import { connectMongo } from "@/lib/mongodb";
import TestimonialItem from "@/models/TestimonialItem";
import { getScopedFaqs } from "@/lib/faqStore";

const AVATAR_BG = [
  "bg-brand-primary",
  "bg-brand-navy",
  "bg-emerald-600",
  "bg-teal-700",
  "bg-emerald-700",
];

export default async function ReviewsAndSeoGuide() {
  await connectMongo();
  const [dbReviews, homeFaqs] = await Promise.all([
    TestimonialItem.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 })
      .limit(6)
      .lean(),
    getScopedFaqs({ scope: "home" }),
  ]);

  const midIndex = Math.ceil(homeFaqs.length / 2);
  const leftFaqs = homeFaqs.slice(0, midIndex);
  const rightFaqs = homeFaqs.slice(midIndex);

  const avgRating =
    dbReviews.length > 0
      ? (
          dbReviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) /
          dbReviews.length
        ).toFixed(1)
      : "4.9";

  const faqSchema =
    homeFaqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: homeFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }
      : null;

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
    ...(dbReviews.length > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: avgRating,
            bestRating: "5",
            reviewCount: String(dbReviews.length),
          },
          review: dbReviews.map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.name },
            reviewRating: {
              "@type": "Rating",
              ratingValue: String(r.rating || 5),
              bestRating: "5",
            },
            reviewBody: r.quote,
          })),
        }
      : {}),
  };

  const schemas = [localBusinessSchema, faqSchema].filter(Boolean);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />

      {/* Section 1: Verified Customer Reviews + Live Trust Scorecard */}
      <section
        aria-labelledby="testimonials-heading"
        className="border-t border-neutral-200 bg-white py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-end gap-6 border-b border-neutral-200 pb-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiAward className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verified Client Feedback</span>
              </span>
              <h2
                id="testimonials-heading"
                className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
              >
                Trusted by Homes &amp; Offices Across Mumbai &amp; Pune
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Real reviews from families, housing societies, and corporate
                facility managers who book{" "}
                <strong className="font-bold text-brand-navy">
                  {SITE.name}
                </strong>{" "}
                for mechanized deep cleaning and housekeeping.
              </p>
            </div>

            {/* Compact Light Rating Scorecard */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-primary/20 bg-brand-light/50 px-5 py-4 lg:col-span-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-lg font-extrabold text-brand-navy shadow-2xs ring-1 ring-brand-primary/20">
                  {avgRating}
                </div>
                <div>
                  <div
                    className="flex gap-0.5 text-amber-500"
                    aria-label={`${avgRating} out of 5 average rating`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-0.5 text-xs font-bold text-brand-navy">
                    100% Verified Service Reviews
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-4 py-2 text-xs font-bold text-white shadow-2xs transition-colors hover:bg-brand-dark"
              >
                <span>Book Slot</span>
                <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {dbReviews.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
              No reviews added yet. Add customer reviews from{" "}
              <strong className="text-brand-navy">/admin/testimonials</strong>.
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {dbReviews.map((review, idx) => (
                <article
                  key={String(review._id)}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50/50 p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary/50 hover:bg-white hover:shadow-md sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex gap-0.5 text-amber-500"
                        aria-label={`${review.rating || 5} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating || 5 }).map(
                          (_, i) => (
                            <FiStar key={i} className="h-4 w-4 fill-current" />
                          )
                        )}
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

                  <div className="mt-5 border-t border-neutral-200/70 pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-white ${
                            AVATAR_BG[idx % AVATAR_BG.length]
                          }`}
                        >
                          {review.name.charAt(0).toUpperCase()}
                        </span>
                        <div>
                          <h3 className="text-sm font-extrabold text-brand-navy">
                            {review.name}
                          </h3>
                          <p className="text-xs font-medium text-neutral-500">
                            {review.location}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 inline-block rounded-md bg-white px-2.5 py-1 text-[11px] font-bold text-brand-primary ring-1 ring-neutral-200/80">
                      Service: {review.service}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 2: Split 12-Column Local SEO Coverage Network */}
      <section
        aria-labelledby="areas-heading"
        className="border-y border-neutral-200 bg-neutral-50 py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Local SEO Context Column */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Local Service Network</span>
              </span>

              <h2
                id="areas-heading"
                className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-brand-navy sm:text-3xl"
              >
                Housekeeping &amp; Deep Cleaning Across Mumbai, Thane, Navi
                Mumbai &amp; Pune
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                Our localized crew hubs ensure on-time doorstep arrival with
                commercial scrubbers, HEPA vacuums, and eco-safe cleaning agents
                — with zero extra conveyance charges across our active zones.
              </p>

              <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold text-brand-navy">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5">
                  <FiClock
                    className="h-3.5 w-3.5 text-brand-primary"
                    aria-hidden="true"
                  />
                  Same-Day Dispatch
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5">
                  <FiShield
                    className="h-3.5 w-3.5 text-brand-primary"
                    aria-hidden="true"
                  />
                  Zero Travel Surcharge
                </span>
              </div>

              <div className="mt-5">
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-xs font-bold text-white shadow-2xs transition-colors hover:bg-brand-primary sm:text-sm"
                >
                  <span>Explore All Service Locations</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Structured Local SEO Links Grid */}
            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                {SERVICE_AREAS.slice(0, 6).map((area) => (
                  <li key={area.href}>
                    <Link
                      href={area.href}
                      className="group flex items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-xs font-bold text-brand-navy shadow-2xs transition-all hover:-translate-y-0.5 hover:border-brand-primary hover:bg-brand-light/40 hover:text-brand-primary sm:text-sm"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <FiMapPin
                          className="h-3.5 w-3.5 shrink-0 text-brand-primary"
                          aria-hidden="true"
                        />
                        <span className="truncate">{area.name}</span>
                      </span>
                      <FiArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-primary"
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

      {/* Section 3: Numbered 2-Column Home FAQs + Light Emerald Support Strip */}
      <section
        aria-labelledby="faq-main-heading"
        className="bg-white py-14 lg:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiHelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Frequently Asked Questions</span>
              </span>
              <h2
                id="faq-main-heading"
                className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
              >
                Housekeeping &amp; Deep Cleaning FAQs
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Clear answers on our room-by-room cleaning checklist, eco-safe
                chemicals, police-verified staff, and corporate housekeeping
                AMCs.
              </p>
            </div>

            <Link
              href="/faq"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary sm:text-sm"
            >
              <span>Visit Full FAQ Center</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {homeFaqs.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
              No Home FAQs added yet. Add FAQs with scope{" "}
              <strong className="text-brand-navy">Home Page</strong> from{" "}
              <strong className="text-brand-navy">/admin/faqs</strong>.
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 items-start gap-5 lg:grid-cols-2 lg:gap-6">
              {/* Left Column FAQs */}
              <div className="space-y-3.5">
                {leftFaqs.map((faq, idx) => (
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

              {/* Right Column FAQs */}
              <div className="space-y-3.5">
                {rightFaqs.map((faq, idx) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-neutral-200 border-l-4 border-l-neutral-300 bg-neutral-50/40 p-5 transition-all open:border-l-brand-primary open:bg-white open:shadow-md"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-brand-navy sm:text-base">
                      <span className="flex items-start gap-2.5">
                        <span className="mt-0.5 text-xs font-extrabold text-brand-primary">
                          {String(midIndex + idx + 1).padStart(2, "0")}.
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
            </div>
          )}

          {/* Light Emerald-Tinted Support CTA Strip (Zero Black/Charcoal) */}
          <div className="mt-10 grid grid-cols-1 items-center gap-6 rounded-3xl border border-brand-primary/25 bg-brand-light/60 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary shadow-2xs">
                <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Direct Supervisor Support</span>
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-brand-navy sm:text-2xl">
                Still have a specific question about your home or office?
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">
                Talk directly to our Mumbai operations supervisor for an instant
                estimate or browse our full FAQ hub for detailed service guides.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <Link
                href="/faq"
                className="rounded-full border border-neutral-300 bg-white px-4 py-3 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:text-brand-primary sm:text-sm"
              >
                All FAQs
              </Link>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-3 text-xs font-bold text-brand-navy transition-colors hover:border-brand-primary hover:text-brand-primary sm:text-sm"
              >
                <FaWhatsapp
                  className="h-4 w-4 text-brand-primary"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-5 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-brand-dark sm:text-sm"
              >
                <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call {SITE.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}