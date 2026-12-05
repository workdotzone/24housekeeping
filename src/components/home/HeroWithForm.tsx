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
  FiAward,
} from "react-icons/fi";
import { FaWhatsapp, FaLeaf } from "react-icons/fa";
import { SITE } from "@/config/site";
import { HOME_STATS } from "@/data/homeData";

const MODAL_STORAGE_KEY = "hk_quote_popup_shown";

const SERVICE_OPTIONS = [
  "Home Deep Cleaning",
  "Corporate Housekeeping",
  "Sofa & Carpet Cleaning",
  "Kitchen & Bathroom Cleaning",
  "Move-In / Move-Out Cleaning",
];

const QUICK_CHIPS = [
  { label: "1–4 BHK Deep Clean", service: "Home Deep Cleaning" },
  { label: "Office & Society AMC", service: "Corporate Housekeeping" },
  { label: "Sofa & Carpet Care", service: "Sofa & Carpet Cleaning" },
  { label: "Move-In Handover", service: "Move-In / Move-Out Cleaning" },
];

export default function HeroWithForm() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Open quote modal once per session after 3.5 seconds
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
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  // Close modal on Escape key
  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  function openModalWithService(serviceName?: string) {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    setSubmitted(false);
    setErrorMsg(null);
    setIsModalOpen(true);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      service: String(formData.get("service") || selectedService),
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
        className="w-full border-b border-neutral-200 bg-neutral-50"
      >
        {/* Top Operational Dispatch Strip */}
        <div className="border-b border-neutral-800 bg-brand-navy text-white">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] font-semibold sm:px-6 sm:text-xs">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-brand-primary" />
              <span className="font-bold text-white">{SITE.name}</span>
              <span className="text-neutral-400">•</span>
              <span className="text-neutral-200">
                24/7 Mechanized Housekeeping &amp; Deep Cleaning
              </span>
            </div>

            <div className="flex items-center gap-3 text-neutral-200">
              <span className="inline-flex items-center gap-1">
                <FiMapPin
                  className="h-3.5 w-3.5 text-brand-primary"
                  aria-hidden="true"
                />
                <span>Mumbai • Thane • Navi Mumbai • Pune</span>
              </span>
              <span className="hidden items-center gap-1 font-bold text-amber-300 sm:inline-flex">
                <FiStar className="h-3.5 w-3.5 fill-amber-300" aria-hidden="true" />
                <span>4.9/5 Rated</span>
              </span>
            </div>
          </div>
        </div>

        {/* Main Asymmetric Hero Grid */}
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:py-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* LEFT COLUMN: Editorial Headline, Interactive Service Chips & Actions */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-md border border-brand-primary/25 bg-brand-light px-3 py-1 text-xs font-bold text-brand-primary">
                <FiAward className="h-3.5 w-3.5" aria-hidden="true" />
                <span>In-House Verified Crew • Commercial Machinery</span>
              </div>

              <h1
                id="hero-heading"
                className="mt-4 border-l-4 border-brand-primary pl-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-brand-navy sm:text-4xl xl:text-[46px]"
              >
                Residential &amp; Commercial{" "}
                <span className="text-brand-primary">
                  Housekeeping &amp; Deep Cleaning
                </span>{" "}
                in Mumbai
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Spotless homes, sanitized kitchens and bathrooms, deep-cleaned
                sofas, and reliable corporate housekeeping across{" "}
                <strong className="font-bold text-brand-navy">
                  Mumbai, Thane, Navi Mumbai &amp; Pune
                </strong>
                . Built for hygiene, speed, and zero hidden charges.
              </p>

              {/* Interactive Service Selector Pills */}
              <div className="mt-5">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Quick Select Service for Instant Quote:
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_CHIPS.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => openModalWithService(chip.service)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-bold text-brand-navy shadow-2xs transition-all hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
                    >
                      <FiCheckCircle
                        className="h-3.5 w-3.5 text-brand-primary"
                        aria-hidden="true"
                      />
                      <span>{chip.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary CTA Row */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openModalWithService()}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand-primary px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand-dark"
                >
                  <span>Get Free Quote</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={`tel:+${SITE.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-navy px-5 py-3.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-brand-navy-dark"
                >
                  <FiPhoneCall className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                  <span>Call {SITE.phone}</span>
                </a>

                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp for housekeeping quote"
                  className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm font-bold text-brand-navy transition-colors hover:border-brand-primary hover:bg-brand-light hover:text-brand-primary"
                >
                  <FaWhatsapp
                    className="h-4 w-4 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Compact 4-Badge Trust Strip */}
              <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-neutral-200 pt-5 sm:grid-cols-4">
                <div className="flex items-center gap-2 rounded-xl border border-neutral-200/80 bg-white p-2.5">
                  <FiShield
                    className="h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold leading-tight text-brand-navy">
                    100% Re-Clean Guarantee
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-neutral-200/80 bg-white p-2.5">
                  <FiUsers
                    className="h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold leading-tight text-brand-navy">
                    Police-Verified Crew
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-neutral-200/80 bg-white p-2.5">
                  <FaLeaf
                    className="h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold leading-tight text-brand-navy">
                    Eco-Safe Chemicals
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-neutral-200/80 bg-white p-2.5">
                  <FiClock
                    className="h-4 w-4 shrink-0 text-brand-primary"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold leading-tight text-brand-navy">
                    15-Min Callback
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Framed Sharp Banner Showcase */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-white p-2.5 shadow-xl">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-neutral-100">
                  <Image
                    src="/banner.png"
                    alt="24housekeeping specialist cleaning and sanitizing surface with spray and microfiber cloth in Mumbai"
                    width={1200}
                    height={750}
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="absolute inset-0 h-full w-full object-cover object-[80%_center]"
                  />
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-neutral-50 px-4 py-2.5 text-xs">
                  <span className="font-bold text-brand-navy">
                    Same-Day &amp; Weekend Slots Available
                  </span>
                  <button
                    type="button"
                    onClick={() => openModalWithService()}
                    className="inline-flex cursor-pointer items-center gap-1 font-extrabold text-brand-primary hover:underline"
                  >
                    <span>Book Inspection</span>
                    <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="border-t border-neutral-200 bg-white">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-4 sm:divide-x sm:divide-neutral-200 sm:px-6">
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
          className="fixed inset-0 z-[9999] flex items-end justify-center p-3 sm:items-center sm:p-4"
        >
          <div
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-xs"
            onClick={() => setIsModalOpen(false)}
          />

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
                  Instant transparent estimate for homes &amp; offices across
                  Mumbai, Thane, Navi Mumbai &amp; Pune.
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

            <div className="p-5 sm:p-6">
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
                    tailored estimate.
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
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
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