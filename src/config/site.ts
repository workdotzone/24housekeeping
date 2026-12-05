export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const SITE = {
  name: "24housekeeping",
  legalName: "24housekeeping Facility & Deep Cleaning Services",
  alternateName: "24 Housekeeping",
  domain: "https://24housekeeping.com",
  tagline: "24/7 Home Deep Cleaning & Corporate Housekeeping Services",
  defaultTitle: "Home & Office Cleaning in Mumbai | 24 Housekeeping",
  defaultDescription:
    "Book trusted home deep cleaning and housekeeping in Mumbai, Thane, Navi Mumbai & Pune. Verified teams, transparent pricing, and 24/7 booking.",
  keywords: [
    "24housekeeping",
    "home deep cleaning Mumbai",
    "housekeeping services in Mumbai",
    "corporate housekeeping Mumbai",
    "sofa shampooing Mumbai",
    "kitchen deep cleaning Thane",
    "bathroom descaling Navi Mumbai",
    "move in move out cleaning Pune",
  ],
  logo: "/icon.svg",
  ogImage: "/banner.png",
  phone: "+91-94533 94533",
  phoneRaw: "919453394533",
  secondaryPhone: "+91 94203 00006",
  email: "info@24housekeeping.com",
  whatsapp:
    "https://wa.me/919453394533?text=Hi%2024housekeeping%2C%20I%20would%20like%20to%20book%20a%20cleaning%20service.",
  priceRange: "₹₹",
  openingHours: "Mo-Su 00:00-23:59",
  timing: "24/7 Service Available",
  address: {
    street: "D.N. Dube Road, Rajesh Compound, Ratan Nagar, Dahisar East",
    city: "Mumbai",
    state: "Maharashtra",
    postalCode: "400068",
    country: "IN",
    full: "D.N. Dube Road, Ratan Nagar, Dahisar (E), Mumbai, Maharashtra 400068",
  },
  geo: {
    latitude: 19.2502,
    longitude: 72.8593,
  },
  serviceAreas: [
    "Mumbai",
    "Thane",
    "Navi Mumbai",
    "Palghar",
    "Pune",
    "Andheri",
    "Bandra",
    "Powai",
    "Borivali",
    "Dahisar",
  ],
  rating: {
    value: "4.9",
    count: "1250",
  },
  social: {
    facebook: "https://www.facebook.com/24housekeeping",
    instagram: "https://www.instagram.com/24housekeeping",
  },
} as const;

export const LOCAL_BUSINESS_DETAILS = {
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.country,
  },
  sameAs: Object.values(SITE.social),
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Full Home Deep Cleaning", href: "/services/home-deep-cleaning" },
      {
        label: "Corporate & Office Housekeeping",
        href: "/services/corporate-office-housekeeping",
      },
      {
        label: "Sofa & Carpet Shampooing",
        href: "/services/sofa-carpet-shampooing",
      },
      {
        label: "Kitchen & Chimney Cleaning",
        href: "/services/kitchen-chimney-cleaning",
      },
      {
        label: "Bathroom Descaling & Sanitization",
        href: "/services/bathroom-descaling-sanitization",
      },
      {
        label: "Move-In / Move-Out Cleaning",
        href: "/services/move-in-move-out-cleaning",
      },
      {
        label: "Post-Renovation Cleanup",
        href: "/services/post-renovation-cleaning",
      },
    ],
  },
  {
    label: "Locations",
    href: "/locations",
    children: [
      { label: "Mumbai", href: "/locations/mumbai" },
      { label: "Thane", href: "/locations/thane" },
      { label: "Navi Mumbai", href: "/locations/navi-mumbai" },
      { label: "Pune", href: "/locations/pune" },
      { label: "Andheri", href: "/locations/andheri" },
      { label: "Powai", href: "/locations/powai" },
      { label: "All 20 Locations", href: "/locations" },
    ],
  },
  { label: "About Us", href: "/about" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
];