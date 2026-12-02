"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  FiPhoneCall,
  FiCalendar,
  FiX,
  FiCheckCircle,
  FiShield,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";

export default function QuickActionButtons() {
  const pathname = usePathname();
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Escape key se modal close karne ke liye
  useEffect(() => {
    if (!isBookOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsBookOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isBookOpen]);

  // Admin panel me quick action buttons hide rakho
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  async function handleQuickBook(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      service: String(formData.get("service") || ""),
      city: String(formData.get("city") || ""),
      source: `Quick Book Button (${pathname || "/"})`,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMsg(data.message || "Could not submit booking. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. Please call us directly.");
    } finally {
      setLoading(false);
    }
  }

  function openBookingModal() {
    setSubmitted(false);
    setErrorMsg(null);
    setIsBookOpen(true);
  }

  return (
    <>
      {/* 1. DESKTOP: Floating Right-Bottom Quick Action Stack */}
      <div
        aria-label="Quick contact actions"
        className="fixed bottom-6 right-5 z-50 hidden flex-col items-end gap-3 lg:flex"
      >
        {/* Call Button */}
        <a
          href={`tel:+${SITE.phoneRaw}`}
          aria-label={`Call ${SITE.phone}`}
          className="group flex items-center gap-2.5 rounded-full bg-brand-navy px-4 py-3 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-navy-dark"
        >
          <FiPhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5d]"
        >
          <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        {/* Book Now Button */}
        <button
          type="button"
          onClick={openBookingModal}
          className="group flex cursor-pointer items-center gap-2.5 rounded-full bg-brand-primary px-5 py-3 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-brand-dark"
        >
          <FiCalendar className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Book Now</span>
        </button>
      </div>

      {/* 2. MOBILE: Fixed Sticky Bottom Action Bar */}
      <nav
        aria-label="Mobile quick actions"
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-neutral-200 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)] lg:hidden"
      >
        <a
          href={`tel:+${SITE.phoneRaw}`}
          className="flex items-center justify-center gap-1.5 border-r border-neutral-200 bg-brand-navy py-3.5 text-xs font-bold text-white active:opacity-90"
        >
          <FiPhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>

        <a
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 border-r border-neutral-200 bg-[#25D366] py-3.5 text-xs font-bold text-white active:opacity-90"
        >
          <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={openBookingModal}
          className="flex cursor-pointer items-center justify-center gap-1.5 bg-brand-primary py-3.5 text-xs font-bold text-white active:opacity-90"
        >
          <FiCalendar className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Book Now</span>
        </button>
      </nav>

      {/* 3. QUICK BOOKING MODAL */}
      {isBookOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-book-title"
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setIsBookOpen(false)}
          />

          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl">
            <div className="flex items-start justify-between gap-3 bg-brand-navy px-6 py-4 text-white">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-primary px-2.5 py-0.5 text-[11px] font-bold text-white">
                  <FiShield className="h-3 w-3" aria-hidden="true" />
                  15-Min Callback
                </span>
                <h2
                  id="quick-book-title"
                  className="mt-1.5 text-lg font-extrabold"
                >
                  Book Your Cleaning Slot
                </h2>
                <p className="text-xs text-neutral-300">
                  Same-day &amp; weekend slots across Mumbai, Thane, Navi Mumbai &amp; Pune.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsBookOpen(false)}
                aria-label="Close booking modal"
                className="cursor-pointer rounded-lg p-1.5 text-neutral-300 hover:bg-white/10 hover:text-white"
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
                    Booking Request Received!
                  </p>
                  <p className="text-xs text-neutral-700">
                    Our supervisor will call you within 15 minutes to confirm your slot.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsBookOpen(false)}
                    className="mt-2 cursor-pointer rounded-lg bg-brand-navy px-5 py-2 text-xs font-bold text-white hover:bg-brand-primary"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickBook} className="space-y-3.5">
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
                      htmlFor="qb-name"
                      className="block text-xs font-bold text-brand-navy"
                    >
                      Full Name *
                    </label>
                    <input
                      id="qb-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="qb-phone"
                      className="block text-xs font-bold text-brand-navy"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="qb-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="qb-service"
                        className="block text-xs font-bold text-brand-navy"
                      >
                        Service *
                      </label>
                      <select
                        id="qb-service"
                        name="service"
                        className="mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                      >
                        <option value="Home Deep Cleaning">Home Deep Cleaning</option>
                        <option value="Corporate Housekeeping">Corporate Housekeeping</option>
                        <option value="Sofa & Carpet Shampooing">Sofa &amp; Carpet Shampooing</option>
                        <option value="Kitchen & Chimney Cleaning">Kitchen &amp; Chimney</option>
                        <option value="Bathroom Descaling">Bathroom Descaling</option>
                        <option value="Move-In / Move-Out Cleaning">Move-In / Move-Out</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="qb-city"
                        className="block text-xs font-bold text-brand-navy"
                      >
                        Area / City *
                      </label>
                      <input
                        id="qb-city"
                        name="city"
                        type="text"
                        required
                        placeholder="e.g. Andheri, Thane"
                        className="mt-1 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full cursor-pointer rounded-lg bg-brand-primary py-3 text-sm font-bold text-white shadow-sm hover:bg-brand-dark disabled:opacity-60"
                  >
                    {loading ? "Submitting..." : "Confirm Booking Request"}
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