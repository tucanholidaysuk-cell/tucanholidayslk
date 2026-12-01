import type { ArtworkTheme } from "./destinations";

export interface CollectionPageData {
  slug: string;
  title: string;
  shortTitle: string;
  artwork: ArtworkTheme;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  departuresCalendar?: {
    month: string;
    tour: string;
    packageSlug: string;
    priceLkr: string;
    status: string;
  }[];
  faqs: { question: string; answer: string }[];
}

export const COLLECTIONS: CollectionPageData[] = [
  {
    slug: "fixed-departure-group-tours",
    title: "Fixed-Departure Escorted Group Tours from Sri Lanka (2026 / 2027)",
    shortTitle: "Fixed-Departure Group Tours",
    artwork: "thailand",
    badge: "Sinhala & English Escorted",
    tagline:
      "Travel worry-free from Colombo (CMB) with a dedicated Sri Lankan Tour Manager, fixed LKR pricing & guaranteed seats.",
    description:
      "Our escorted group departures are crafted for families, first-time flyers, and seniors who value companionship, structured sightseeing, Sri Lankan/Halal-friendly meals, and zero logistical stress from check-in at Katunayake until landing back home.",
    highlights: [
      "Experienced Sri Lankan Tour Leader accompanying from CMB",
      "Guaranteed group airfare blocks for April Avurudu, August & December peaks",
      "All-in LKR pricing covering flights, hotels, excursions & group visas",
      "Ideal for solo travellers, multi-generational families & friend circles",
    ],
    seoTitle: "Group Tours from Sri Lanka 2026 / 2027 | Escorted Holidays from Colombo",
    seoDescription:
      "Join TuCan Holidays' fixed-departure escorted group tours from Sri Lanka (CMB) for 2026/2027. Thailand, Malaysia, Singapore, Vietnam, Baku & India with Sri Lankan tour managers.",
    keywords: [
      "group tours from Sri Lanka 2026",
      "group tours from Sri Lanka 2027",
      "April holiday packages from Sri Lanka",
      "December holiday tours from Sri Lanka",
    ],
    departuresCalendar: [
      {
        month: "10 Apr 2026 (Avurudu)",
        tour: "Kuala Lumpur & Genting 5-Day Family Group",
        packageSlug: "kuala-lumpur-genting-4-night-family-getaway",
        priceLkr: "LKR 185,000",
        status: "Filling Fast",
      },
      {
        month: "11 Apr 2026 (Avurudu)",
        tour: "Singapore & Malaysia 7-Day Twin-Centre",
        packageSlug: "singapore-malaysia-7-day-twin-centre",
        priceLkr: "LKR 345,000",
        status: "6 Seats Left",
      },
      {
        month: "12 Apr 2026 (Avurudu)",
        tour: "Bangkok & Pattaya 5-Day Shopping Escape",
        packageSlug: "bangkok-pattaya-5-day-shopping-escape",
        priceLkr: "LKR 239,000",
        status: "Guaranteed",
      },
      {
        month: "14 Apr 2026 (Avurudu)",
        tour: "Baku & Gabala 6-Day Eurasian Discovery",
        packageSlug: "baku-azerbaijan-6-day-eurasian-discovery",
        priceLkr: "LKR 385,000",
        status: "Available",
      },
      {
        month: "09 Aug 2026 (School Break)",
        tour: "Vietnam 7-Day Hanoi, Ha Long & Da Nang",
        packageSlug: "vietnam-hanoi-halong-danang-7-day-explorer",
        priceLkr: "LKR 365,000",
        status: "Open for Booking",
      },
      {
        month: "18 Dec 2026 (Festive)",
        tour: "Dubai 5-Day Luxury + Desert Safari (Visa Incl.)",
        packageSlug: "dubai-5-day-desert-and-city-luxury",
        priceLkr: "LKR 289,000",
        status: "Early Bird",
      },
    ],
    faqs: [
      {
        question: "How early should I book April New Year or December group tours?",
        answer:
          "We recommend locking in your seat 6–10 weeks ahead with an initial deposit in LKR, as direct CMB group fare blocks for April Avurudu and December sell out rapidly.",
      },
    ],
  },
  {
    slug: "tailor-made-private-holidays",
    title: "Tailor-Made Private Holidays from Colombo & London",
    shortTitle: "Tailor-Made Private Holidays",
    artwork: "europe",
    badge: "100% Bespoke",
    tagline:
      "Your dates, your pace, your hotel tier—handcrafted by our Colombo & London travel architects.",
    description:
      "Prefer a private chauffeur-guide instead of a tour bus? Want to blend a Maldives lagoon stopover with a London family visit, or combine Bali's private pool villas with Singapore shopping? We build custom multi-centre itineraries around your exact budget in LKR or GBP.",
    highlights: [
      "Fly on your preferred dates & airline (SriLankan, Emirates, Singapore Airlines, Qatar)",
      "Choose 3★ boutique, 4★ family, or 5★ luxury pool villas & private yachts",
      "Dual London & Colombo supplier contracting unlocks private upgrades",
      "End-to-end visa dossier preparation for every passport holder in your party",
    ],
    seoTitle: "Tailor-Made Private Holiday Packages from Sri Lanka | Bespoke Luxury Travel",
    seoDescription:
      "Design bespoke private holidays from Colombo with TuCan Holidays. Custom dates, private transfers, multi-centre itineraries & dual London-Colombo support.",
    keywords: [
      "tailor made holidays Sri Lanka",
      "luxury outbound travel agency Colombo",
      "custom international tour packages Sri Lanka",
    ],
    faqs: [
      {
        question: "Is a tailor-made private trip much more expensive than a group tour?",
        answer:
          "For families or groups of 4+ travellers, private vehicle tours in Bali, Malaysia, Dubai, or Thailand often cost nearly the same per person as group tours—while offering total schedule freedom.",
      },
    ],
  },
  {
    slug: "overseas-honeymoon-packages",
    title: "Overseas Honeymoon Packages from Sri Lanka",
    shortTitle: "Overseas Honeymoon Packages",
    artwork: "maldives",
    badge: "Romantic Luxury",
    tagline:
      "Maldives overwater villas, Bali jungle pools, Dubai sunset yachts & European castles for newlyweds.",
    description:
      "Celebrate your new chapter without planning stress. Our honeymoon specialists pair Sri Lanka's quickest visa-free island escapes with romantic global icons—securing complimentary room decor, floating breakfasts, couple spa discounts, and seamless CMB flight connections.",
    highlights: [
      "Maldives (75 mins from CMB, Free VoA) & Bali private pool villas (e-VOA)",
      "Contracted honeymoon perks: floral baths, candlelit dinners & late check-outs",
      "Option for 2-centre combos like Dubai + Maldives or Singapore + Bali",
      "Privacy-first transfers via speedboat, seaplane, or private executive sedan",
    ],
    seoTitle: "Overseas Honeymoon Packages from Sri Lanka | Maldives, Bali & Dubai",
    seoDescription:
      "Romantic overseas honeymoon packages from Sri Lanka. Maldives all-inclusive water villas, Bali private pool villas, Dubai luxury & Europe honeymoons from Colombo.",
    keywords: [
      "overseas honeymoon destinations from Sri Lanka",
      "Maldives honeymoon packages from Sri Lanka",
      "Bali tour packages from Sri Lanka for couples",
    ],
    faqs: [
      {
        question: "Do hotels require proof of marriage for honeymoon perks?",
        answer:
          "Most Maldives and Bali resorts offer complimentary honeymoon cake, bed decor, and romantic dinners when you present a marriage certificate or wedding invitation copy dated within 6–12 months.",
      },
    ],
  },
  {
    slug: "family-and-kids-holidays",
    title: "Family & Kids Holiday Packages Abroad from Sri Lanka",
    shortTitle: "Family & Kids Holidays",
    artwork: "singapore",
    badge: "Kid-Approved",
    tagline:
      "Theme parks, wildlife safaris, interconnecting family suites & relaxed pacing for all ages.",
    description:
      "Travelling from Colombo with toddlers, teens, and grandparents requires smart flight timings and zero-hassle logistics. We curate Universal Studios, Safari World, Sunway Lagoon, and Dubai Parks itineraries with family interconnecting rooms and kid-friendly meal stops.",
    highlights: [
      "Short 3.5 to 4.5-hour direct CMB flights to minimize jet lag",
      "Pre-booked skip-the-line passes for Universal Studios, Safari World & Sunway Lagoon",
      "Interconnecting hotel rooms & private van/SUV seating arrangements",
      "Special child & infant pricing calculated transparently in LKR",
    ],
    seoTitle: "Affordable Family Holiday Packages Abroad from Sri Lanka | Kids & Theme Parks",
    seoDescription:
      "Book family & kids holiday packages abroad from Sri Lanka. Singapore Universal Studios, Malaysia Genting & Sunway Lagoon, Thailand Safari World & Dubai family tours.",
    keywords: [
      "affordable family holiday packages abroad from Sri Lanka",
      "Singapore Malaysia tour package from Colombo",
      "April holiday packages from Sri Lanka",
    ],
    faqs: [
      {
        question: "What are the best visa-easy destinations for a Sri Lankan family's first trip abroad?",
        answer:
          "Malaysia (visa-free + MDAC), Thailand (60-day facilitation), and the Maldives (free VoA) are our top three stress-free picks for multi-generational Sri Lankan families.",
      },
    ],
  },
  {
    slug: "dambadiva-and-pilgrimage-tours",
    title: "Dambadiva & Sacred Buddhist Pilgrimage Tours from Sri Lanka",
    shortTitle: "Dambadiva & Pilgrimage Tours",
    artwork: "india",
    badge: "Spiritual Journeys",
    tagline:
      "Bodh Gaya, Varanasi, Lumbini, Kushinagar & Heritage India with caring Sinhala-speaking leaders.",
    description:
      "Designed with deep reverence and elder-friendly comfort, our Dambadiva and Buddhist Circuit pilgrimages combine clean 3★/4★ hotels, freshly prepared Sri Lankan vegetarian/home-style meals, medical first-aid support, and knowledgeable Sinhala-speaking guides.",
    highlights: [
      "Complete 4 Sacred Sites (Lumbini, Bodh Gaya, Sarnath, Kushinagar) plus Sravasti & Rajgir",
      "Caring Sri Lankan tour managers & experienced Dhammadesana coordination",
      "Comfortable AC coaches, bottled mineral water & elder-friendly pacing",
      "Preferential Sri Lankan India e-Visa & Nepal visa-on-arrival handling",
    ],
    seoTitle: "Dambadiva Pilgrimage Tour Packages from Sri Lanka | Buddhist Circuit India & Nepal",
    seoDescription:
      "Reverent Dambadiva pilgrimage tour packages from Sri Lanka with Sinhala-speaking leaders, comfortable hotels, Sri Lankan meals & India/Nepal visa assistance.",
    keywords: [
      "Dambadiva pilgrimage tour packages from Sri Lanka",
      "India tour packages from Sri Lanka",
      "Buddhist circuit tour from Colombo",
    ],
    faqs: [
      {
        question: "Are Dambadiva tours suitable for elderly parents travelling alone?",
        answer:
          "Yes—our Sinhala-speaking tour directors and onboard helpers assist elderly devotees throughout airport check-ins, immigration, coach boarding, and temple walks.",
      },
    ],
  },
  {
    slug: "corporate-mice-and-incentive-travel",
    title: "Corporate MICE, Conferences & Dealer Incentive Travel (Sri Lanka)",
    shortTitle: "Corporate MICE & Incentives",
    artwork: "dubai",
    badge: "B2B & Executive",
    tagline:
      "Dealer conventions, executive retreats & Canton Fair / trade delegations managed from Colombo & London.",
    description:
      "Reward top performers or host your regional annual conference overseas. TuCan Holidays delivers end-to-end MICE logistics—from chartered group fares out of CMB and gala dinner AV production to multi-applicant visa batching for corporate teams.",
    highlights: [
      "Dedicated Colombo corporate account manager + London global supplier contracting",
      "Gala dinners, award nights & team-building in Thailand, Malaysia, Dubai, Vietnam & Baku",
      "Canton Fair (Guangzhou) & international trade-show delegation packages",
      "Batch corporate visa processing & consolidated company LKR/USD invoicing",
    ],
    seoTitle: "Corporate MICE & Incentive Travel Agency in Colombo Sri Lanka | TuCan Holidays",
    seoDescription:
      "Corporate MICE tours, dealer incentive trips & trade delegation packages from Sri Lanka. Group airfares from CMB, gala venues & batch visa management.",
    keywords: [
      "corporate MICE tours from Sri Lanka",
      "best outbound travel agency in Colombo",
      "incentive travel packages Sri Lanka",
    ],
    faqs: [
      {
        question: "How many delegates can TuCan Holidays handle for a corporate incentive trip?",
        answer:
          "We manage executive retreats starting from 10 directors up to 250+ dealer convention groups with dedicated airline seat blocks out of Colombo.",
      },
    ],
  },
];

export function getCollectionBySlug(slug: string): CollectionPageData | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
