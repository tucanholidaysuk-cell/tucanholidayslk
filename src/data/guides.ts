import type { ArtworkTheme } from "./destinations";

export interface TravelGuide {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  readTime: string;
  updatedDate: string;
  artwork: ArtworkTheme;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  relatedPackageSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export const GUIDES: TravelGuide[] = [
  {
    slug: "visa-free-and-visa-on-arrival-countries-for-sri-lankans",
    title: "Visa-Free & Visa-on-Arrival Countries for Sri Lankan Passport Holders (2026 Guide)",
    shortTitle: "Visa-Free & VoA Countries (2026)",
    category: "Visa Intelligence",
    readTime: "6 min read",
    updatedDate: "2026-11-15",
    artwork: "maldives",
    excerpt:
      "Tired of embassy queues? Discover the top holiday destinations where Sri Lankans enjoy visa-free entry, free Visa on Arrival, or 3-day digital e-Visas.",
    seoTitle: "Visa-Free & Visa on Arrival Countries for Sri Lankans 2026 | Complete Guide",
    seoDescription:
      "Updated 2026 guide to visa-free countries, Visa on Arrival (VoA) & fast e-Visa destinations for Sri Lankan passport holders—Maldives, Malaysia, Thailand, Bali, Nepal & Baku.",
    keywords: [
      "visa free countries for Sri Lankan passport",
      "countries with visa on arrival for Sri Lankans",
      "easy visa countries from Sri Lanka",
    ],
    sections: [
      {
        heading: "1. Top Visa-Free & Easy-Entry Destinations Closest to Colombo (CMB)",
        paragraphs: [
          "For Sri Lankan passport holders, visa paperwork is often the biggest barrier to spontaneous travel. Fortunately, several premier holiday hubs across South and Southeast Asia welcome Sri Lankans with zero embassy visits.",
          "Before flying out of Bandaranaike International Airport (CMB), ensure your passport has at least 6 months validity, carry printed hotel vouchers and return flight tickets, and complete mandatory digital pre-arrival cards (like Malaysia's MDAC or Maldives' IMUGA).",
        ],
        bullets: [
          "Maldives: Free 30-day Visa on Arrival (1 hr 15 mins direct from CMB) + IMUGA form.",
          "Malaysia: 30-day Visa-Free entry (3 hrs 30 mins direct from CMB) + complimentary MDAC form.",
          "Thailand: 60-day tourist entry facilitation / TDAC digital arrival registration (3 hrs 35 mins direct).",
          "Singapore (Authorised e-Visa): No personal embassy visit needed—TuCan files Form 14A in 4–6 days.",
          "Nepal: Visa on Arrival at Kathmandu (KTM) airport—popular for Pokhara & Himalayan snow trips.",
        ],
      },
      {
        heading: "2. Fast Online e-Visas (Zero Embassy Visits)",
        paragraphs: [
          "If you want to go beyond short-haul staples without stepping foot into VFS or an embassy, fast digital e-Visas open up Bali, Vietnam, Dubai, India, and Baku (Azerbaijan) in 3 to 5 working days.",
        ],
        bullets: [
          "Bali (Indonesia): Pre-pay e-VOA online or at Denpasar arrival counter.",
          "Dubai (UAE): 30-day tourist e-Visa issued in 3–5 working days via TuCan Holidays.",
          "Azerbaijan (Baku): ASAN e-Visa approved in 3–4 working days—European feel without Schengen.",
          "Vietnam: Official 90-day e-Visa online in 4–6 working days.",
        ],
      },
    ],
    comparisonTable: {
      headers: ["Destination", "Entry Type", "Flight from CMB", "Processing / Notes"],
      rows: [
        ["Maldives", "Free VoA (30 Days)", "1 hr 15 mins Direct", "Submit IMUGA 96 hrs prior"],
        ["Malaysia", "Visa-Free (30 Days)", "3 hrs 30 mins Direct", "Submit MDAC 72 hrs prior"],
        ["Thailand", "60-Day Facilitation", "3 hrs 35 mins Direct", "Confirm return ticket & funds"],
        ["Bali, Indonesia", "e-VOA / VoA", "6 hrs 30 mins (1-stop)", "~IDR 500,000 + Bali Levy"],
        ["Baku, Azerbaijan", "ASAN e-Visa", "7 hrs (via Gulf)", "3–4 working days online"],
        ["Dubai, UAE", "Sponsored e-Visa", "4 hrs 45 mins Direct", "3–5 working days via TuCan"],
      ],
    },
    relatedPackageSlugs: [
      "maldives-4-day-all-inclusive-honeymoon",
      "kuala-lumpur-genting-4-night-family-getaway",
      "baku-azerbaijan-6-day-eurasian-discovery",
    ],
    faqs: [
      {
        question: "Do visa-free countries still ask for return tickets and hotel bookings?",
        answer:
          "Yes! Immigration officers at Kuala Lumpur, Bangkok, and Malé routinely verify confirmed return tickets, hotel reservations, and proof of funds even for visa-free travellers.",
      },
    ],
  },
  {
    slug: "10-best-budget-countries-to-visit-from-sri-lanka",
    title: "Best Budget Countries to Visit from Sri Lanka (With Real LKR Tour Costs)",
    shortTitle: "Best Budget Countries in LKR",
    category: "Budget & LKR Planning",
    readTime: "7 min read",
    updatedDate: "2026-11-18",
    artwork: "malaysia",
    excerpt:
      "Planning an affordable foreign holiday from Colombo? Compare real flight-inclusive LKR budgets across Malaysia, India, Thailand, Nepal, Vietnam & Baku.",
    seoTitle: "Cheapest Countries to Visit from Sri Lanka in LKR (2026 Budget Guide)",
    seoDescription:
      "Discover the cheapest countries to visit from Sri Lanka with transparent LKR package costs. Compare Malaysia (LKR 185k), India (LKR 215k), Thailand (LKR 239k) & Bali.",
    keywords: [
      "cheapest countries to visit from Sri Lanka",
      "budget foreign tours from Sri Lanka",
      "Thailand tour cost from Sri Lanka in rupees",
    ],
    sections: [
      {
        heading: "How to Stretch Your LKR Further on Overseas Holidays",
        paragraphs: [
          "Airfare from Bandaranaike International Airport (CMB) typically accounts for 45–55% of a short-haul international trip's LKR price. Choosing destinations with fierce airline competition (like Kuala Lumpur, Bangkok, Chennai/Delhi, and Malé) keeps total packages below LKR 250,000.",
          "At TuCan Holidays, we lock in group fare blocks and advise on low-shoulder departure weeks outside April Avurudu and December school holidays to save families up to LKR 45,000 per traveller.",
        ],
      },
      {
        heading: "Top Value Tiers Under LKR 300,000",
        paragraphs: [
          "Malaysia leads as the #1 budget-friendly international family destination under LKR 200,000, followed closely by India's Golden Triangle and Bangkok/Pattaya.",
        ],
        bullets: [
          "1. Malaysia (Kuala Lumpur & Genting): From LKR 185,000 (Visa-free + 3.5h direct flight)",
          "2. India (Golden Triangle / Kerala): From LKR 215,000 (Discounted SAARC monument entries)",
          "3. Thailand (Bangkok & Pattaya): From LKR 239,000 (Unbeatable shopping & street food value)",
          "4. Dubai (5-Day City & Desert): From LKR 289,000 (Includes 30-day UAE tourist visa)",
          "5. Bali (Ubud & Seminyak): From LKR 295,000 (Private pool villa luxury at Asian prices)",
        ],
      },
    ],
    comparisonTable: {
      headers: ["Destination", "Typical Duration", "Starting All-In LKR", "Best Value Highlight"],
      rows: [
        ["Malaysia (KL + Genting)", "5 Days / 4 Nights", "LKR 185,000", "Free visa + low KUL airfare"],
        ["India (Golden Triangle)", "6 Days / 5 Nights", "LKR 215,000", "SAARC monument discounts"],
        ["Thailand (BKK + PTY)", "5 Days / 4 Nights", "LKR 239,000", "Pratunam shopping + Safari World"],
        ["Dubai (With Visa)", "5 Days / 4 Nights", "LKR 289,000", "Visa + Desert Safari included"],
        ["Bali (Ubud + Beach)", "6 Days / 5 Nights", "LKR 295,000", "Private pool villa stay"],
      ],
    },
    relatedPackageSlugs: [
      "kuala-lumpur-genting-4-night-family-getaway",
      "india-golden-triangle-6-day-heritage-tour",
      "bangkok-pattaya-5-day-shopping-escape",
    ],
    faqs: [
      {
        question: "Does the LKR price include return flights from Colombo?",
        answer:
          "Yes! All TuCan Holidays package rates displayed in LKR include return economy airfare from Colombo (CMB) with checked baggage and airport taxes.",
      },
    ],
  },
  {
    slug: "thailand-vs-malaysia-which-is-better-for-sri-lankan-families",
    title: "Thailand vs Malaysia: Which Is Better for Sri Lankan Families?",
    shortTitle: "Thailand vs Malaysia for Families",
    category: "Destination Showdown",
    readTime: "5 min read",
    updatedDate: "2026-11-10",
    artwork: "thailand",
    excerpt:
      "Comparing Bangkok & Pattaya against Kuala Lumpur & Genting Highlands on LKR cost, theme parks, Halal/vegetarian food, shopping, and flight comfort.",
    seoTitle: "Thailand vs Malaysia for Sri Lankan Families | LKR Cost & Theme Park Comparison",
    seoDescription:
      "Should your family fly from Colombo to Thailand or Malaysia? Compare LKR tour prices, Halal/Sri Lankan dining, Safari World vs Sunway Lagoon, and visa rules.",
    keywords: [
      "Thailand vs Malaysia for Sri Lankan families",
      "affordable family holiday packages abroad from Sri Lanka",
      "Malaysia tour packages from Sri Lanka",
      "Thailand tour packages from Sri Lanka",
    ],
    sections: [
      {
        heading: "1. Flight Time & Visa Simplicity",
        paragraphs: [
          "Both destinations sit roughly 3 hours and 30 minutes from Colombo with multiple daily direct flights. Malaysia offers pure 30-day visa-free entry (just a 3-minute MDAC online card), while Thailand offers 60-day tourist facilitation with return ticket verification.",
        ],
      },
      {
        heading: "2. Theme Parks, Weather & Dining",
        paragraphs: [
          "Choose Malaysia if you want cool mountain weather at Genting Highlands, effortless English communication everywhere, and 100% Halal dining accessibility—plus easy twin-centre extensions to Singapore.",
          "Choose Thailand if wholesale/fashion shopping (Platinum Mall, Chatuchak), high-energy wildlife shows (Safari World), and tropical island speedboats (Coral Island / Phuket) top your wishlist.",
        ],
      },
    ],
    comparisonTable: {
      headers: ["Category", "Malaysia (KL + Genting)", "Thailand (Bangkok + Pattaya)"],
      rows: [
        ["Starting Package (CMB)", "From LKR 185,000", "From LKR 239,000"],
        ["Top Family Parks", "Sunway Lagoon, Genting SkyWorlds", "Safari World, Dream World, Coral Island"],
        ["Cool Weather Escape", "Yes (Genting Highlands)", "Northern Chiang Mai only"],
        ["English & Halal Access", "Very High everywhere", "Good in tourist/Pratunam zones"],
        ["Shopping Vibe", "Suria KLCC, Pavilion, Outlet malls", "Platinum Fashion Mall, MBK, Night Markets"],
      ],
    },
    relatedPackageSlugs: [
      "kuala-lumpur-genting-4-night-family-getaway",
      "bangkok-pattaya-5-day-shopping-escape",
      "singapore-malaysia-7-day-twin-centre",
    ],
    faqs: [
      {
        question: "Which country is slightly cheaper for a family of four?",
        answer:
          "Malaysia typically saves around LKR 40,000–55,000 per person compared to Bangkok+Pattaya due to ultra-competitive KUL airfares from Colombo.",
      },
    ],
  },
  {
    slug: "best-overseas-honeymoon-destinations-from-colombo",
    title: "Best Overseas Honeymoon Destinations from Colombo (2026 Couple Guide)",
    shortTitle: "Best Honeymoon Destinations",
    category: "Honeymoon & Luxury",
    readTime: "6 min read",
    updatedDate: "2026-11-20",
    artwork: "bali",
    excerpt:
      "From 75-minute Maldives lagoon flights to Bali private pool villas, Baku's European avenues, and Dubai desert luxury—compare top romantic escapes.",
    seoTitle: "Best Overseas Honeymoon Destinations from Colombo | Maldives, Bali & Baku",
    seoDescription:
      "Explore the best overseas honeymoon destinations from Colombo for Sri Lankan couples. Compare Maldives overwater villas, Bali pool villas, Dubai & Azerbaijan budgets.",
    keywords: [
      "overseas honeymoon destinations from Sri Lanka",
      "best overseas honeymoon destinations from Colombo",
      "Maldives honeymoon packages from Sri Lanka",
      "Bali tour packages from Sri Lanka for couples",
    ],
    sections: [
      {
        heading: "1. Quick & Exhaustion-Free Right After Your Wedding",
        paragraphs: [
          "After days of Poruwa ceremonies, Nikah, or church receptions in Sri Lanka, newlyweds rarely want a 14-hour flight immediately. That's why Maldives (1h 15m from CMB) and Bali (easy 1-stop via KUL/SIN) dominate Sri Lankan honeymoon bookings.",
        ],
        bullets: [
          "Maldives (From LKR 325,000): All-inclusive dining, zero visa stress, private villa infinity decks.",
          "Bali (From LKR 295,000): Private Ubud jungle pool villas, floating breakfasts & Nusa Penida sunsets.",
          "Dubai (From LKR 289,000): Luxury skyscrapers, yacht cruises & desert glamping (Visa included).",
          "Baku, Azerbaijan (From LKR 385,000): European boulevard charm & snow peaks with 3-day e-Visa.",
        ],
      },
    ],
    relatedPackageSlugs: [
      "maldives-4-day-all-inclusive-honeymoon",
      "bali-ubud-and-beach-6-day-romantic-escape",
      "baku-azerbaijan-6-day-eurasian-discovery",
    ],
    faqs: [
      {
        question: "Can we combine Singapore or Kuala Lumpur with a Bali honeymoon?",
        answer:
          "Yes! A very popular TuCan honeymoon itinerary spends 2 nights shopping in Singapore or KL before flying onward to 4 nights in an Ubud/Seminyak villa.",
      },
    ],
  },
  {
    slug: "april-new-year-outbound-tour-deals-guide",
    title: "April Avurudu & School Holiday Outbound Tour Guide (Sri Lanka)",
    shortTitle: "April New Year Tour Deals Guide",
    category: "Seasonal Planning",
    readTime: "5 min read",
    updatedDate: "2026-11-22",
    artwork: "singapore",
    excerpt:
      "Beat soaring April airfares from Colombo! Learn when to lock in Avurudu group seats, which visa deadlines matter, and top family routes.",
    seoTitle: "April Holiday Packages from Sri Lanka | Avurudu Outbound Tour Deals Guide",
    seoDescription:
      "Plan your Sinhala & Tamil New Year (April) overseas holiday from Sri Lanka. Early-bird seat blocks, visa cutoff dates, and top family packages from Colombo.",
    keywords: [
      "April holiday packages from Sri Lanka",
      "December holiday tours from Sri Lanka",
      "group tours from Sri Lanka 2026",
    ],
    sections: [
      {
        heading: "Why April Avurudu Flights Spike—And How to Lock In Fair LKR Rates",
        paragraphs: [
          "Between April 10 and April 24, outbound demand from Colombo surges across every airline flying to Bangkok, Kuala Lumpur, Singapore, Dubai, and Malé. Booking last-minute in late March can add LKR 80,000–130,000 per ticket.",
          "By reserving a TuCan Holidays fixed-departure seat block in January or February, you lock in contracted group airfare in LKR with only a booking deposit—and guarantee your visa is approved well ahead of Sinhala & Tamil New Year office closures.",
        ],
        bullets: [
          "6–8 Weeks Prior: Lock in CMB group flight seats & submit Singapore/Schengen/UK visas.",
          "3–4 Weeks Prior: Submit UAE/Dubai, Vietnam & Azerbaijan e-Visas.",
          "3 Days Prior: Our Colombo concierge files your Malaysia MDAC & Maldives IMUGA cards.",
        ],
      },
    ],
    relatedPackageSlugs: [
      "singapore-malaysia-7-day-twin-centre",
      "bangkok-pattaya-5-day-shopping-escape",
      "kuala-lumpur-genting-4-night-family-getaway",
    ],
    faqs: [
      {
        question: "What happens if Sri Lankan public holidays delay my visa processing in April?",
        answer:
          "Embassy and VFS Colombo counters close on Sinhala & Tamil New Year public holidays. TuCan Holidays sets strict early-March submission cutoffs so your passport returns safely before departure.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): TravelGuide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
