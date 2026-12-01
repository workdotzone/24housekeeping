import Link from "next/link";
import { FiHome, FiPhoneCall, FiArrowRight } from "react-icons/fi";
import { SITE } from "@/config/site";

const HELPFUL_LINKS = [
  { label: "Home Deep Cleaning", href: "/services/home-deep-cleaning" },
  { label: "Corporate Housekeeping", href: "/services/corporate-housekeeping" },
  { label: "Sofa & Carpet Cleaning", href: "/services/sofa-carpet-cleaning" },
  { label: "Service Locations", href: "/locations" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-brand-primary">
        Error 404
      </p>

      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
        Page Not Found
      </h1>

      <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
        The page you are looking for may have been moved, renamed, or no longer
        exists. Use the links below to find the cleaning service you need.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark transition-colors"
        >
          <FiHome className="h-4 w-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>
        <a
          href={`tel:+${SITE.phoneRaw}`}
          className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 hover:border-brand-primary hover:text-brand-primary transition-colors"
        >
          <FiPhoneCall className="h-4 w-4 text-brand-primary" aria-hidden="true" />
          <span>Call {SITE.phone}</span>
        </a>
      </div>

      <div className="mt-12 border-t border-neutral-200 pt-8 text-left">
        <h2 className="text-center text-sm font-semibold text-neutral-900">
          Popular Pages on 24 Housekeeping
        </h2>
        <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {HELPFUL_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center justify-between rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-800 hover:border-brand-primary hover:text-brand-primary transition-colors"
              >
                <span>{item.label}</span>
                <FiArrowRight className="h-4 w-4 text-neutral-400" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}