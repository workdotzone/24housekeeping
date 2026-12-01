export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

const RAW_PHONE = process.env.NEXT_PUBLIC_PHONE || "+91 00000 00000";
const CLEAN_PHONE = RAW_PHONE.replace(/[^0-9]/g, "");

export const SITE_CONTACT = {
  brandName: "24 Housekeeping",
  phoneDisplay: RAW_PHONE,
  phoneHref: `tel:+${CLEAN_PHONE}`,
  whatsappHref: `https://wa.me/${CLEAN_PHONE}`,
  email: process.env.NEXT_PUBLIC_EMAIL || "info@24housekeeping.com",
  serviceArea: process.env.NEXT_PUBLIC_AREA || "Mumbai, Thane & Navi Mumbai",
  timing: "24/7 Cleaning & Housekeeping Support",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Home Deep Cleaning", href: "/services/home-deep-cleaning" },
      { label: "Corporate Housekeeping", href: "/services/corporate-housekeeping" },
      { label: "Sofa & Carpet Cleaning", href: "/services/sofa-carpet-cleaning" },
      { label: "Kitchen & Bathroom Cleaning", href: "/services/kitchen-bathroom-cleaning" },
      { label: "Move-In / Move-Out Cleaning", href: "/services/move-in-out-cleaning" },
    ],
  },
  { label: "Locations", href: "/locations" },
  { label: "About Us", href: "/about" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
];