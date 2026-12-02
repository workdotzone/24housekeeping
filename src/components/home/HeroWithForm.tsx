"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  FiPhoneCall,
  FiCheckCircle,
  FiShield,
  FiUsers,
  FiClock,
  FiArrowRight,
  FiX,
  FiMapPin,
  FiStar,
} from "react-icons/fi";
import { FaWhatsapp, FaLeaf } from "react-icons/fa";
import { SITE } from "@/config/site";
import { HOME_STATS } from "@/data/homeData";

const MODAL_STORAGE_KEY = "hk_quote_popup_shown";

const HERO_SERVICES = [
  "1–4 BHK Home Deep Cleaning",
  "Corporate & Office Housekeeping AMC",
  "Sofa, Carpet & Kitchen Sanitization",
  "Same-Day Slots • Zero Hidden Fees",
];

export default function HeroWithForm() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Website kholte hi 3.5 sec baad sirf 1 baar popup aayega (per session)
  useEffect(() => {
    try {
      const alreadyShown = sessionStorage.getItem(MODAL_STORAGE_KEY);
      if (!alreadyShown) {
        const timer = setTimeout(() => {
          setIsModalOpen(true);
          sessionStorage.setItem(MODAL_STORAGE_KEY, "1");
        }, 3500);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  // Escape key se modal close karne ke liye
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      service: String(formData.get("service") || ""),
      city: String(formData.get("city") || ""),
      source: "Homepage Popup Quote Form",
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMsg(
          data.message || "Could not submit inquiry. Please try again."
        );
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. Please call us directly.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="relative w-full overflow-hidden border-b border-neutral-200 bg-white"
      >
        {/* Main Hero Wrapper */}
        <div className="relative w-full bg-white lg:min-h-[540px] xl:min-h-[580px]">
          {/* DESKTOP: Exact 16:9 Right-Aligned Sharp Image (Zero Crop, Zero Blur) */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden lg:block">
            <div className="relative aspect-[16/9] h-full">
              <Image
                src="/banner.png"
                alt="24housekeeping professional home deep cleaning and corporate housekeeping services in Mumbai, Thane, Navi Mumbai and Pune"
                fill
                priority
                unoptimized
                fetchPriority="high"
                sizes="(min-width: 1024px) 1050px, 100vw"
                className="object-contain object-right"
              />
              {/* Seamless fade ONLY on far-left 28% white edge so specialist & spray stay 100% crisp */}
              <div
                className="absolute inset-y-0 left-0 w-[28%] bg-gradient-to-r from-white via-white/95 to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Left Content Block */}
          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 py-8 sm:px-6 lg:min-h-[540px] lg:py-10 xl:min-h-[580px]">
            <div className="w-full lg:max-w-[53%] xl:max-w-[51%]">
              {/* Top Pill Row: Category + Rating */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3.5 py-1.5 text-xs font-bold text-brand-primary">
                  <span>Professional Housekeeping &amp; Deep Cleaning</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-bold text-brand-navy shadow-2xs">
                  <FiStar
                    className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                  <span>4.9/5 • 10,000+ Clients</span>
                </span>
              </div>

              {/* 2-Tone SEO Heading with Green Brushstroke Underline */}
              <h1
                id="hero-heading"
                className="mt-4 text-4xl font-extrabold tracking-tight text-brand-navy sm:text-5xl xl:text-[54px] xl:leading-[1.08]"
              >
                Clean Spaces.
                <span className="mt-1 block text-brand-primary">
                  Healthy{" "}
                  <span className="relative inline-block">
                    Life.
                    <svg
                      viewBox="0 0 180 14"
                      fill="none"
                      aria-hidden="true"
                      className="absolute -bottom-1.5 left-0 w-full text-brand-primary"
                    >
                      <path
                        d="M3 10.5C45 3.5 130 2.5 177 8.5"
                        stroke="currentColor"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
                <span className="sr-only">
                  {" "}
                  — Home Deep Cleaning &amp; 24/7 Housekeeping Services in
                  Mumbai, Thane, Navi Mumbai &amp; Pune
                </span>
              </h1>

              {/* Clear Value Proposition */}
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-700 sm:text-base xl:text-[17px]">
                Mechanized home deep cleaning &amp; 24/7 corporate housekeeping
                for flats, villas, offices, hospitals, and commercial spaces
                across{" "}
                <strong className="font-bold text-brand-navy">
                  Mumbai, Thane, Navi Mumbai &amp; Pune
                </strong>
                .
              </p>

              {/* 2x2 Core Services Quick-Checklist */}
              <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2 text-xs font-semibold text-neutral-800 sm:grid-cols-2 sm:text-sm">
                {HERO_SERVICES.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <FiCheckCircle
                      className="h-4 w-4 shrink-0 text-brand-primary"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Framed 4 Trust Badges Row */}
              <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-neutral-200/90 bg-neutral-50/90 p-3.5 backdrop-blur-xs sm:grid-cols-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-brand-primary shadow-2xs">
                    <FiShield className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-extrabold text-brand-navy">
                      100%
                    </p>
                    <p className="text-[11px] font-medium text-neutral-600">
                      Satisfaction
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-brand-primary shadow-2xs">
                    <FiUsers className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-extrabold text-brand-navy">
                      Trained &amp;
                    </p>
                    <p className="text-[11px] font-medium text-neutral-600">
                      Verified Staff
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-brand-primary shadow-2xs">
                    <FiClock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-extrabold text-brand-navy">
                      24/7
                    </p>
                    <p className="text-[11px] font-medium text-neutral-600">
                      Support
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-brand-primary shadow-2xs">
                    <FaLeaf className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-extrabold text-brand-navy">
                      Eco-Friendly
                    </p>
                    <p className="text-[11px] font-medium text-neutral-600">
                      Cleaning
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Buttons Row */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setErrorMsg(null);
                    setIsModalOpen(true);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-primary px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-dark sm:px-7 sm:py-3.5"
                >
                  <span>Get a Free Quote</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={`tel:+${SITE.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-5 py-2.5 text-sm font-bold text-brand-navy shadow-xs transition-colors hover:border-brand-navy hover:bg-brand-navy hover:text-white sm:px-6 sm:py-3"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-light text-brand-primary">
                    <FiPhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>Call {SITE.phone}</span>
                </a>

                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp 24housekeeping for an instant quote"
                  className="inline-flex items-center justify-center rounded-full border border-neutral-200 bg-white p-3 text-brand-primary shadow-xs transition-colors hover:border-brand-primary hover:bg-brand-light sm:p-3.5"
                >
                  <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>

              {/* Subtle Reassurance Micro-Line */}
              <p className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-neutral-500">
                <span>✓ 15-min supervisor callback</span>
                <span aria-hidden="true">•</span>
                <span>✓ Commercial machines included</span>
                <span aria-hidden="true">•</span>
                <span>✓ 100% on-spot re-clean guarantee</span>
              </p>
            </div>
          </div>

          {/* MOBILE: Crisp Image Card Focused on Specialist, Logo & Spray */}
          <div className="mx-4 mb-6 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-md lg:hidden">
            <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
              <Image
                src="/banner.png"
                alt="24housekeeping professional home deep cleaning and corporate housekeeping team in Mumbai"
                fill
                priority
                unoptimized
                sizes="100vw"
                className="object-cover object-[82%_top]"
              />
            </div>
            <div className="flex items-center justify-center gap-1.5 border-t border-neutral-200 bg-neutral-50 px-3 py-2 text-xs font-bold text-brand-navy">
              <FiMapPin
                className="h-3.5 w-3.5 text-brand-primary"
                aria-hidden="true"
              />
              <span>Serving Mumbai • Thane • Navi Mumbai • Pune</span>
            </div>
          </div>
        </div>

        {/* Clean Trust Stats Strip Below Hero */}
        <div className="border-t border-neutral-200 bg-neutral-50">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-4 sm:divide-x sm:divide-neutral-200">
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

      {/* ONE-TIME AUTO POPUP & ON-DEMAND QUOTE MODAL */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Card */}
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 bg-brand-navy px-6 py-4 text-white">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-2.5 py-0.5 text-[11px] font-bold text-white">
                  <FiShield className="h-3 w-3" aria-hidden="true" />
                  <span>15-Min Callback Guarantee</span>
                </div>
                <h2
                  id="quote-modal-title"
                  className="mt-1.5 text-lg font-extrabold tracking-tight"
                >
                  Get a Free Cleaning Quote
                </h2>
                <p className="text-xs text-neutral-300">
                  Instant transparent estimate for homes &amp; offices.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close quote form"
                className="cursor-pointer rounded-lg p-1.5 text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div
                  role="status"
                  className="space-y-3 rounded-xl border border-brand-primary/30 bg-brand-light p-5 text-center"
                >
                  <FiCheckCircle
                    className="mx-auto h-10 w-10 text-brand-primary"
                    aria-hidden="true"
                  />
                  <p className="text-base font-extrabold text-brand-navy">
                    Thank You! Quote Request Received
                  </p>
                  <p className="text-xs leading-relaxed text-neutral-700">
                    Our supervisor will call you within 15 minutes with your
                    exact estimate.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="mt-2 inline-flex cursor-pointer items-center justify-center rounded-lg bg-brand-navy px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-primary"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  aria-label="Request a Free Housekeeping Quote"
                  className="space-y-3.5"
                >
                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-xs font-bold text-brand-navy"
                    >
                      Full Name *
                    </label>
                    <input
                      id="modal-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Enter your full name"
                      className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-phone"
                      className="block text-xs font-bold text-brand-navy"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="modal-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="modal-service"
                        className="block text-xs font-bold text-brand-navy"
                      >
                        Service Needed *
                      </label>
                      <select
                        id="modal-service"
                        name="service"
                        className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                      >
                        <option value="Home Deep Cleaning">
                          Home Deep Cleaning
                        </option>
                        <option value="Corporate Housekeeping">
                          Corporate Housekeeping
                        </option>
                        <option value="Sofa & Carpet Cleaning">
                          Sofa &amp; Carpet Cleaning
                        </option>
                        <option value="Kitchen & Bathroom Cleaning">
                          Kitchen &amp; Bathroom
                        </option>
                        <option value="Move-In / Move-Out Cleaning">
                          Move-In / Move-Out
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="modal-city"
                        className="block text-xs font-bold text-brand-navy"
                      >
                        Area / City *
                      </label>
                      <input
                        id="modal-city"
                        name="city"
                        type="text"
                        autoComplete="address-level2"
                        required
                        placeholder="e.g. Andheri, Thane"
                        className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full cursor-pointer rounded-lg bg-brand-primary py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-dark disabled:opacity-60"
                  >
                    {loading ? "Submitting..." : "Request Free Estimate"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}