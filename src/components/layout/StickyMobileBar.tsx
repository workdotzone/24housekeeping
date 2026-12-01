import { FiPhoneCall } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { SITE } from "@/config/site";

export default function StickyMobileBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-2 border-t border-neutral-200 bg-white shadow-lg lg:hidden">
      <a
        href={`tel:+${SITE.phoneRaw}`}
        className="flex items-center justify-center gap-2 bg-brand-primary py-3.5 text-sm font-semibold text-white active:bg-brand-dark"
      >
        <FiPhoneCall className="h-4 w-4" aria-hidden="true" />
        <span>Call Now</span>
      </a>
      <a
        href={SITE.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-neutral-900 py-3.5 text-sm font-semibold text-white active:bg-neutral-800"
      >
        <FaWhatsapp className="h-4 w-4 text-emerald-400" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}