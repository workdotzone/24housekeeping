import type { Metadata } from "next";
import Link from "next/link";
import { FiPhoneCall, FiHelpCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";
import { getScopedFaqs } from "@/lib/faqStore";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Housekeeping & Deep Cleaning FAQs | 24 Housekeeping Mumbai",
  description:
    "Answers on home deep cleaning prices, duration, eco-friendly chemicals, police-verified staff, and corporate housekeeping AMC.",
  alternates: { canonical: `${SITE.domain}/faq` },
};

export default async function FaqPage() {
  const globalFaqs = await getScopedFaqs({ scope: "global" });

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
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <section className="border-b border-neutral-200 bg-white py-12">
        <div className="mx-auto max-w-5xl px-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/30 bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-navy">
            <FiHelpCircle className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
            <span>{globalFaqs.length} Verified Answers</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold text-brand-navy sm:text-4xl">
            Housekeeping &amp; <span className="text-brand-primary">Deep Cleaning FAQs</span>
          </h1>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`tel:+${SITE.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-bold text-white hover:bg-brand-dark"
            >
              <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Call {SITE.phone}</span>
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-brand-navy px-5 py-2.5 text-sm font-bold text-brand-navy hover:bg-brand-navy hover:text-white"
            >
              <FaWhatsapp className="h-4 w-4 text-brand-primary" aria-hidden="true" />
              <span>WhatsApp Help</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        {globalFaqs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-10 text-center text-sm text-neutral-500">
            No FAQs added yet. Add FAQs with scope <strong>Main /faq Page</strong> from{" "}
            <Link href="/admin/faqs" className="font-bold text-brand-primary underline">
              /admin/faqs
            </Link>
            .
          </div>
        ) : (
          <div className="space-y-3">
            {globalFaqs.map((faq) => (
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
      </section>
    </>
  );
}