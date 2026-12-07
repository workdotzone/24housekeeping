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
  category?: string;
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
    category: "Residential",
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
    category: "Commercial",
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
    category: "Upholstery",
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
    category: "Kitchen & Bathroom",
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
    category: "Relocation",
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
  {
    slug: "kitchen-deep-cleaning",
    title: "Kitchen Deep Cleaning Services in Mumbai",
    shortTitle: "Kitchen Deep Cleaning",
    category: "Kitchen Care",
    startingPrice: "Request a quote",
    metaTitle: "Kitchen Deep Cleaning in Mumbai | 24housekeeping",
    metaDescription:
      "Book kitchen deep cleaning in Mumbai, Thane, Navi Mumbai, or Pune. Request cabinet, tile, hob, sink, and chimney-exterior cleaning.",
    heroSummary:
      "Detailed cleaning for kitchen counters, cabinet exteriors, backsplash tiles, sinks, hobs, and accessible chimney surfaces.",
    quickAnswer:
      "Kitchen deep cleaning focuses on grease and everyday buildup on accessible surfaces. The exact scope depends on the kitchen layout, materials, and requested add-ons; internal appliance disassembly is excluded unless agreed in advance.",
    inclusions: [
      "Degreasing of accessible cabinet exteriors and backsplash tiles",
      "Cleaning of countertop, sink, and tap surfaces",
      "Hob and accessible chimney exterior cleaning",
      "Floor cleaning and final surface wipe-down",
    ],
    exclusions: [
      "Chimney motor or appliance disassembly",
      "Cleaning inside locked storage or handling personal utensils",
      "Permanent stains or damage requiring repair",
    ],
    pricing: [
      { option: "Kitchen deep cleaning", duration: "Depends on kitchen size", price: "Request a quote" },
    ],
    faqs: [
      {
        question: "Does kitchen deep cleaning include chimney servicing?",
        answer:
          "It covers agreed accessible exterior surfaces and filters. Motor repair or internal chimney servicing is not included.",
      },
      {
        question: "Can the cleaning team work around modular cabinets?",
        answer:
          "Yes. Share the cabinet and countertop materials when booking so the cleaning approach can be confirmed for those surfaces.",
      },
    ],
  },
  {
    slug: "bathroom-descaling-sanitization",
    title: "Bathroom Descaling & Sanitization in Mumbai",
    shortTitle: "Bathroom Deep Cleaning",
    category: "Bathroom Care",
    startingPrice: "Request a quote",
    metaTitle: "Bathroom Deep Cleaning & Descaling in Mumbai | 24housekeeping",
    metaDescription:
      "Request bathroom tile, grout, fixture, and glass cleaning in Mumbai, Thane, Navi Mumbai, or Pune. Confirm surface-safe scope before booking.",
    heroSummary:
      "Targeted cleaning for bathroom tiles, grout, shower glass, washbasins, taps, and other agreed surfaces.",
    quickAnswer:
      "Bathroom deep cleaning addresses soap residue and surface buildup on agreed tiles, fixtures, and glass. The team confirms material compatibility and scope before work begins; restoration of etched or permanently damaged finishes is excluded.",
    inclusions: [
      "Cleaning of accessible tiles, grout, and floor surfaces",
      "Washbasin, toilet exterior, taps, and mirror cleaning",
      "Shower glass cleaning where applicable",
      "Final rinse and surface wipe-down",
    ],
    exclusions: [
      "Repair of damaged grout, plumbing, or fixtures",
      "Removal of permanent etching or chemical damage",
      "Cleaning inside sealed or inaccessible areas",
    ],
    pricing: [
      { option: "Bathroom deep cleaning", duration: "Depends on bathroom size", price: "Request a quote" },
    ],
    faqs: [
      {
        question: "Are bathroom descaling products safe for every surface?",
        answer:
          "Surface compatibility varies. Tell us about natural stone, coated glass, or delicate fittings so the method can be confirmed before cleaning.",
      },
    ],
  },
  {
    slug: "post-renovation-cleaning",
    title: "Post-Renovation Cleaning Services in Mumbai",
    shortTitle: "Post-Renovation Cleaning",
    category: "After-Work Cleaning",
    startingPrice: "Request a quote",
    metaTitle: "Post-Renovation Cleaning in Mumbai | 24housekeeping",
    metaDescription:
      "Arrange post-renovation cleaning for homes and offices in Mumbai, Thane, Navi Mumbai, or Pune. Scope is confirmed from the site condition.",
    heroSummary:
      "A staged clean for settled renovation dust and accessible residue after interior work, based on the property condition and finish materials.",
    quickAnswer:
      "Post-renovation cleaning removes settled dust and agreed surface residue after building work. The team reviews the site condition first; bulk construction debris, hazardous waste, and repair work require separate arrangements.",
    inclusions: [
      "Dust removal from accessible ledges and surfaces",
      "Vacuuming and floor cleaning suited to the floor finish",
      "Cleaning of accessible windows and interior glass",
      "Kitchen and bathroom surface cleaning by prior agreement",
    ],
    exclusions: [
      "Bulk rubble, construction waste, or hazardous-material removal",
      "Scraping that could damage paint, glass, or delicate finishes",
      "Repair or restoration work",
    ],
    pricing: [
      { option: "Post-renovation cleaning", duration: "Depends on site condition", price: "Request a quote" },
    ],
    faqs: [
      {
        question: "When should I book post-renovation cleaning?",
        answer:
          "Book after dusty work is complete and the space is safe to enter. Share photos and the property size to confirm the scope and estimate.",
      },
    ],
  },
  {
    slug: "marble-floor-polishing",
    title: "Floor & Marble Polishing Services in Mumbai",
    shortTitle: "Floor & Marble Care",
    category: "Floor Care",
    startingPrice: "Request a quote",
    metaTitle: "Floor & Marble Polishing in Mumbai | 24housekeeping",
    metaDescription:
      "Ask about floor cleaning and marble polishing in Mumbai, Thane, Navi Mumbai, or Pune. Treatment is selected after checking the stone and finish.",
    heroSummary:
      "Floor-care options for suitable marble and hard-floor surfaces, with the method chosen after reviewing the material and its condition.",
    quickAnswer:
      "Floor polishing requirements depend on the stone type, existing finish, and level of wear. We assess the surface before recommending routine cleaning, buffing, or a separately quoted restoration treatment.",
    inclusions: [
      "Surface and finish assessment before work",
      "Routine cleaning using a compatible method",
      "Buffing or polishing only when agreed in the quote",
      "Care guidance for the treated floor",
    ],
    exclusions: [
      "Guaranteed removal of deep scratches, etching, or permanent stains",
      "Repair or replacement of damaged tiles",
      "Polishing of surfaces not approved for the selected method",
    ],
    pricing: [
      { option: "Floor-care assessment", duration: "Depends on area", price: "Request a quote" },
    ],
    faqs: [
      {
        question: "Can every floor be machine-polished?",
        answer:
          "No. The material and finish need to be checked first. We confirm an appropriate method and quote before starting.",
      },
    ],
  },
  {
    slug: "mattress-curtain-cleaning",
    title: "Mattress & Curtain Cleaning Services in Mumbai",
    shortTitle: "Mattress & Curtain Cleaning",
    category: "Fabric Care",
    startingPrice: "Request a quote",
    metaTitle: "Mattress & Curtain Cleaning in Mumbai | 24housekeeping",
    metaDescription:
      "Request mattress and curtain cleaning in Mumbai, Thane, Navi Mumbai, or Pune. Cleaning method depends on fabric, care instructions, and condition.",
    heroSummary:
      "Careful vacuuming and suitable fabric-cleaning options for mattresses and curtains, subject to material and care-label checks.",
    quickAnswer:
      "Mattress and curtain cleaning starts with checking the fabric, care instructions, stains, and access. The team confirms the suitable method and expected drying requirements before the appointment.",
    inclusions: [
      "Dry vacuuming of accessible fabric surfaces",
      "Spot treatment where the fabric allows",
      "Steam or wet treatment only when suitable and agreed",
      "Care and drying guidance after service",
    ],
    exclusions: [
      "Guarantees against permanent stains, dye transfer, or fabric damage",
      "Curtain removal or rehanging unless agreed in advance",
      "Repairs to fabric or mattress structure",
    ],
    pricing: [
      { option: "Mattress or curtain cleaning", duration: "Depends on size and fabric", price: "Request a quote" },
    ],
    faqs: [
      {
        question: "Do curtains need to be removed before cleaning?",
        answer:
          "It depends on the fabric, access, and selected method. Confirm the curtain type and installation when requesting a quote.",
      },
    ],
  },
  {
    slug: "water-tank-cleaning",
    title: "Water Tank Cleaning Services in Mumbai",
    shortTitle: "Water Tank Cleaning",
    category: "Water Hygiene",
    startingPrice: "Request a quote",
    metaTitle: "Water Tank Cleaning in Mumbai | 24housekeeping",
    metaDescription:
      "Request overhead or underground water tank cleaning in Mumbai, Thane, Navi Mumbai, or Pune. Tank access, capacity, and scope are confirmed first.",
    heroSummary:
      "Cleaning options for accessible overhead and underground tanks, planned around tank capacity, access, and site safety.",
    quickAnswer:
      "Water tank cleaning is quoted after confirming tank type, size, access, and site conditions. The service scope and any water-supply interruption are discussed before scheduling.",
    inclusions: [
      "Pre-service review of tank access and capacity",
      "Cleaning of agreed accessible tank surfaces",
      "Removal of loosened sediment as specified in the quote",
      "Clear handover of work completed",
    ],
    exclusions: [
      "Tank repairs, waterproofing, or plumbing work",
      "Cleaning where safe access cannot be arranged",
      "Water-quality testing unless separately agreed",
    ],
    pricing: [
      { option: "Water tank cleaning", duration: "Depends on capacity and access", price: "Request a quote" },
    ],
    faqs: [
      {
        question: "What details are needed for a water tank cleaning quote?",
        answer:
          "Share the tank type, approximate capacity, number of tanks, and access details. The team will confirm scope and appointment availability.",
      },
    ],
  },
];

export const HOME_SERVICE_PRIORITY = [
  "home-deep-cleaning",
  "kitchen-deep-cleaning",
  "bathroom-descaling-sanitization",
  "sofa-carpet-cleaning",
  "move-in-out-cleaning",
  "corporate-housekeeping",
  "post-renovation-cleaning",
  "marble-floor-polishing",
  "mattress-curtain-cleaning",
  "water-tank-cleaning",
] as const;

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}