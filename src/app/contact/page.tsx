import type { Metadata } from "next";
import Link from "next/link";
import {
  FiPhoneCall,
  FiMail,
  FiMapPin,
  FiClock,
  FiShield,
  FiCheckCircle,
  FiStar,
  FiHelpCircle,
  FiArrowRight,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";
import { HOME_STATS, SERVICE_AREAS, CLEANING_PROCESS } from "@/data/homeData";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact 24 Housekeeping | Book Home Deep Cleaning in Mumbai",
  description:
    "Call +91-94533 94533 or book online for 24/7 home deep cleaning and corporate housekeeping in Mumbai, Thane, Navi Mumbai, Palghar & Pune. 15-minute callback guarantee.",
  alternates: { canonical: `${SITE.domain}/contact` },
  openGraph: {
    title: "Contact 24 Housekeeping | Instant Cleaning Quote in Mumbai",
    description:
      "Reach our Dahisar East, Mumbai head office for same-day home deep cleaning, sofa shampooing, and office housekeeping bookings.",
    url: `${SITE.domain}/contact`,
    type: "website",
  },
};

const BOOKING_SCHEDULING_FAQS = [
  {
    question: "How fast will I get a callback after submitting the contact form?",
    answer:
      "Our Mumbai operations desk calls back within 15 minutes during daytime hours, and early morning for late-night requests. For urgent same-day slots, you can also call or WhatsApp us directly 24/7.",
  },
  {
    question: "Can I book same-day or Sunday deep cleaning in Mumbai?",
    answer:
      "Yes, 24 Housekeeping operates 7 days a week including Sundays and public holidays across Mumbai, Thane, Navi Mumbai, and Pune. Same-day morning and afternoon slots are available based on local crew schedules.",
  },
  {
    question: "Can I reschedule or cancel my cleaning appointment?",
    answer:
      "Yes. You can reschedule or cancel free of charge by informing our operations desk at least 4 hours before your scheduled arrival slot.",
  },
  {
    question: "What details should I share for an accurate quote?",
    answer:
      "Share your property size (1/2/3/4 BHK or office sq.ft), furnishing status (occupied or empty), locality, and any add-ons like sofa shampooing, mattress sanitization, or chimney degreasing.",
  },
  {
    question: "Do I need to be home during the entire cleaning session?",
    answer:
      "You only need to be present at the start to hand over access and at the end for our supervisor's room-by-room quality walkthrough. Many Mumbai clients safely leave our police-verified crew in charge while at work.",
  },
  {
    question: "Do I need to provide cleaning machines, ladders, or chemicals?",
    answer:
      "No. Our team brings commercial single-disc scrubbers, HEPA wet-and-dry vacuums, microfiber cloths, scrapers, and eco-friendly chemicals. We only require basic water and electricity access.",
  },
  {
    question: "How far in advance should I book during festivals or weekends?",
    answer:
      "For regular weekdays, 24 hours notice is enough. During Diwali, Ganesh Chaturthi, or peak weekend slots, we recommend booking 2 to 3 days in advance to lock your preferred time.",
  },
];

const PRICING_SAFETY_CORPORATE_FAQS = [
  {
    question: "Is any advance payment required to confirm my booking?",
    answer:
      "No. For standard residential deep cleaning bookings, you pay only after the job is completed and you have inspected every room with our supervisor.",
  },
  {
    question: "Which payment methods do you accept after service completion?",
    answer:
      "We accept UPI (GPay, PhonePe, Paytm), net banking, debit/credit cards, and cash. Proper GST tax invoices are provided for all corporate and housing society bookings.",
  },
  {
    question: "Are there any hidden charges for heavy stains or extra hours?",
    answer:
      "Never. Your exact flat rate is confirmed upfront before our team starts work. Optional add-ons are only charged if you explicitly request them.",
  },
  {
    question: "Are your cleaners police-verified and on company payroll?",
    answer:
      "Yes. 100% of our staff are full-time in-house employees who complete Aadhaar KYC, police background verification, and surface-safety training before entering any client property.",
  },
  {
    question: "What if I am not satisfied with a specific bathroom or corner?",
    answer:
      "Every booking is covered by our 100% Done Right Promise. Point out any missed spot during the final walkthrough (or within 24 hours) and our crew will re-clean it at zero extra cost.",
  },
  {
    question: "Do you offer free site inspections for large villas or offices?",
    answer:
      "Yes. For 4 BHK+ bungalows, post-renovation sites, housing societies, and monthly corporate housekeeping AMCs, we arrange a free on-site inspection across Mumbai, Thane, Navi Mumbai, and Pune.",
  },
  {
    question: "How do I request a monthly corporate housekeeping AMC proposal?",
    answer:
      "Fill out the quote form above with your office area (sq.ft) and required shift timings, or email us directly. Our facility manager will share a customized manpower and consumable proposal within 24 hours.",
  },
];

const ALL_CONTACT_FAQS = [
  ...BOOKING_SCHEDULING_FAQS,
  ...PRICING_SAFETY_CORPORATE_FAQS,
];

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${SITE.name}`,
  url: `${SITE.domain}/contact`,
  mainEntity: {
    "@type": "LocalBusiness",
    name: SITE.name,
    telephone: SITE.phone,
    email: SITE.email,
    url: SITE.domain,
    areaServed: SITE.serviceAreas,
    openingHours: "Mo-Su 00:00-23:59",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.state,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.domain },
    {
      "@type": "ListItem",
      position: 2,
      name: "Contact",
      item: `${SITE.domain}/contact`,
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ALL_CONTACT_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([contactSchema, breadcrumbSchema, faqSchema]),
        }}
      />

      {/* 1. Clean Hero Header */}
      <section
        aria-labelledby="contact-hero-heading"
        className="border-b border-neutral-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-4 pb-10 pt-6 lg:pb-14 lg:pt-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 text-xs font-medium text-neutral-600"
          >
            <Link href="/" className="hover:text-brand-primary transition-colors">
              Home
            </Link>
            <span className="mx-2 text-neutral-400">/</span>
            <span className="font-bold text-brand-navy">Contact Us</span>
          </nav>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/30 bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-navy">
                <FiStar
                  className="h-3.5 w-3.5 fill-brand-accent text-brand-accent"
                  aria-hidden="true"
                />
                <span>24/7 Booking Desk • 15-Minute Callback Guarantee</span>
              </div>

              <h1
                id="contact-hero-heading"
                className="mt-4 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
              >
                Book a Cleaning or{" "}
                <span className="text-brand-primary">Request a Free Quote</span>
              </h1>

              <p className="mt-3.5 text-sm leading-relaxed text-neutral-700 sm:text-base">
                Speak directly with our{" "}
                <strong className="font-semibold text-brand-navy">
                  Mumbai, Thane, Navi Mumbai &amp; Pune
                </strong>{" "}
                operations desk for urgent same-day slots, transparent flat
                rates, or custom corporate housekeeping AMC proposals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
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

          {/* 4 Quick Contact Cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`tel:+${SITE.phoneRaw}`}
              className="group rounded-2xl border border-neutral-200 border-t-4 border-t-brand-primary bg-white p-5 shadow-xs hover:shadow-md transition-all"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                <FiPhoneCall className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-neutral-500">
                24/7 Booking Helpline
              </p>
              <p className="mt-1 text-base font-extrabold text-brand-navy group-hover:text-brand-primary">
                {SITE.phone}
              </p>
              <p className="mt-0.5 text-xs text-neutral-600">
                Alt: {SITE.secondaryPhone}
              </p>
            </a>

            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-neutral-200 border-t-4 border-t-brand-navy bg-white p-5 shadow-xs hover:shadow-md transition-all"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-sky-light text-brand-navy">
                <FaWhatsapp className="h-5 w-5 text-brand-primary" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-neutral-500">
                Instant WhatsApp Quote
              </p>
              <p className="mt-1 text-base font-extrabold text-brand-navy group-hover:text-brand-primary">
                Chat With Supervisor
              </p>
              <p className="mt-0.5 text-xs text-neutral-600">
                Share flat photos for exact rates
              </p>
            </a>

            <a
              href={`mailto:${SITE.email}`}
              className="group rounded-2xl border border-neutral-200 border-t-4 border-t-brand-sky bg-white p-5 shadow-xs hover:shadow-md transition-all"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-sky-light text-brand-sky">
                <FiMail className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-neutral-500">
                Corporate &amp; Support Email
              </p>
              <p className="mt-1 truncate text-base font-extrabold text-brand-navy group-hover:text-brand-primary">
                {SITE.email}
              </p>
              <p className="mt-0.5 text-xs text-neutral-600">
                AMC quotes &amp; GST billing
              </p>
            </a>

            <div className="rounded-2xl border border-neutral-200 border-t-4 border-t-brand-primary bg-white p-5 shadow-xs">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-light text-brand-primary">
                <FiClock className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-neutral-500">
                Service Hours
              </p>
              <p className="mt-1 text-base font-extrabold text-brand-navy">
                {SITE.timing} (Mon – Sun)
              </p>
              <p className="mt-0.5 text-xs text-neutral-600">
                Same-day &amp; weekend slots open
              </p>
            </div>
          </div>
        </div>

        {/* Trust Stats Strip */}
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

      {/* 2. Main Contact Form + Detailed Head Office Info */}
      <section
        aria-labelledby="contact-form-section-heading"
        className="mx-auto max-w-7xl px-4 py-14"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-brand-navy/15 bg-white shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-2 bg-brand-navy px-6 py-4 text-white">
                <div>
                  <h2
                    id="contact-form-section-heading"
                    className="text-lg font-extrabold sm:text-xl"
                  >
                    Get an Instant Cleaning Estimate
                  </h2>
                  <p className="mt-0.5 text-xs text-sky-100">
                    Zero obligation, upfront pricing, no hidden charges.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary px-3 py-1 text-xs font-bold text-white">
                  <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
                  100% Privacy Safe
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <ContactForm />
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-extrabold text-brand-navy">
                Head Office &amp; Dispatch Desk
              </h2>

              <address className="mt-5 not-italic space-y-4 text-sm text-neutral-700">
                <div className="flex items-start gap-3">
                  <FiMapPin
                    className="mt-1 h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Registered Address
                    </p>
                    <p className="mt-0.5 leading-relaxed font-medium text-brand-navy">
                      {SITE.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FiPhoneCall
                    className="mt-1 h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Direct Phone Numbers
                    </p>
                    <p className="mt-0.5">
                      <a
                        href={`tel:+${SITE.phoneRaw}`}
                        className="text-base font-extrabold text-brand-navy hover:text-brand-primary"
                      >
                        {SITE.phone}
                      </a>
                    </p>
                    <p className="text-xs text-neutral-600">
                      Secondary: {SITE.secondaryPhone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FiMail
                    className="mt-1 h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                      Official Email
                    </p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="mt-0.5 block font-semibold text-brand-navy hover:text-brand-primary"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </div>
              </address>
            </div>

            <div className="rounded-2xl border border-brand-navy/15 border-l-4 border-l-brand-primary bg-brand-sky-light/50 p-6">
              <h3 className="text-base font-extrabold text-brand-navy">
                Why Book Directly with 24 Housekeeping?
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-neutral-700">
                <li className="flex items-start gap-2.5">
                  <FiCheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>Zero aggregator commission — direct transparent pricing</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FiCheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>Police-verified in-house crew (no random freelancers)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FiCheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>Pay after completion &amp; supervisor walkthrough</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FiCheckCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>100% free on-spot re-clean guarantee</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What Happens After You Book */}
      <section
        aria-labelledby="booking-steps-heading"
        className="border-y border-neutral-200 bg-neutral-50 py-14"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              Simple Booking Workflow
            </span>
            <h2
              id="booking-steps-heading"
              className="mt-2 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
            >
              What Happens After You Request a Quote?
            </h2>
          </div>

          <ol className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLEANING_PROCESS.map((item) => (
              <li
                key={item.step}
                className="rounded-2xl border border-neutral-200 border-l-4 border-l-brand-navy bg-white p-5 shadow-xs"
              >
                <span className="text-xs font-extrabold uppercase tracking-wider text-brand-primary">
                  Step {item.step}
                </span>
                <h3 className="mt-1.5 text-base font-extrabold text-brand-navy">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                  {item.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Service Coverage Areas */}
      <section
        aria-labelledby="contact-areas-heading"
        className="bg-white py-14"
      >
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h2
            id="contact-areas-heading"
            className="text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl"
          >
            Active Crew Dispatch Across Maharashtra
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-neutral-600">
            We dispatch verified in-house teams across{" "}
            {SITE.serviceAreas.join(", ")} with same-day slot availability.
          </p>

          <ul className="mt-7 flex flex-wrap justify-center gap-3">
            {SERVICE_AREAS.map((area) => (
              <li key={area.href}>
                <Link
                  href={area.href}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-navy/15 bg-brand-sky-light/50 px-4 py-2 text-sm font-bold text-brand-navy hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary transition-colors"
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

          <div className="mt-6">
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-primary hover:underline"
            >
              <span>View all covered localities</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. 14 Detailed Booking, Pricing & Safety FAQs in 2 Sections */}
      <section
        aria-labelledby="contact-faq-heading"
        className="border-t border-neutral-200 bg-neutral-50 py-16"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/20 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
              <FiHelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>14 Booking &amp; Support FAQs</span>
            </span>
            <h2
              id="contact-faq-heading"
              className="mt-2.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-4xl"
            >
              Common Questions Before You Book
            </h2>
            <p className="mt-2 text-sm text-neutral-600 sm:text-base">
              Clear answers on callbacks, rescheduling, payment modes, staff
              verification, and corporate housekeeping AMCs.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Column 1: Booking & Scheduling */}
            <div>
              <div className="mb-4 flex items-center gap-2 border-b-2 border-brand-primary pb-2.5">
                <FiClock className="h-5 w-5 text-brand-primary" aria-hidden="true" />
                <h3 className="text-lg font-extrabold text-brand-navy">
                  Booking, Scheduling &amp; Preparation
                </h3>
              </div>
              <div className="space-y-3">
                {BOOKING_SCHEDULING_FAQS.map((faq) => (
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
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            {/* Column 2: Pricing, Safety & Corporate */}
            <div>
              <div className="mb-4 flex items-center gap-2 border-b-2 border-brand-sky pb-2.5">
                <FiShield className="h-5 w-5 text-brand-sky" aria-hidden="true" />
                <h3 className="text-lg font-extrabold text-brand-navy">
                  Pricing, Payment, Safety &amp; Corporate AMC
                </h3>
              </div>
              <div className="space-y-3">
                {PRICING_SAFETY_CORPORATE_FAQS.map((faq) => (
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
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}