import Link from "next/link";
import {
  FiMapPin,
  FiStar,
  FiCheckCircle,
  FiHelpCircle,
  FiPhoneCall,
  FiArrowRight,
} from "react-icons/fi";
import { SITE } from "@/config/site";
import { SERVICE_AREAS } from "@/data/homeData";
import { connectMongo } from "@/lib/mongodb";
import TestimonialItem from "@/models/TestimonialItem";
import { getScopedFaqs } from "@/lib/faqStore";

const AVATAR_BG = ["bg-brand-navy", "bg-brand-primary", "bg-brand-sky", "bg-emerald-700", "bg-sky-700"];

export default async function ReviewsAndSeoGuide() {
  await connectMongo();
  const [dbReviews, homeFaqs] = await Promise.all([
    TestimonialItem.find({ isActive: true }).sort({ order: 1, createdAt: -1 }).lean(),
    getScopedFaqs({ scope: "home" }),
  ]);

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

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Testimonials (100% DB-Only) */}
      <section aria-labelledby="testimonials-heading" className="border-t border-neutral-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
                <FiStar className="h-3.5 w-3.5 fill-brand-accent text-brand-accent" aria-hidden="true" />
                <span>Verified Customer Reviews</span>
              </span>
              <h2 id="testimonials-heading" className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
                What Our Mumbai &amp; Pune Customers Say
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-brand-navy/20 bg-brand-sky-light px-4 py-2.5 text-sm font-bold text-brand-navy hover:border-brand-primary hover:text-brand-primary"
            >
              <span>Book Your Cleaning</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {dbReviews.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
              No reviews added yet. Add customer reviews from <strong>/admin/testimonials</strong>.
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {dbReviews.map((review, idx) => (
                <article
                  key={String(review._id)}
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
                          <p className="text-sm font-extrabold text-brand-navy">{review.name}</p>
                          <p className="text-xs font-medium text-neutral-500">{review.location}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-bold text-brand-primary">
                        <FiCheckCircle className="h-3 w-3" aria-hidden="true" />
                        Verified
                      </span>
                    </div>

                    <div className="mt-4 flex gap-1 text-brand-accent">
                      {Array.from({ length: review.rating || 5 }).map((_, i) => (
                        <FiStar key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 border-t border-neutral-100 pt-3">
                    <p className="text-xs font-bold text-brand-sky">Service: {review.service}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Areas We Serve */}
      <section aria-labelledby="areas-heading" className="bg-brand-navy py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2 id="areas-heading" className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Areas We Serve Across Mumbai, Thane, Navi Mumbai &amp; Pune
          </h2>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {SERVICE_AREAS.map((area) => (
              <li key={area.href}>
                <Link
                  href={area.href}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:border-brand-primary hover:bg-brand-primary transition-colors"
                >
                  <FiMapPin className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                  <span>Housekeeping in {area.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Home FAQs (100% DB-Only) */}
      <section aria-labelledby="faq-main-heading" className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              <FiHelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </span>
            <h2 id="faq-main-heading" className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Frequently Asked Questions About Our Cleaning Services
            </h2>
          </div>

          {homeFaqs.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
              No Home FAQs added yet. Add FAQs with scope <strong>Home Page</strong> from <strong>/admin/faqs</strong>.
            </div>
          ) : (
            <div className="mt-10 space-y-3">
              {homeFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-neutral-200 border-l-4 border-l-brand-navy bg-white p-5 shadow-xs open:border-l-brand-primary"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-brand-navy sm:text-base">
                    <span>{faq.question}</span>
                    <span className="text-xl font-bold leading-none text-brand-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          )}

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-brand-navy/15 bg-brand-sky-light p-6 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-base font-extrabold text-brand-navy">
                Still have a specific question about your home or office?
              </p>
              <p className="mt-1 text-sm text-neutral-600">
                Talk directly to our Mumbai supervisor or explore our FAQ hub.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link href="/faq" className="rounded-lg border border-brand-navy/20 bg-white px-4 py-2.5 text-sm font-bold text-brand-navy hover:border-brand-primary">
                View All FAQs
              </Link>
              <a href={`tel:+${SITE.phoneRaw}`} className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark">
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