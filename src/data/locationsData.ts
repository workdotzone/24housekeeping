export interface LocationFAQ {
  question: string;
  answer: string;
}

export interface LocationItem {
  slug: string;
  name: string;
  region: string;
  responseTime: string;
  metaTitle: string;
  metaDescription: string;
  heroSummary: string;
  localInsight: string;
  nearbyLocalities: string[];
  faqs: LocationFAQ[];
}

export const LOCATIONS_DATA: LocationItem[] = [
  {
    slug: "mumbai",
    name: "Mumbai",
    region: "Mumbai Metropolitan Region",
    responseTime: "Same-day crew dispatch",
    metaTitle: "Housekeeping & Home Deep Cleaning Services in Mumbai | 24 Housekeeping",
    metaDescription:
      "Book 24/7 home deep cleaning, sofa shampooing & corporate housekeeping in Mumbai. Police-verified staff, mechanized scrubbing & transparent rates.",
    heroSummary:
      "End-to-end residential deep cleaning and daily corporate housekeeping across South Mumbai, Western Suburbs, and Central Suburbs.",
    localInsight:
      "Mumbai's coastal humidity and monsoon dampness accelerate tile grout staining, kitchen grease buildup, and upholstery dust mites. Our locally stationed Mumbai teams carry commercial single-disc scrubbers and non-acidic descalers tailored for high-rise apartments and commercial offices.",
    nearbyLocalities: ["Dahisar", "Borivali", "Andheri", "Bandra", "Powai", "Dadar", "Lower Parel", "Worli"],
    faqs: [
      {
        question: "Do you offer same-day home deep cleaning in Mumbai?",
        answer:
          "Yes, we have multiple crews stationed across Western and Central Mumbai for same-day and weekend cleaning slots.",
      },
      {
        question: "What is the starting price for deep cleaning in Mumbai?",
        answer:
          "Home deep cleaning in Mumbai starts at ₹2,499 for a 1 BHK and ₹3,499 for a 2 BHK, including all machines and eco-friendly chemicals.",
      },
    ],
  },
  {
    slug: "dahisar",
    name: "Dahisar",
    region: "Western Suburbs, Mumbai",
    responseTime: "Within 60–90 minutes",
    metaTitle: "Home Deep Cleaning & Housekeeping in Dahisar East & West",
    metaDescription:
      "Fastest home deep cleaning, kitchen degreasing & office housekeeping in Dahisar East and West. Head office located in Ratan Nagar, Dahisar (E).",
    heroSummary:
      "Direct dispatch from our Dahisar East head office for 1BHK–4BHK flats, societies, and commercial shops in Dahisar East and West.",
    localInsight:
      "With our head office situated in Ratan Nagar, Dahisar East, residents and businesses across Dahisar enjoy priority scheduling, zero travel surcharge, and rapid supervisor support for both one-time deep cleans and society housekeeping.",
    nearbyLocalities: ["Ratan Nagar", "Anand Nagar", "Rawalpada", "Dahisar Check Naka", "IC Colony", "Mira Road"],
    faqs: [
      {
        question: "How quickly can your team reach Dahisar East or West?",
        answer:
          "Since our main hub is in Dahisar East, we can dispatch a verified cleaning crew within 60 to 90 minutes for urgent bookings.",
      },
    ],
  },
  {
    slug: "borivali",
    name: "Borivali",
    region: "Western Suburbs, Mumbai",
    responseTime: "Same-day dispatch",
    metaTitle: "Home Deep Cleaning & Housekeeping Services in Borivali",
    metaDescription:
      "Trusted 1BHK, 2BHK & 3BHK home deep cleaning, sofa cleaning & corporate housekeeping in Borivali East and West. Verified staff.",
    heroSummary:
      "Mechanized flat deep cleaning, sofa sanitization, and society housekeeping across Borivali East and West.",
    localInsight:
      "From gated residential towers in Borivali West to commercial spaces near Western Express Highway, our teams specialize in hard-water bathroom descaling, balcony pigeon-droppings sanitization, and full move-in cleaning.",
    nearbyLocalities: ["IC Colony", "Shimpoli", "Gorai", "Charkop", "Magathane", "Nancy Colony"],
    faqs: [
      {
        question: "Do you clean furnished flats in Borivali without damaging woodwork?",
        answer:
          "Yes. Our cleaners use pH-neutral, non-abrasive solutions that safely clean modular kitchens, laminates, and marble floors.",
      },
    ],
  },
  {
    slug: "kandivali",
    name: "Kandivali",
    region: "Western Suburbs, Mumbai",
    responseTime: "Same-day dispatch",
    metaTitle: "Home Deep Cleaning & Housekeeping Services in Kandivali",
    metaDescription:
      "Book professional home deep cleaning, kitchen degreasing & sofa shampooing in Kandivali East (Thakur Village/Complex) and West.",
    heroSummary:
      "Thorough deep cleaning and housekeeping for Thakur Village, Thakur Complex, Mahavir Nagar, and Charkop residences.",
    localInsight:
      "High-rise townships in Kandivali East and West frequently deal with fine highway dust and hard-water stains. Our crew uses high-suction HEPA vacuums and steam sanitizers to restore spotless interiors.",
    nearbyLocalities: ["Thakur Village", "Thakur Complex", "Mahavir Nagar", "Lokhandwala Township", "Charkop"],
    faqs: [
      {
        question: "Are your staff allowed inside gated societies in Thakur Village?",
        answer:
          "Yes, all our staff carry government IDs and company uniforms for smooth MyGate and society security verification.",
      },
    ],
  },
  {
    slug: "malad",
    name: "Malad",
    region: "Western Suburbs, Mumbai",
    responseTime: "Same-day dispatch",
    metaTitle: "Home Deep Cleaning & Corporate Housekeeping in Malad",
    metaDescription:
      "24/7 home deep cleaning & Mindspace corporate office housekeeping in Malad West and East. Verified crew & upfront pricing.",
    heroSummary:
      "Residential deep cleaning and IT-park corporate housekeeping across Malad West, Mindspace, Orlem, and Malad East.",
    localInsight:
      "Serving both Mindspace corporate offices and residential societies in Malad West and East, we deliver weekend office deep cleans, daily janitor AMCs, and full apartment sanitization.",
    nearbyLocalities: ["Mindspace", "Orlem", "Evershine Nagar", "Marve Road", "Dindoshi", "Kurar Village"],
    faqs: [
      {
        question: "Do you offer weekend office cleaning in Malad Mindspace?",
        answer:
          "Yes, we schedule after-hours and weekend deep cleaning for corporate offices so your workday is never interrupted.",
      },
    ],
  },
  {
    slug: "andheri",
    name: "Andheri",
    region: "Western Suburbs, Mumbai",
    responseTime: "Same-day dispatch",
    metaTitle: "Home Deep Cleaning & Office Housekeeping in Andheri East & West",
    metaDescription:
      "Top-rated home deep cleaning, sofa cleaning & office housekeeping in Andheri West (Lokhandwala, Versova) and Andheri East (SEEPZ, Marol).",
    heroSummary:
      "Specialized apartment deep cleaning and commercial office housekeeping across Andheri East and Andheri West.",
    localInsight:
      "Whether it is a luxury apartment in Lokhandwala or a corporate floor in MIDC and SEEPZ, our Andheri crews bring commercial-grade machines for fast, noise-controlled, and thorough sanitization.",
    nearbyLocalities: ["Lokhandwala", "Versova", "DN Nagar", "Marol", "Chakala", "SEEPZ", "Saki Naka"],
    faqs: [
      {
        question: "Can I book sofa and kitchen cleaning together in Andheri?",
        answer:
          "Yes, combo packages for kitchen, bathroom, and sofa shampooing are available at discounted rates across Andheri.",
      },
    ],
  },
  {
    slug: "bandra",
    name: "Bandra",
    region: "Western Suburbs, Mumbai",
    responseTime: "Same-day dispatch",
    metaTitle: "Home Deep Cleaning & Luxury Housekeeping Services in Bandra",
    metaDescription:
      "Premium home deep cleaning, marble polishing & corporate housekeeping in Bandra West, Bandra East & BKC. Verified in-house staff.",
    heroSummary:
      "Surface-safe deep cleaning, upholstery care, and executive office housekeeping in Bandra West, Bandra East, and BKC.",
    localInsight:
      "Homes in Bandra West and offices in BKC require delicate care for Italian marble, wooden flooring, and designer upholstery. Our senior crew uses non-acidic, surface-tested agents with zero harsh odour.",
    nearbyLocalities: ["Pali Hill", "Carter Road", "Linking Road", "BKC", "Kalanagar", "Khar West"],
    faqs: [
      {
        question: "Do you handle Italian marble and wooden floor cleaning in Bandra?",
        answer:
          "Yes, we use soft-pad mechanized buffing and pH-neutral stone cleaners specifically designed for marble and hardwood floors.",
      },
    ],
  },
  {
    slug: "powai",
    name: "Powai",
    region: "Central Suburbs, Mumbai",
    responseTime: "Same-day dispatch",
    metaTitle: "Home Deep Cleaning & Office Housekeeping in Powai, Mumbai",
    metaDescription:
      "Book 2BHK/3BHK deep cleaning, move-in cleaning & corporate housekeeping in Hiranandani Gardens, Chandivali & Powai.",
    heroSummary:
      "Complete residential deep cleaning and corporate facility housekeeping for Hiranandani Gardens, Lake Homes, and Chandivali.",
    localInsight:
      "Powai's lakeside humidity and high-rise apartments need periodic deep cleaning to prevent mould and limescale. We serve both families and IT offices across Hiranandani Business Park and Chandivali.",
    nearbyLocalities: ["Hiranandani Gardens", "Chandivali", "Nahar Amrit Shakti", "Vikhroli", "Kanjurmarg"],
    faqs: [
      {
        question: "Do you provide move-in cleaning for rented flats in Hiranandani Powai?",
        answer:
          "Yes, our move-in package covers empty-flat scrubbing, wardrobe sanitization, and kitchen/bathroom disinfection before you shift.",
      },
    ],
  },
  {
    slug: "thane",
    name: "Thane",
    region: "Thane District",
    responseTime: "Same-day dispatch",
    metaTitle: "Home Deep Cleaning & Housekeeping Services in Thane West & East",
    metaDescription:
      "Affordable home deep cleaning, sofa cleaning & office housekeeping in Thane (Ghodbunder Road, Hiranandani Estate, Majiwada).",
    heroSummary:
      "Full-home deep cleaning, post-renovation scrubbing, and commercial housekeeping across Thane West and Thane East.",
    localInsight:
      "With rapid residential growth along Ghodbunder Road, Majiwada, and Kolshet, our Thane teams frequently handle post-renovation paint-spot removal, new-flat move-in cleaning, and regular 2BHK/3BHK deep cleans.",
    nearbyLocalities: ["Ghodbunder Road", "Hiranandani Estate", "Majiwada", "Kolshet", "Vasant Vihar", "Wagle Estate"],
    faqs: [
      {
        question: "Is there any extra travel charge for Ghodbunder Road, Thane?",
        answer:
          "No. Our Thane service pricing is all-inclusive with zero hidden travel fees.",
      },
    ],
  },
  {
    slug: "navi-mumbai",
    name: "Navi Mumbai",
    region: "Navi Mumbai",
    responseTime: "Same-day dispatch",
    metaTitle: "Home Deep Cleaning & Housekeeping Services in Navi Mumbai",
    metaDescription:
      "Book verified home deep cleaning & corporate housekeeping in Vashi, Nerul, Kharghar, Seawoods, Airoli & Panvel.",
    heroSummary:
      "Comprehensive home deep cleaning and IT-park housekeeping across Vashi, Nerul, Seawoods, Kharghar, and Airoli.",
    localInsight:
      "From spacious apartments in Kharghar and Seawoods to corporate offices in Airoli Mindspace and Vashi, our Navi Mumbai teams deliver punctual, checklist-driven cleaning with commercial machinery.",
    nearbyLocalities: ["Vashi", "Nerul", "Seawoods", "Kharghar", "Airoli", "Belapur", "Sanpada", "Panvel"],
    faqs: [
      {
        question: "Which nodes in Navi Mumbai do you cover?",
        answer:
          "We cover all major nodes including Vashi, Sanpada, Nerul, Seawoods, CBD Belapur, Kharghar, Airoli, and Panvel.",
      },
    ],
  },
  {
    slug: "palghar",
    name: "Palghar",
    region: "Palghar District",
    responseTime: "Scheduled & next-day slots",
    metaTitle: "Home Deep Cleaning & Housekeeping Services in Palghar & Vasai-Virar",
    metaDescription:
      "Reliable home deep cleaning, water tank cleaning & factory/office housekeeping in Palghar, Vasai, Virar & Boisar.",
    heroSummary:
      "Residential deep cleaning, water tank sanitization, and industrial/office housekeeping across Palghar, Vasai, Virar, and Boisar.",
    localInsight:
      "We extend our Mumbai-grade cleaning standards, mechanized floor scrubbers, and verified teams to residential townships and industrial offices across Vasai, Virar, Boisar, and Palghar.",
    nearbyLocalities: ["Vasai", "Virar", "Nalasopara", "Boisar", "Palghar West", "Dahanu"],
    faqs: [
      {
        question: "Do you provide industrial and office housekeeping in Boisar MIDC?",
        answer:
          "Yes, we offer both one-time deep cleaning and monthly housekeeping contracts for factories and offices in Boisar and Palghar.",
      },
    ],
  },
  {
    slug: "pune",
    name: "Pune",
    region: "Pune Metropolitan Region",
    responseTime: "Same-day & next-day dispatch",
    metaTitle: "Home Deep Cleaning & Corporate Housekeeping Services in Pune",
    metaDescription:
      "Book 1BHK, 2BHK & 3BHK home deep cleaning, sofa cleaning & office housekeeping in Pune (Hinjewadi, Baner, Wakad, Kharadi, Kothrud).",
    heroSummary:
      "Professional residential deep cleaning and IT-park housekeeping across Baner, Wakad, Hinjewadi, Kharadi, and Viman Nagar.",
    localInsight:
      "Our Pune cleaning crews serve busy IT professionals and families across Pimpri-Chinchwad and Pune City, offering hassle-free weekend deep cleans, move-in/move-out packages, and office AMCs.",
    nearbyLocalities: ["Baner", "Wakad", "Hinjewadi", "Kharadi", "Viman Nagar", "Kothrud", "Hadapsar", "Koregaon Park"],
    faqs: [
      {
        question: "Can I book weekend home deep cleaning in Hinjewadi or Wakad?",
        answer:
          "Yes, Saturday and Sunday slots are available across Pune and PCMC at standard rates.",
      },
    ],
  },
];

const AREA_GROUPS = [
  {
    region: "Mumbai Western Suburbs",
    context:
      "Homes and workspaces across Mumbai's western suburbs can have different floor finishes, access needs, and cleaning scopes.",
    slugs: [
      "andheri",
      "bandra",
      "borivali",
      "dahisar",
      "goregaon",
      "jogeshwari",
      "juhu",
      "kandivali",
      "khar",
      "malad",
      "santacruz",
      "vile-parle",
    ],
  },
  {
    region: "South and Central Mumbai",
    context:
      "South and Central Mumbai include a mix of apartments, older buildings, offices, and shared residential spaces.",
    slugs: [
      "bhandup",
      "byculla",
      "chembur",
      "churchgate",
      "colaba",
      "dadar",
      "ghatkopar",
      "govandi",
      "grant-road",
      "kanjurmarg",
      "kurla",
      "lower-parel",
      "mahalaxmi",
      "mahim",
      "malabar-hill",
      "marine-lines",
      "matunga",
      "mulund",
      "mumbai-central",
      "parel",
      "prabhadevi",
      "powai",
      "sion",
      "vidyavihar",
      "vikhroli",
      "wadala-east",
      "worli",
    ],
  },
  {
    region: "Mira-Bhayandar and Vasai-Virar",
    context:
      "Residential societies, apartments, and local businesses across this western MMR corridor have varied cleaning requirements.",
    slugs: [
      "bhayandar",
      "mira-road",
      "naigaon",
      "nalasopara",
      "vasai",
      "virar",
    ],
  },
  {
    region: "Thane and Kalyan-Dombivli",
    context:
      "This wider Thane district area includes apartments, housing societies, and commercial premises with varied service needs.",
    slugs: [
      "ambernath",
      "badlapur",
      "bhiwandi",
      "dombivli",
      "kalwa",
      "kalyan",
      "mumbra",
      "thane",
      "ulhasnagar",
    ],
  },
  {
    region: "Navi Mumbai",
    context:
      "Navi Mumbai's residential societies, high-rise apartments, and office spaces need cleaning plans matched to the property and surfaces.",
    slugs: [
      "airoli",
      "belapur",
      "ghansoli",
      "kalamboli",
      "kamothe",
      "kharghar",
      "kopar-khairane",
      "nerul",
      "navi-mumbai",
      "panvel",
      "sanpada",
      "seawoods",
      "ulwe",
      "vashi",
    ],
  },
  {
    region: "Pune Metropolitan Region",
    context:
      "Pune-area apartments, independent homes, and offices call for a cleaning scope suited to the property and requested service.",
    slugs: [
      "aundh",
      "baner",
      "hadapsar",
      "hinjewadi",
      "kharadi",
      "kothrud",
      "pimpri-chinchwad",
      "pune",
    ],
  },
] as const;

const AREA_NAME_OVERRIDES: Record<string, string> = {
  "kopar-khairane": "Kopar Khairane",
  "lower-parel": "Lower Parel",
  "malabar-hill": "Malabar Hill",
  "marine-lines": "Marine Lines",
  "mira-road": "Mira Road",
  "mumbai-central": "Mumbai Central",
  "navi-mumbai": "Navi Mumbai",
  "pimpri-chinchwad": "Pimpri-Chinchwad",
  "vile-parle": "Vile Parle",
  "wadala-east": "Wadala East",
};

function getAreaName(slug: string): string {
  return (
    AREA_NAME_OVERRIDES[slug] ||
    slug.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())
  );
}

const ADDITIONAL_LOCATIONS: LocationItem[] = AREA_GROUPS.flatMap((group) =>
  group.slugs.map((slug) => {
    const name = getAreaName(slug);
    const nearbyLocalities = group.slugs
      .filter((nearbySlug) => nearbySlug !== slug)
      .slice(0, 5)
      .map(getAreaName);

    return {
      slug,
      name,
      region: group.region,
      responseTime: "Availability confirmed at booking",
      metaTitle: `Housekeeping & Deep Cleaning in ${name} | 24housekeeping`,
      metaDescription: `Book home deep cleaning, sofa cleaning, kitchen and bathroom cleaning in ${name}. Confirm service scope, appointment availability and quote for your address.`,
      heroSummary: `Arrange home deep cleaning, sofa and carpet care, kitchen and bathroom cleaning, or office housekeeping in ${name}. Share your address and requirements to confirm the right service and appointment.`,
      localInsight: `${group.context} For ${name}, tell us the property type and whether you need home deep cleaning, sofa or carpet care, kitchen or bathroom cleaning, or office housekeeping. We confirm the service scope, available appointment, and quote for your address before booking.`,
      nearbyLocalities,
      faqs: [
        {
          question: `What cleaning services can I book in ${name}?`,
          answer: `You can ask about home deep cleaning, sofa and carpet cleaning, kitchen and bathroom cleaning, and office housekeeping in ${name}. The exact scope depends on the property and service selected.`,
        },
        {
          question: `How do I confirm a cleaning appointment in ${name}?`,
          answer: `Share your address, property type, and requested service with 24housekeeping. The team will confirm appointment availability, the agreed scope, and the quote before you book.`,
        },
      ],
    };
  })
);

export const ALL_LOCATIONS_DATA: LocationItem[] = Array.from(
  new Map(
    [...ADDITIONAL_LOCATIONS, ...LOCATIONS_DATA].map((location) => [
      location.slug,
      location,
    ])
  ).values()
);

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return ALL_LOCATIONS_DATA.find((loc) => loc.slug === slug);
}