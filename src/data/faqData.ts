export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "pricing-booking",
    title: "Pricing & Booking",
    items: [
      {
        question: "How much does home deep cleaning cost in Mumbai?",
        answer:
          "Home deep cleaning starts at ₹2,499 for a 1 BHK, ₹3,499 for a 2 BHK, and ₹4,999 for a 3 BHK. Exact pricing depends on carpet area, furnishing level, and optional add-ons like sofa shampooing or chimney degreasing.",
      },
      {
        question: "Are there any hidden charges after the team arrives?",
        answer:
          "No. We confirm the final quote before starting work. Extra charges only apply if you request additional services on the spot, such as extra bathroom descaling or carpet shampooing.",
      },
      {
        question: "Can I book same-day or weekend cleaning?",
        answer:
          "Yes. We operate 24/7 for bookings and offer same-day as well as Saturday/Sunday slots across Mumbai, Thane, Navi Mumbai, and Pune at standard rates.",
      },
      {
        question: "What is your cancellation or rescheduling policy?",
        answer:
          "You can reschedule or cancel free of charge up to 4 hours before your scheduled slot by calling or messaging us on WhatsApp.",
      },
    ],
  },
  {
    id: "cleaning-process",
    title: "Cleaning Process & Equipment",
    items: [
      {
        question: "Do I need to provide cleaning machines, buckets, or chemicals?",
        answer:
          "No. Our crew arrives with commercial single-disc floor scrubbers, wet-and-dry HEPA vacuum cleaners, steam sanitizers, microfibre cloths, and eco-friendly cleaning agents. We only need basic water and electricity access.",
      },
      {
        question: "How long does a full home deep cleaning take?",
        answer:
          "A 1 BHK typically takes 4 to 5 hours, a 2 BHK takes 5 to 6 hours, and a 3 BHK takes 6 to 8 hours depending on the condition of the kitchen, bathrooms, and windows.",
      },
      {
        question: "Will deep cleaning remove hard-water stains from bathroom glass and taps?",
        answer:
          "Yes. We use non-acidic, chrome-safe descalers that break down white hard-water deposits on glass partitions, taps, and tiles without corroding the finish.",
      },
      {
        question: "Do you move heavy furniture like wardrobes and beds?",
        answer:
          "We move light furniture like chairs, center tables, and dining tables to scrub underneath. Heavy wardrobes and double beds are cleaned around and underneath with vacuum nozzles unless empty and safe to slide.",
      },
    ],
  },
  {
    id: "safety-staff",
    title: "Staff Verification & Surface Safety",
    items: [
      {
        question: "Are your cleaners background-verified?",
        answer:
          "Yes. Every technician and supervisor at 24 Housekeeping is an in-house, police-verified employee carrying a valid company ID for smooth society and MyGate entry.",
      },
      {
        question: "Are the cleaning chemicals safe for kids, elders, and pets?",
        answer:
          "Yes. We use government-approved, biodegradable, pH-neutral cleaning solutions that leave no harsh acid fumes and are safe for children and pets immediately after drying.",
      },
      {
        question: "What if I am not satisfied with a specific area after cleaning?",
        answer:
          "Every job ends with a supervisor walkthrough. If any corner, tile, or window track is missed, our team re-cleans it on the spot at zero extra cost.",
      },
    ],
  },
  {
    id: "corporate-amc",
    title: "Corporate Housekeeping & AMC",
    items: [
      {
        question: "Do you provide monthly housekeeping staff for offices and clinics?",
        answer:
          "Yes. We supply uniformed, trained housekeeping staff on monthly and annual maintenance contracts (AMC) for corporate offices, IT parks, hospitals, schools, and retail showrooms.",
      },
      {
        question: "What happens if an assigned office janitor takes leave?",
        answer:
          "Every corporate AMC includes guaranteed backup staff from our local hub so your workplace hygiene is never disrupted.",
      },
    ],
  },
];

export const ALL_FAQS: FaqItem[] = FAQ_CATEGORIES.flatMap((cat) => cat.items);