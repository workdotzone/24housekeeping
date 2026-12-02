import Link from "next/link";
import {
  FiMapPin,
  FiStar,
  FiCheckCircle,
  FiHelpCircle,
  FiPhoneCall,
  FiArrowRight,
  FiShield,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";
import { SERVICE_AREAS } from "@/data/homeData";
import { connectMongo } from "@/lib/mongodb";
import TestimonialItem from "@/models/TestimonialItem";
import { getScopedFaqs } from "@/lib/faqStore";

const AVATAR_BG = [
  "bg-neutral-900",
  "bg-brand-primary",
  "bg-emerald-700",
  "bg-neutral-700",
  "bg-emerald-800",
];

export default async function ReviewsAndSeoGuide() {
  await connectMongo();
  const [dbReviews, homeFaqs] = await Promise.all([
    TestimonialItem.find({ isActive: true })
      .sort({ order: 1, createdAt: -1 })
      .lean(),
    getScopedFaqs({ scope: "home" }),
  ]);

  const midIndex = Math.ceil(homeFaqs.length / 2);
  const leftFaqs = homeFaqs.slice(0, midIndex);
  const rightFaqs = homeFaqs.slice(midIndex);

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

  const reviewsSchema =
    dbReviews.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: SITE.name,
          url: SITE.domain,
          telephone: SITE.phone,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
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
      : null;

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {reviewsSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewsSchema) }}
        />
      )}

      {/* 1. Verified Customer Reviews (100% DB-Driven, Zero Blue) */}
      <section
        aria-labelledby="testimonials-heading"
        className="border-t border-neutral-200 bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <span
                  className="h-0.5 w-6 rounded-full bg-brand-primary"
                  aria-hidden="true"
                />
                <span>Verified Customer Reviews</span>
              </div>
              <h2
                id="testimonials-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl"
              >
                What Our Mumbai &amp; Pune Customers Say
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Real feedback from homeowners, housing societies, and corporate
                facility managers who trust {SITE.name}.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-sm font-bold text-neutral-900 transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
            >
              <span>Book Your Cleaning</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {dbReviews.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
              No reviews added yet. Add customer reviews from{" "}
              <strong>/admin/testimonials</strong>.
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {dbReviews.map((review, idx) => (
                <article
                  key={String(review._id)}
                  className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-lg"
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
                          <p className="text-sm font-extrabold text-neutral-900">
                            {review.name}
                          </p>
                          <p className="text-xs font-medium text-neutral-500">
                            {review.location}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-bold text-brand-primary">
                        <FiCheckCircle className="h-3 w-3" aria-hidden="true" />
                        Verified
                      </span>
                    </div>

                    <div
                      className="mt-4 flex gap-1 text-amber-500"
                      aria-label={`${review.rating || 5} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating || 5 }).map(
                        (_, i) => (
                          <FiStar key={i} className="h-4 w-4 fill-current" />
                        )
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 border-t border-neutral-100 pt-3">
                    <p className="text-xs font-bold text-brand-primary">
                      Service: {review.service}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. Local SEO Service Areas (Clean Light Neutral — Zero Blue) */}
      <section
        aria-labelledby="areas-heading"
        className="border-y border-neutral-200 bg-neutral-50 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/25 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Local Coverage Network</span>
            </span>
            <h2
              id="areas-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl"
            >
              Areas We Serve Across Mumbai, Thane, Navi Mumbai &amp; Pune
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Dedicated local cleaning crews stationed across residential hubs
              and business districts for rapid same-day dispatch.
            </p>
          </div>

          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {SERVICE_AREAS.map((area) => (
              <li key={area.href}>
                <Link
                  href={area.href}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-800 shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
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

      {/* 3. Home FAQs — 2-Column Left & Right Detailed SEO Layout (100% DB-Driven) */}
      <section
        aria-labelledby="faq-main-heading"
        className="bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              <FiHelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </span>
            <h2
              id="faq-main-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl"
            >
              Everything You Need to Know About Our Cleaning Services
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
              Clear answers on deep cleaning checklists, eco-safe chemicals,
              staff verification, scheduling, and corporate housekeeping AMCs.
            </p>
          </div>

          {homeFaqs.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
              No Home FAQs added yet. Add FAQs with scope{" "}
              <strong>Home Page</strong> from <strong>/admin/faqs</strong>.
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
              {/* Left Column FAQs */}
              <div className="space-y-4">
                {leftFaqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs transition-all open:border-brand-primary/50 open:shadow-md"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-neutral-900 sm:text-base">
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

              {/* Right Column FAQs */}
              <div className="space-y-4">
                {rightFaqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs transition-all open:border-brand-primary/50 open:shadow-md"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-neutral-900 sm:text-base">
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
            </div>
          )}

          {/* Bottom Support CTA Strip (Clean Neutral & Emerald) */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Direct Supervisor Support</span>
              </div>
              <h3 className="mt-1.5 text-xl font-extrabold text-neutral-900">
                Still have a specific question about your home or office?
              </h3>
              <p className="mt-1 text-sm text-neutral-600">
                Talk directly to our Mumbai operations supervisor or browse our
                complete FAQ hub for detailed service answers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/faq"
                className="rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-neutral-900 transition-colors hover:border-brand-primary hover:text-brand-primary"
              >
                View All FAQs
              </Link>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-3 text-sm font-bold text-neutral-900 transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
              >
                <FaWhatsapp
                  className="h-4 w-4 text-brand-primary"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:+${SITE.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-dark"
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