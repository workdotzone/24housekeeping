export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServicePricing {
  option: string;
  duration: string;
  price: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  startingPrice: string;
  metaTitle: string;
  metaDescription: string;
  heroSummary: string;
  quickAnswer: string;
  inclusions: string[];
  exclusions: string[];
  pricing: ServicePricing[];
  faqs: ServiceFAQ[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: "home-deep-cleaning",
    title: "Home Deep Cleaning Services in Mumbai",
    shortTitle: "Home Deep Cleaning",
    startingPrice: "₹2,499",
    metaTitle: "Home Deep Cleaning Services in Mumbai | Starts ₹2,499",
    metaDescription:
      "Book 1BHK, 2BHK & 3BHK home deep cleaning in Mumbai, Thane & Navi Mumbai. Mechanized floor scrubbing, kitchen degreasing & verified staff.",
    heroSummary:
      "Complete top-to-bottom sanitization for 1BHK, 2BHK, 3BHK flats, and villas using commercial scrubbers and eco-friendly chemicals.",
    quickAnswer:
      "24 Housekeeping's home deep cleaning covers mechanized floor scrubbing, wall dusting, fan and light fixture wiping, window glass and channel cleaning, kitchen oil degreasing, and bathroom descaling. Our team brings all commercial machines and non-toxic solutions, completing a standard 2 BHK in 5 to 6 hours.",
    inclusions: [
      "Mechanized floor scrubbing & stain removal across all rooms",
      "Dry dusting of walls, ceilings, fans, AC vents, and light fixtures",
      "Window glass, sliding channels, and grill cleaning",
      "Kitchen platform, tiles, sink, and exterior cabinet degreasing",
      "Bathroom tiles, WC, washbasin, mirror, and tap descaling",
      "Balcony washing and main door/switchboard sanitization",
    ],
    exclusions: [
      "Heavy furniture shifting (done only with homeowner assistance)",
      "Paint removal from delicate wooden polish without prior approval",
      "Inside of locked wardrobes or personal utensil washing",
    ],
    pricing: [
      { option: "1 BHK Deep Cleaning", duration: "4 – 5 Hours", price: "₹2,499 – ₹3,499" },
      { option: "2 BHK Deep Cleaning", duration: "5 – 6 Hours", price: "₹3,499 – ₹4,999" },
      { option: "3 BHK Deep Cleaning", duration: "6 – 8 Hours", price: "₹4,999 – ₹6,499" },
      { option: "4 BHK / Villa Deep Cleaning", duration: "8 – 10 Hours", price: "₹6,999+" },
    ],
    faqs: [
      {
        question: "How many cleaners come for a 2 BHK home deep cleaning?",
        answer:
          "We send a 3 to 4 member police-verified team along with a supervisor, single-disc floor scrubber, and wet-and-dry vacuum cleaner.",
      },
      {
        question: "Is it safe for kids and pets?",
        answer:
          "Yes. We use government-approved, biodegradable, non-acidic cleaning agents that leave zero toxic fumes.",
      },
    ],
  },
  {
    slug: "corporate-housekeeping",
    title: "Corporate Housekeeping & Office Cleaning in Mumbai",
    shortTitle: "Corporate Housekeeping",
    startingPrice: "Custom AMC",
    metaTitle: "Corporate Housekeeping Services in Mumbai | Office AMC",
    metaDescription:
      "Hire trained, uniformed corporate housekeeping staff for offices, IT parks, clinics & retail spaces in Mumbai, Thane & Navi Mumbai.",
    heroSummary:
      "Reliable daily, shift-based, and annual housekeeping contracts (AMC) with trained janitors, supervisor audits, and eco-certified consumables.",
    quickAnswer:
      "Our corporate housekeeping service provides dedicated, uniformed, background-verified staff for daily workstation sanitization, washroom hygiene, pantry upkeep, glass facade cleaning, and waste management across Mumbai, Thane, and Navi Mumbai.",
    inclusions: [
      "Daily workstation, desk, and IT equipment dry dusting",
      "Hourly washroom sanitization and odour control",
      "Conference room, reception, and glass partition cleaning",
      "Pantry upkeep and high-touch surface disinfection",
      "Dedicated supervisor inspection and attendance tracking",
    ],
    exclusions: [
      "External high-rise glass facade rappelling (quoted separately)",
      "Bio-medical hazardous waste disposal",
    ],
    pricing: [
      { option: "One-Time Office Deep Cleaning", duration: "6 – 8 Hours", price: "₹4 – ₹6 / sq. ft." },
      { option: "Monthly Housekeeping Staff (AMC)", duration: "8-Hour Shift", price: "Custom Quote" },
    ],
    faqs: [
      {
        question: "Do you provide replacement staff if a janitor is on leave?",
        answer:
          "Yes. Every corporate AMC includes guaranteed backup staff so your office hygiene is never disrupted.",
      },
      {
        question: "Can cleaning be scheduled after office hours or on weekends?",
        answer:
          "Yes, we offer flexible morning, night, and weekend shifts for offices and commercial complexes.",
      },
    ],
  },
  {
    slug: "sofa-carpet-cleaning",
    title: "Sofa & Carpet Cleaning Services in Mumbai",
    shortTitle: "Sofa & Carpet Cleaning",
    startingPrice: "₹799",
    metaTitle: "Sofa & Carpet Cleaning in Mumbai | Shampooing & Vacuuming",
    metaDescription:
      "Professional fabric & leather sofa cleaning and carpet shampooing in Mumbai. Removes tough stains, dust mites & odours. Fast drying.",
    heroSummary:
      "Deep vacuum extraction, gentle foam shampooing, and sanitization for fabric sofas, leather upholstery, and carpets.",
    quickAnswer:
      "24 Housekeeping's sofa and carpet cleaning uses commercial wet-and-dry vacuuming, pH-neutral foam shampooing, and hot-water extraction to remove trapped dust mites, food stains, and odours without damaging fabric colour.",
    inclusions: [
      "High-suction dry vacuuming to pull deep dust and allergens",
      "Spot treatment for tea, coffee, oil, and ink stains",
      "Gentle foam shampooing and soft-brush agitation",
      "Wet vacuum extraction for faster 3–4 hour drying",
    ],
    exclusions: [
      "Permanent dye transfer or burnt fabric restoration",
    ],
    pricing: [
      { option: "3-Seater Fabric Sofa", duration: "1.5 Hours", price: "₹799" },
      { option: "5-Seater Fabric Sofa", duration: "2 Hours", price: "₹1,199" },
      { option: "Carpet Shampooing", duration: "1 – 2 Hours", price: "₹15 – ₹25 / sq. ft." },
    ],
    faqs: [
      {
        question: "How long does a sofa take to dry after shampooing?",
        answer:
          "With our high-suction extraction machines, most fabric sofas dry completely within 3 to 4 hours under a ceiling fan.",
      },
    ],
  },
  {
    slug: "kitchen-bathroom-cleaning",
    title: "Kitchen & Bathroom Deep Cleaning in Mumbai",
    shortTitle: "Kitchen & Bathroom Cleaning",
    startingPrice: "₹1,199",
    metaTitle: "Kitchen & Bathroom Deep Cleaning in Mumbai | Starts ₹1,199",
    metaDescription:
      "Heavy oil degreasing for modular kitchens & hard-water descaling for bathrooms in Mumbai. Book same-day verified cleaners.",
    heroSummary:
      "Heavy-duty oil degreasing for chimneys, exhausts, and tiles combined with hard-water descaling and bathroom disinfection.",
    quickAnswer:
      "Our kitchen and bathroom cleaning removes stubborn cooking grease from chimneys, tiles, and cabinets, while descaling hard-water stains from bathroom glass partitions, taps, and grouts using surface-safe solutions.",
    inclusions: [
      "Chimney exterior, exhaust fan, and hob degreasing",
      "Wall tiles, granite platform, and sink scrubbing",
      "Bathroom glass partition, chrome fittings, and tap descaling",
      "WC, washbasin, floor scrubbing, and drain sanitization",
    ],
    exclusions: [
      "Internal chimney motor dismantling",
      "Permanent acid-burn marks on marble or tiles",
    ],
    pricing: [
      { option: "Full Kitchen Deep Cleaning", duration: "2.5 – 3 Hours", price: "₹1,199 – ₹1,699" },
      { option: "1 Bathroom Deep Cleaning", duration: "1 – 1.5 Hours", price: "₹499 – ₹699" },
      { option: "Kitchen + 2 Bathrooms Combo", duration: "3 – 4 Hours", price: "₹1,999 – ₹2,799" },
    ],
    faqs: [
      {
        question: "Will bathroom descaling damage chrome taps?",
        answer:
          "No. We use non-acidic, chrome-safe descalers that remove white hard-water deposits without corroding fittings.",
      },
    ],
  },
  {
    slug: "move-in-out-cleaning",
    title: "Move-In & Move-Out Cleaning Services in Mumbai",
    shortTitle: "Move-In / Move-Out Cleaning",
    startingPrice: "₹2,999",
    metaTitle: "Move-In & Move-Out Cleaning in Mumbai | Empty Flat Cleaning",
    metaDescription:
      "Book empty flat & post-renovation move-in cleaning in Mumbai. Paint-spot removal, wardrobe sanitization & mechanized floor scrubbing.",
    heroSummary:
      "Thorough empty-flat scrubbing, paint-spot removal, and cabinet sanitization before shifting in or handing over keys.",
    quickAnswer:
      "Move-in and move-out cleaning prepares vacant flats for immediate occupancy by removing construction dust, paint splashes, cement residue, and sanitizing all empty wardrobes, kitchens, and washrooms.",
    inclusions: [
      "Paint-spot and cement residue removal from floors and windows",
      "Inside and outside cleaning of empty wardrobes and kitchen cabinets",
      "Mechanized floor scrubbing and balcony washing",
      "Complete bathroom descaling and disinfection",
    ],
    exclusions: [
      "Bulk construction debris hauling",
    ],
    pricing: [
      { option: "1 BHK Empty Flat Cleaning", duration: "4 – 5 Hours", price: "₹2,999" },
      { option: "2 BHK Empty Flat Cleaning", duration: "5 – 6 Hours", price: "₹3,999" },
      { option: "3 BHK Empty Flat Cleaning", duration: "6 – 8 Hours", price: "₹5,499" },
    ],
    faqs: [
      {
        question: "Should I book move-in cleaning before or after shifting furniture?",
        answer:
          "Always book before shifting furniture so our machines can scrub every corner and sanitize empty cabinets thoroughly.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}