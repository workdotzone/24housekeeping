export interface HomeServiceItem {
  id: number;
  title: string;
  slug: string;
  category: string;
  price: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

export const TWELVE_SERVICES: HomeServiceItem[] = [
  {
    id: 1,
    title: "Full Home Deep Cleaning",
    slug: "/services/home-deep-cleaning",
    category: "Residential",
    price: "Starts ₹2,499",
    image: "/service1.png",
    imageAlt: "24 Housekeeping crew performing full home deep cleaning in a Mumbai apartment",
    summary:
      "Complete top-to-bottom mechanized cleaning for 1 BHK, 2 BHK, 3 BHK, and 4 BHK flats covering floors, walls, fans, windows, kitchen, and bathrooms.",
    highlights: [
      "Single-disc floor scrubbing & vacuuming",
      "Window tracks, grills & balcony washing",
      "Eco-friendly, child- & pet-safe chemicals",
    ],
  },
  {
    id: 2,
    title: "Corporate & Office Housekeeping",
    slug: "/services/corporate-housekeeping",
    category: "Commercial",
    price: "Custom AMC",
    image: "/service1.png",
    imageAlt: "Uniformed corporate housekeeping staff cleaning an office workspace in Mumbai",
    summary:
      "Daily, weekly, and 24/7 facility housekeeping for IT parks, corporate offices, clinics, banks, and retail showrooms across Mumbai, Thane, and Pune.",
    highlights: [
      "Police-verified, uniformed in-house staff",
      "Workstation, pantry & washroom hygiene",
      "Dedicated supervisor & attendance logs",
    ],
  },
  {
    id: 3,
    title: "Sofa & Carpet Shampooing",
    slug: "/services/sofa-carpet-cleaning",
    category: "Upholstery",
    price: "Starts ₹799",
    image: "/service1.png",
    imageAlt: "Deep injection-extraction sofa and carpet shampooing service in Mumbai",
    summary:
      "Fabric-safe dry vacuuming, foam shampooing, and hot-water extraction to remove deep dust mites, sweat odors, pet hair, and tough food stains.",
    highlights: [
      "Fabric, leatherette & suede-safe treatment",
      "99% allergen & dust-mite extraction",
      "Fast 2–3 hour air-drying process",
    ],
  },
  {
    id: 4,
    title: "Kitchen & Chimney Deep Cleaning",
    slug: "/services/kitchen-bathroom-cleaning",
    category: "Kitchen Care",
    price: "Starts ₹1,299",
    image: "/service1.png",
    imageAlt: "Heavy grease removal and kitchen cabinet degreasing by 24 Housekeeping Mumbai",
    summary:
      "Heavy oil and carbon degreasing for modular kitchen cabinets, tiles, gas hob, exhaust fan, chimney filter, sink, and granite countertops.",
    highlights: [
      "Stubborn oil & soot removal from tiles",
      "Cabinet exterior & interior sanitization",
      "Food-grade, non-toxic degreasers",
    ],
  },
  {
    id: 5,
    title: "Move-In / Move-Out Cleaning",
    slug: "/services/move-in-out-cleaning",
    category: "Relocation",
    price: "Starts ₹2,199",
    image: "/service1.png",
    imageAlt: "Empty flat move-in and move-out deep cleaning service in Thane and Mumbai",
    summary:
      "Thorough sanitization of empty apartments and villas before shifting in or handing over keys to landlords for hassle-free deposit recovery.",
    highlights: [
      "Wardrobe, loft & storage interior wiping",
      "Hard-water stain removal in bathrooms",
      "Full floor machine scrubbing & polishing",
    ],
  },
  {
    id: 6,
    title: "Bathroom Descaling & Sanitization",
    slug: "/services/bathroom-sanitization",
    category: "Hygiene",
    price: "Starts ₹499",
    image: "/service1.png",
    imageAlt: "Bathroom tile descaling and glass partition hard-water stain removal in Mumbai",
    summary:
      "Deep removal of yellow hard-water scaling, soap scum, and grout fungus from wall tiles, WC, washbasin, glass cubicles, and chrome fittings.",
    highlights: [
      "Non-acidic descaling safe for CP fittings",
      "Glass partition watermark removal",
      "Hospital-grade germ & odor disinfection",
    ],
  },
  {
    id: 7,
    title: "Post-Renovation & Paint Stain Cleaning",
    slug: "/services/post-renovation-cleaning",
    category: "Post-Work",
    price: "Starts ₹3,499",
    image: "/service1.png",
    imageAlt: "Post-renovation cement dust and paint spot removal cleaning in Mumbai",
    summary:
      "Specialized removal of fine cement dust, POP residue, paint droplets, and adhesive marks after interior carpentry or painting work.",
    highlights: [
      "Scratch-free paint & putty spot scraping",
      "Industrial HEPA vacuuming of fine dust",
      "Glass, wood & marble-safe restoration",
    ],
  },
  {
    id: 8,
    title: "Marble & Floor Polishing",
    slug: "/services/marble-floor-polishing",
    category: "Floor Care",
    price: "Starts ₹18/sq.ft",
    image: "/service1.png",
    imageAlt: "Italian marble diamond polishing and floor buffing service in Mumbai",
    summary:
      "Diamond grinding, crystallization, and mirror-finish buffing for Italian marble, Kota, granite, and vitrified floors to restore original shine.",
    highlights: [
      "Removes dullness, etching & light scratches",
      "Mirror-gloss Italian & Indian marble finish",
      "Dust-free wet diamond pad machinery",
    ],
  },
  {
    id: 9,
    title: "Water Tank Cleaning & Disinfection",
    slug: "/services/water-tank-cleaning",
    category: "Water Hygiene",
    price: "Starts ₹999",
    image: "/service1.png",
    imageAlt: "Mechanized overhead and underground water tank cleaning in Mumbai societies",
    summary:
      "6-stage mechanized dewatering, high-pressure jet washing, sludge removal, and UV/anti-bacterial treatment for residential and society tanks.",
    highlights: [
      "High-pressure rotary jet wall cleaning",
      "Algae, silt & biofilm complete extraction",
      "Safe for overhead & underground tanks",
    ],
  },
  {
    id: 10,
    title: "Mattress & Curtain Sanitization",
    slug: "/services/mattress-curtain-cleaning",
    category: "Bedroom Care",
    price: "Starts ₹599",
    image: "/service1.png",
    imageAlt: "Steam sanitization and dry vacuuming of mattresses and curtains in Mumbai",
    summary:
      "Deep HEPA suction and steam sanitization for single/double mattresses and hanging curtains to eliminate dust mites, allergens, and musty odors.",
    highlights: [
      "On-site curtain steam cleaning (no removal)",
      "Mattress stain & sweat odor neutralization",
      "Ideal for allergy-sensitive families",
    ],
  },
  {
    id: 11,
    title: "Glass & Facade Cleaning",
    slug: "/services/glass-facade-cleaning",
    category: "Exterior",
    price: "Starts ₹1,499",
    image: "/service1.png",
    imageAlt: "Streak-free glass window and commercial facade cleaning in Mumbai",
    summary:
      "Streak-free cleaning of high-rise balcony glass, French windows, showroom fronts, and commercial ACP/glass facades using telescopic tools.",
    highlights: [
      "Hard-water & monsoon grime removal",
      "Streak-free microfiber & squeegee finish",
      "Trained safety-harness crew for heights",
    ],
  },
  {
    id: 12,
    title: "Balcony, Terrace & Pigeon Net Cleaning",
    slug: "/services/balcony-terrace-cleaning",
    category: "Outdoor Care",
    price: "Starts ₹699",
    image: "/service1.png",
    imageAlt: "High-pressure balcony floor washing and pigeon dropping sanitization in Mumbai",
    summary:
      "High-pressure jet washing and anti-bacterial disinfection of balconies, terraces, AC outdoor units, and pigeon droppings for a fresh outdoor space.",
    highlights: [
      "Pigeon dropping scraping & disinfection",
      "Moss, algae & monsoon stain removal",
      "Drain unclogging & railing wiping",
    ],
  },
];