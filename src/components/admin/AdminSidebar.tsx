"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FiGrid,
  FiUsers,
  FiLayers,
  FiMapPin,
  FiHelpCircle,
  FiStar,
  FiLogOut,
  FiMenu,
  FiX,
  FiExternalLink,
} from "react-icons/fi";

interface AdminSidebarProps {
  adminName: string;
  adminEmail: string;
}

const NAV_LINKS = [
  { label: "Dashboard", href: "/admin", icon: FiGrid },
  { label: "Leads & Quotes", href: "/admin/leads", icon: FiUsers },
  { label: "Services", href: "/admin/services", icon: FiLayers },
  { label: "Locations", href: "/admin/locations", icon: FiMapPin },
  { label: "FAQs", href: "/admin/faqs", icon: FiHelpCircle },
  { label: "Testimonials", href: "/admin/testimonials", icon: FiStar },
];

export default function AdminSidebar({
  adminName,
  adminEmail,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between overflow-y-auto bg-brand-navy text-white">
      <div>
        <div className="border-b border-white/10 px-5 py-5">
          <Link
            href="/admin"
            aria-label="24 Housekeeping admin dashboard"
            className="block rounded-xl bg-white px-3 py-2"
          >
            <Image
              src="/logo.png"
              alt="24housekeeping"
              width={200}
              height={60}
              priority
              className="h-10 w-auto object-contain"
            />
          </Link>
          <p className="mt-2.5 text-[11px] font-bold uppercase tracking-wider text-brand-primary">
            CMS &amp; Operations Panel
          </p>
        </div>

        <nav aria-label="Admin Navigation" className="space-y-1 px-3 py-4">
          {NAV_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : Boolean(pathname?.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-brand-primary text-white shadow-xs"
                    : "text-sky-100/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-white/10 p-4">
        <div className="rounded-xl bg-white/10 px-3.5 py-2.5">
          <p className="truncate text-xs font-bold text-white">
            {adminName || "Admin"}
          </p>
          <p className="truncate text-[11px] text-sky-200">{adminEmail}</p>
        </div>

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-sky-100 transition-colors hover:bg-white/10 hover:text-white"
        >
          <span>View Live Website</span>
          <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-600/90 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-red-600 disabled:opacity-60"
        >
          <FiLogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{loggingOut ? "Signing out..." : "Logout"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-neutral-200 bg-white px-4 py-3 lg:hidden">
        <Link href="/admin" aria-label="24 Housekeeping admin dashboard">
          <Image
            src="/logo.png"
            alt="24housekeeping"
            width={160}
            height={48}
            priority
            className="h-9 w-auto object-contain"
          />
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle admin menu"
          className="cursor-pointer rounded-lg border border-neutral-200 p-2 text-brand-navy hover:bg-neutral-50"
        >
          {mobileOpen ? (
            <FiX className="h-5 w-5" />
          ) : (
            <FiMenu className="h-5 w-5" />
          )}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-50 h-full w-64 max-w-xs">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>
    </>
  );
}