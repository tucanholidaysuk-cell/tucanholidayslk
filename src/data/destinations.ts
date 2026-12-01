export type DestinationTier =
  | "Short-Haul Budget & Shopping"
  | "Visa-Easy Luxury & Honeymoon"
  | "Cultural & Regional Tours"
  | "Aspirational Long-Haul";

export type ArtworkTheme =
  | "thailand"
  | "malaysia"
  | "singapore"
  | "dubai"
  | "maldives"
  | "vietnam"
  | "bali"
  | "india"
  | "azerbaijan"
  | "europe";

export interface DestinationHub {
  slug: string;
  name: string;
  shortName: string;
  countryLabel: string;
  tier: DestinationTier;
  artwork: ArtworkTheme;
  imageUrl?: string;
  flightTimeFromCMB: string;
  directAirlines: string;
  bestTimeToVisit: string;
  startingPriceLkr: number;
  visaSummary: {
    status: string;
    badgeTone: "easy" | "evisa" | "embassy";
    processingTime: string;
    feeEstimateLkr: string;
    requirements: string[];
  };
  tagline: string;
  overview: string;
  topCities: string[];
  highlights: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  faqs: { question: string; answer: string }[];
}

export const DESTINATIONS: DestinationHub[] = [
  {
    slug: "thailand-tours-from-sri-lanka",
    name: "Thailand Tours from Sri Lanka",
    shortName: "Thailand",
    countryLabel: "Bangkok • Pattaya • Phuket • Krabi",
    tier: "Short-Haul Budget & Shopping",
    artwork: "thailand",
    flightTimeFromCMB: "3 hrs 35 mins direct from CMB",
    directAirlines: "SriLankan Airlines, Thai Airways, Thai AirAsia",
    bestTimeToVisit: "November – April (Cool & Dry Season)",
    startingPriceLkr: 239000,
    visaSummary: {
      status: "60-Day Visa Exemption / Easy Pre-Arrival ETA",
      badgeTone: "easy",
      processingTime: "Instant / 2–3 working days assistance",
      feeEstimateLkr: "Complimentary / ETA admin support",
      requirements: [
        "Sri Lankan passport valid for at least 6 months",
        "Confirmed return air ticket from Colombo (CMB)",
        "Confirmed hotel voucher & proof of funds (THB 20,000 equivalent)",
      ],
    },
    tagline: "Sri Lanka's #1 outbound choice for vibrant markets, theme parks & island beaches.",
    overview:
      "Just over 3.5 hours from Colombo, Thailand blends unmatched shopping at Platinum & MBK, family thrill parks like Safari World and Dream World, and turquoise escapes in Phuket and Krabi—all at unbeatable LKR value.",
    topCities: ["Bangkok", "Pattaya", "Phuket", "Krabi", "Chiang Mai"],
    highlights: [
      "Direct daily flights from Colombo (CMB) to Bangkok (BKK/DMK)",
      "Private or Sinhala/English-guided Safari World & Chao Phraya cruises",
      "Wholesale & boutique shopping near Pratunam, Siam & Chatuchak",
      "Halal & Sri Lankan-friendly dining guidance included",
    ],
    seoTitle: "Thailand Tour Packages from Sri Lanka 2026 | Bangkok & Pattaya LKR Prices",
    seoDescription:
      "Book Thailand tour packages from Sri Lanka starting at LKR 239,000. Direct CMB flights, Bangkok & Pattaya shopping escapes, Phuket beaches, and full Sri Lankan visa support.",
    keywords: [
      "Thailand tour packages from Sri Lanka",
      "Bangkok Pattaya tour package price in Sri Lanka",
      "Thailand tour cost from Sri Lanka in rupees",
      "Colombo to Bangkok holiday packages",
    ],
    faqs: [
      {
        question: "How much does a 5-day Thailand tour from Sri Lanka cost in LKR?",
        answer:
          "Our 5-day Bangkok & Pattaya escape starts from LKR 239,000 per person on a twin-sharing basis, inclusive of return CMB flights, 4-star Pratunam accommodation, daily breakfast, Coral Island tour, and Safari World.",
      },
      {
        question: "Do Sri Lankan passport holders need a visa for Thailand?",
        answer:
          "Sri Lankan passport holders benefit from Thailand's tourist entry facilitation (60-day visa exemption / TDAC pre-arrival registration). TuCan Holidays verifies your entry documentation and return tickets prior to departure from CMB.",
      },
    ],
  },
  {
    slug: "malaysia-tours-from-sri-lanka",
    name: "Malaysia Tours from Sri Lanka",
    shortName: "Malaysia",
    countryLabel: "Kuala Lumpur • Genting Highlands • Langkawi",
    tier: "Short-Haul Budget & Shopping",
    artwork: "malaysia",
    flightTimeFromCMB: "3 hrs 30 mins direct from CMB",
    directAirlines: "SriLankan Airlines, Malaysia Airlines, AirAsia, Batik Air",
    bestTimeToVisit: "Year-round (Peak: Dec – Apr & Jun – Aug)",
    startingPriceLkr: 185000,
    visaSummary: {
      status: "Visa-Free (30 Days) + MDAC Digital Card",
      badgeTone: "easy",
      processingTime: "MDAC completed 3 days before CMB departure",
      feeEstimateLkr: "No visa fee (MDAC filing included)",
      requirements: [
        "Sri Lankan passport valid for 6+ months",
        "Malaysia Digital Arrival Card (MDAC) submitted within 72 hours of arrival",
        "Confirmed return flight & hotel booking",
      ],
    },
    tagline: "Effortless 3.5-hour family getaways with misty highlands, theme parks & duty-free islands.",
    overview:
      "Malaysia is one of the easiest, most family-friendly countries to visit from Sri Lanka. Enjoy visa-free entry with a simple digital arrival card, cool highland air at Genting SkyWorlds, Sunway Lagoon water parks, and Muslim-friendly dining throughout.",
    topCities: ["Kuala Lumpur", "Genting Highlands", "Langkawi", "Penang", "Melaka"],
    highlights: [
      "Multiple daily direct flights from Colombo (CMB) to KUL",
      "Visa-free convenience for Sri Lankan passport holders (MDAC handled by us)",
      "Sunway Lagoon, Aquaria KLCC & Genting Awana SkyWay cable car",
      "Easy twin-centre extensions to Singapore by luxury coach or flight",
    ],
    seoTitle: "Malaysia Tour Packages from Sri Lanka | LKR 185,000 All-In From Colombo",
    seoDescription:
      "Explore Malaysia tour packages from Sri Lanka starting at LKR 185,000. Kuala Lumpur, Genting Highlands, Sunway Lagoon & Langkawi with CMB flights and MDAC clearance.",
    keywords: [
      "Malaysia tour packages from Sri Lanka",
      "budget foreign tours from Sri Lanka",
      "Kuala Lumpur Genting tour package Sri Lanka",
      "visa free countries for Sri Lankan passport",
    ],
    faqs: [
      {
        question: "Is Malaysia visa-free for Sri Lankan citizens?",
        answer:
          "Yes, Sri Lankan passport holders enjoy visa-free tourist entry to Malaysia for up to 30 days, subject to completing the complimentary Malaysia Digital Arrival Card (MDAC) 3 days prior to arrival. Our Colombo desk handles this for every guest.",
      },
      {
        question: "What is the cheapest month to fly from Colombo to Kuala Lumpur?",
        answer:
          "May–June and September–October typically offer the lowest airfares from CMB, allowing 4-night Kuala Lumpur & Genting packages from LKR 185,000 per person.",
      },
    ],
  },
  {
    slug: "singapore-tours-from-sri-lanka",
    name: "Singapore Tours from Sri Lanka",
    shortName: "Singapore",
    countryLabel: "Marina Bay • Sentosa • Universal Studios",
    tier: "Short-Haul Budget & Shopping",
    artwork: "singapore",
    flightTimeFromCMB: "4 hrs 05 mins direct from CMB",
    directAirlines: "Singapore Airlines, SriLankan Airlines",
    bestTimeToVisit: "February – August & November – December",
    startingPriceLkr: 295000,
    visaSummary: {
      status: "e-Visa Required (Authorised Agent Submission)",
      badgeTone: "evisa",
      processingTime: "4–6 working days via Colombo Visa Desk",
      feeEstimateLkr: "Approx. LKR 14,500 – 18,000 (incl. service)",
      requirements: [
        "Sri Lankan passport (6+ months validity) & Form 14A",
        "Recent 3 months bank statements & employment/business letter",
        "Passport-size photo on matte white background & confirmed itinerary",
      ],
    },
    tagline: "Futuristic skylines, Universal Studios & multi-generational luxury just 4 hours away.",
    overview:
      "Spotlessly safe, walkable, and endlessly entertaining, Singapore delights Sri Lankan families and luxury travellers alike—from Jewel Changi and Gardens by the Bay to Sentosa Island and Universal Studios.",
    topCities: ["Marina Bay", "Orchard Road", "Sentosa Island", "Changi Jewel", "Clarke Quay"],
    highlights: [
      "Full Singapore e-Visa preparation & LOI/Form 14A handling in Colombo",
      "Skip-the-line Universal Studios, Night Safari & Marina Bay SkyPark tickets",
      "Seamless Singapore + Malaysia 7-day twin-centre itineraries",
      "Ideal for kids, grandparents, and first-time international flyers",
    ],
    seoTitle: "Singapore Tour Packages from Sri Lanka & Twin-Centre Malaysia Tours",
    seoDescription:
      "Tailored Singapore tour packages from Sri Lanka with full e-Visa assistance, Universal Studios, Gardens by the Bay & Singapore–Malaysia twin-centre deals.",
    keywords: [
      "Singapore Malaysia tour package from Colombo",
      "Singapore visa requirements for Sri Lankan passport",
      "Singapore family holiday from Sri Lanka",
      "outbound tour packages from Sri Lanka",
    ],
    faqs: [
      {
        question: "Can Sri Lankans apply for a Singapore tourist visa directly?",
        answer:
          "Singapore tourist visas for Sri Lankan passport holders must be submitted through an authorised visa agent or local contact. TuCan Holidays prepares your complete Form 14A, bank documentation review, and flight/hotel dossier.",
      },
      {
        question: "Is it better to combine Singapore with Malaysia?",
        answer:
          "Yes—our 7-day Singapore & Malaysia Twin-Centre package is one of our best sellers because you fly into Singapore (SIN) and return from Kuala Lumpur (KUL), saving backtracking time and cost.",
      },
    ],
  },
  {
    slug: "dubai-uae-tours-from-sri-lanka",
    name: "Dubai & UAE Tours from Sri Lanka",
    shortName: "Dubai & UAE",
    countryLabel: "Dubai • Abu Dhabi • Desert Dunes",
    tier: "Visa-Easy Luxury & Honeymoon",
    artwork: "dubai",
    flightTimeFromCMB: "4 hrs 45 mins direct from CMB",
    directAirlines: "Emirates, FlyDubai, SriLankan Airlines, Air Arabia",
    bestTimeToVisit: "October – April (Dubai Shopping Festival & Cool Winter)",
    startingPriceLkr: 289000,
    visaSummary: {
      status: "30-Day / 60-Day UAE Tourist e-Visa",
      badgeTone: "evisa",
      processingTime: "3–5 working days",
      feeEstimateLkr: "Included in visa packages (or ~LKR 34,000 standalone)",
      requirements: [
        "Clear colour scan of Sri Lankan passport bio page",
        "White-background digital photograph",
        "Return Emirates/FlyDubai/SriLankan ticket & hotel reservation (arranged by TuCan)",
      ],
    },
    tagline: "Record-breaking skylines, golden desert safaris & tax-free luxury with fast e-Visa.",
    overview:
      "Dubai delivers high-octane glamour under 5 hours from Colombo. From Burj Khalifa At The Top and Desert Safari BBQ dinners to Abu Dhabi's Sheikh Zayed Grand Mosque and Ferrari World, our Dubai packages include UAE tourist visa processing.",
    topCities: ["Downtown Dubai", "Dubai Marina", "Palm Jumeirah", "Abu Dhabi", "Sharjah"],
    highlights: [
      "UAE 30-day tourist visa sponsorship & processing included in package option",
      "Direct Emirates & FlyDubai departures from Colombo (CMB)",
      "4x4 Red Dunes Desert Safari, Dhow Cruise & Museum of the Future",
      "Stopover upgrades on London & Europe routes via our UK desk",
    ],
    seoTitle: "Dubai Tour Packages from Sri Lanka with Visa | LKR 289,000 All-In",
    seoDescription:
      "Book Dubai tour packages from Sri Lanka with UAE tourist visa included. Direct Emirates/FlyDubai CMB flights, Burj Khalifa, Desert Safari & Abu Dhabi city tour.",
    keywords: [
      "Dubai tour packages from Sri Lanka with visa",
      "Dubai tourist visa from Sri Lanka price and requirements",
      "Dubai holiday packages from Colombo in LKR",
      "Dubai Abu Dhabi tour from Sri Lanka",
    ],
    faqs: [
      {
        question: "Are Dubai tourist visas included in TuCan Holidays packages?",
        answer:
          "Yes! Our Dubai 5-day luxury package includes your 30-day UAE tourist e-Visa, OK-to-Board (OTB) clearance where required by airlines, and Tourism Dirham guidance.",
      },
      {
        question: "How long does a Dubai tourist visa take from Sri Lanka?",
        answer:
          "Typically 3 to 5 working days once we receive your passport scan and photo. Express 48-hour processing is also available via our Colombo desk.",
      },
    ],
  },
  {
    slug: "maldives-holidays-from-sri-lanka",
    name: "Maldives Holidays from Sri Lanka",
    shortName: "Maldives",
    countryLabel: "Malé • Maafushi • Private Resort Islands",
    tier: "Visa-Easy Luxury & Honeymoon",
    artwork: "maldives",
    flightTimeFromCMB: "1 hr 15 mins direct from CMB",
    directAirlines: "SriLankan Airlines, FlyDubai, Emirates, Maldivian",
    bestTimeToVisit: "November – April (Peak Sun) & May – Oct (Value Luxury)",
    startingPriceLkr: 325000,
    visaSummary: {
      status: "Free 30-Day Visa on Arrival + IMUGA Declaration",
      badgeTone: "easy",
      processingTime: "Instant on arrival at Velana (MLE)",
      feeEstimateLkr: "Complimentary (Free VoA)",
      requirements: [
        "Sri Lankan passport valid for 1+ month (6 months recommended)",
        "IMUGA Traveller Health & Arrival Declaration submitted 96 hours prior",
        "Confirmed resort or guesthouse booking & return ticket",
      ],
    },
    tagline: "Just 75 minutes from Colombo—private overwater villas & all-inclusive island bliss.",
    overview:
      "Closer to Colombo than a drive to Kandy, the Maldives is Sri Lanka's ultimate visa-free luxury and honeymoon sanctuary. Choose from value-packed Maafushi island hopping or 5-star All-Inclusive private resort islands via speedboat or seaplane.",
    topCities: ["Malé Atoll", "North & South Ari Atoll", "Baa Atoll", "Maafushi", "Crossroads"],
    highlights: [
      "Only 1 hr 15 mins flight from CMB with multiple daily departures",
      "Free 30-day Visa on Arrival for Sri Lankan passport holders",
      "Contracted honeymoon perks: floating breakfasts, candlelit beach dinners & spa credits",
      "Speedboat or seaplane resort transfers pre-coordinated end-to-end",
    ],
    seoTitle: "Maldives Honeymoon Packages from Sri Lanka | All-Inclusive LKR Deals",
    seoDescription:
      "Book Maldives honeymoon & luxury resort packages from Sri Lanka starting at LKR 325,000. 1hr 15m from CMB, free Visa on Arrival, speedboat transfers & overwater villas.",
    keywords: [
      "Maldives honeymoon packages from Sri Lanka",
      "Maldives resort package price in Sri Lanka",
      "overseas honeymoon destinations from Sri Lanka",
      "Colombo to Maldives all inclusive package",
    ],
    faqs: [
      {
        question: "Are speedboat transfers included in Maldives resort prices?",
        answer:
          "Yes! Unlike online booking sites that add USD 250–500 per person at checkout for speedboat or seaplane transfers, TuCan Holidays quotes total LKR packages inclusive of return resort transfers and Green Tax.",
      },
      {
        question: "Do Sri Lankans get free Visa on Arrival in the Maldives?",
        answer:
          "Yes, Sri Lankans receive a free 30-day tourist Visa on Arrival at Malé (MLE). We also complete your mandatory IMUGA online declaration before you fly.",
      },
    ],
  },
  {
    slug: "vietnam-tours-from-sri-lanka",
    name: "Vietnam Tours from Sri Lanka",
    shortName: "Vietnam",
    countryLabel: "Hanoi • Ha Long Bay • Da Nang • Ho Chi Minh",
    tier: "Cultural & Regional Tours",
    artwork: "vietnam",
    flightTimeFromCMB: "5 hrs 30 mins – 7 hrs (1-stop via SIN/KUL/BKK)",
    directAirlines: "Singapore Airlines, Malaysia Airlines, Thai Airways, VietJet combos",
    bestTimeToVisit: "February – April & September – November",
    startingPriceLkr: 365000,
    visaSummary: {
      status: "Official Vietnam e-Visa (90 Days / Single or Multiple)",
      badgeTone: "evisa",
      processingTime: "4–6 working days via Colombo Visa Desk",
      feeEstimateLkr: "Approx. LKR 12,500 – 16,500 (incl. assistance)",
      requirements: [
        "Sri Lankan passport bio page scan (6+ months validity)",
        "Digital portrait photo & confirmed entry/exit ports",
        "Hotel & itinerary details (handled completely by TuCan Holidays)",
      ],
    },
    tagline: "Emerald limestone bays, lantern-lit Hoi An & the Golden Hands Bridge of Ba Na Hills.",
    overview:
      "Vietnam has surged in popularity among Sri Lankan travellers seeking dramatic scenery, extraordinary coffee & culinary culture, and 4–5 star boutique luxury at remarkable value—all accessible via a quick e-Visa.",
    topCities: ["Hanoi", "Ha Long Bay", "Da Nang", "Hoi An", "Ho Chi Minh City", "Phu Quoc"],
    highlights: [
      "Complete Vietnam e-Visa filing for Sri Lankan passport holders",
      "Overnight luxury junk cruise on UNESCO-listed Ha Long Bay",
      "Golden Bridge at Ba Na Hills, Hoi An Ancient Town & Mekong Delta",
      "Available as escorted group tours or private custom itineraries",
    ],
    seoTitle: "Vietnam Tour Packages from Sri Lanka | Hanoi, Ha Long & Da Nang",
    seoDescription:
      "Discover Vietnam tour packages from Sri Lanka from LKR 365,000. Ha Long Bay cruise, Da Nang Golden Bridge, Hoi An & complete Vietnam e-Visa assistance for Sri Lankans.",
    keywords: [
      "Vietnam tour packages from Sri Lanka",
      "Vietnam e-visa for Sri Lankan citizens",
      "Hanoi Ha Long Da Nang tour from Colombo",
      "Cambodia Vietnam group tour Sri Lanka",
    ],
    faqs: [
      {
        question: "Can Sri Lankan citizens easily get a Vietnam e-Visa?",
        answer:
          "Yes, Sri Lanka is eligible for Vietnam's official e-Visa system. Approval typically takes 4–6 working days, and TuCan Holidays manages the application to prevent port-of-entry mismatches.",
      },
    ],
  },
  {
    slug: "bali-indonesia-tours-from-sri-lanka",
    name: "Bali & Indonesia Tours from Sri Lanka",
    shortName: "Bali",
    countryLabel: "Ubud • Seminyak • Kuta • Nusa Penida",
    tier: "Visa-Easy Luxury & Honeymoon",
    artwork: "bali",
    flightTimeFromCMB: "6 hrs 30 mins (1-stop via KUL or SIN)",
    directAirlines: "Malaysia Airlines, Singapore Airlines, AirAsia, Batik Air",
    bestTimeToVisit: "April – October (Dry Season)",
    startingPriceLkr: 295000,
    visaSummary: {
      status: "e-Visa on Arrival (e-VOA) / VoA at Denpasar",
      badgeTone: "easy",
      processingTime: "Instant online e-VOA (or arrival desk)",
      feeEstimateLkr: "IDR 500,000 (~LKR 10,500) + Bali Tourist Levy",
      requirements: [
        "Sri Lankan passport valid for at least 6 months",
        "Pre-approved Indonesian e-VOA & SATUSEHAT / All Indonesia arrival pass",
        "Confirmed return ticket & Ubud/Seminyak hotel vouchers",
      ],
    },
    tagline: "Private jungle pool villas, Ubud swings, Uluwatu cliffs & Nusa Penida sunsets.",
    overview:
      "Bali is Sri Lanka's fastest-rising romantic & aesthetic getaway. With smooth e-VOA access, world-class private pool villas in Ubud, beach clubs in Seminyak, and Instagram-famous Nusa Penida coves, every corner feels curated.",
    topCities: ["Ubud", "Seminyak", "Nusa Penida", "Uluwatu", "Canggu"],
    highlights: [
      "Split stays: lush Ubud jungle pool villa + Seminyak/Nusa Dua beachfront resort",
      "Private English-speaking Bali driver-guide throughout your trip",
      "Nusa Penida fast boat day trip, Bali Swing & floating breakfast options",
      "Seamless single-ticket KUL or SIN connections out of Colombo",
    ],
    seoTitle: "Bali Tour Packages from Sri Lanka for Couples | LKR 295,000 All-In",
    seoDescription:
      "Book Bali tour packages from Sri Lanka for couples & honeymooners from LKR 295,000. Ubud private pool villas, Nusa Penida, Seminyak & easy Indonesian e-VOA guidance.",
    keywords: [
      "Bali tour packages from Sri Lanka for couples",
      "Bali honeymoon package price in Sri Lanka",
      "Indonesia visa on arrival for Sri Lankans",
      "Ubud Seminyak holiday from Colombo",
    ],
    faqs: [
      {
        question: "Do Sri Lankans get Visa on Arrival in Bali?",
        answer:
          "Yes, Sri Lankan passport holders are eligible for Indonesia's 30-day Visa on Arrival (VoA / e-VOA) at Ngurah Rai International Airport (DPS). We pre-arrange your online e-VOA so you breeze past queues.",
      },
    ],
  },
  {
    slug: "india-tours-from-sri-lanka",
    name: "India Tours from Sri Lanka",
    shortName: "India",
    countryLabel: "Golden Triangle • Kashmir • Kerala • Dambadiva",
    tier: "Cultural & Regional Tours",
    artwork: "india",
    flightTimeFromCMB: "1 hr 20 mins – 3 hrs 45 mins direct from CMB",
    directAirlines: "SriLankan Airlines, IndiGo, Air India",
    bestTimeToVisit: "Oct – Mar (Golden Triangle/South) & Apr – Oct (Kashmir)",
    startingPriceLkr: 215000,
    visaSummary: {
      status: "India e-Tourist Visa (30-Day / 1-Year / 5-Year)",
      badgeTone: "evisa",
      processingTime: "2–4 working days",
      feeEstimateLkr: "Preferential Sri Lankan fee (~LKR 8,500 – 12,000)",
      requirements: [
        "Sri Lankan passport valid for 6+ months with 2 blank pages",
        "Digital headshot & passport scan for Indian e-Visa portal",
        "Dambadiva/group departures include complete group e-Visa filing",
      ],
    },
    tagline: "From Taj Mahal heritage & Kashmir houseboats to sacred Dambadiva Buddhist pilgrimages.",
    overview:
      "India offers staggering diversity just a short flight from Colombo—whether it's a family Golden Triangle loop (Delhi–Agra–Jaipur), snow-dusted Kashmir valleys, tranquil Kerala backwaters, or deeply reverent Dambadiva Buddhist pilgrimage circuits.",
    topCities: ["Delhi", "Agra", "Jaipur", "Srinagar & Gulmarg", "Bodh Gaya (Dambadiva)", "Kochi"],
    highlights: [
      "Direct CMB flights to Delhi, Mumbai, Chennai, Kochi, Bengaluru & Madurai",
      "Dedicated Sri Lankan Sinhala-speaking tour leaders on Dambadiva pilgrimages",
      "Preferential fast-track Indian e-Visa processing for Sri Lankan citizens",
      "Boutique heritage havelis, luxury Dal Lake houseboats & Taj Mahal sunrise passes",
    ],
    seoTitle: "India Tour Packages from Sri Lanka | Golden Triangle, Kashmir & Dambadiva",
    seoDescription:
      "Explore India tour packages from Sri Lanka from LKR 215,000. Delhi–Agra–Jaipur Golden Triangle, Kashmir snow tours, Kerala & Dambadiva pilgrimage with Indian e-Visa.",
    keywords: [
      "India tour packages from Sri Lanka",
      "Dambadiva pilgrimage tour packages from Sri Lanka",
      "Golden Triangle India package Sri Lanka",
      "Kashmir tour from Sri Lanka price",
    ],
    faqs: [
      {
        question: "Do you offer Sinhala-escorted Dambadiva pilgrimage tours?",
        answer:
          "Yes! Our Dambadiva & Buddhist Circuit departures include experienced Sri Lankan tour managers, Sri Lankan meals en route, comfortable AC coaches, and all temple entry arrangements across Bodh Gaya, Varanasi, Lumbini, Kushinagar, and Sravasti.",
      },
    ],
  },
  {
    slug: "azerbaijan-turkey-tours-from-sri-lanka",
    name: "Azerbaijan & Turkey Tours from Sri Lanka",
    shortName: "Azerbaijan & Turkey",
    countryLabel: "Baku • Shahdag • Istanbul • Cappadocia",
    tier: "Aspirational Long-Haul",
    artwork: "azerbaijan",
    flightTimeFromCMB: "6 hrs – 9 hrs (via Dubai / Doha / Sharjah)",
    directAirlines: "FlyDubai, Emirates, Qatar Airways, Air Arabia, Turkish Airlines",
    bestTimeToVisit: "April – June & September – November (Winter Snow: Dec–Feb)",
    startingPriceLkr: 385000,
    visaSummary: {
      status: "Azerbaijan ASAN e-Visa (3 Days) / Turkey Sticker or e-Visa",
      badgeTone: "evisa",
      processingTime: "Azerbaijan: 3–4 days | Turkey: 10–15 working days",
      feeEstimateLkr: "Azerbaijan ~LKR 11,500 | Turkey ~LKR 24,000+",
      requirements: [
        "Sri Lankan passport (6+ months validity)",
        "Azerbaijan requires simple ASAN e-Visa (handled by TuCan)",
        "Turkey requires VFS sticker visa unless holding valid US/UK/Schengen visa",
      ],
    },
    tagline: "European-style boulevards, snow peaks & Cappadocia hot air balloons at Asian prices.",
    overview:
      "Azerbaijan (Baku) and Turkey (Istanbul & Cappadocia) are Sri Lanka's hottest aspirational destinations—offering cobblestone European architecture, Caucasus mountain resorts, Bosphorus cruises, and halal/Mediterranean feasts without Schengen visa hurdles.",
    topCities: ["Baku", "Gabala", "Shahdag", "Istanbul", "Cappadocia", "Pamukkale"],
    highlights: [
      "Fast 3-day Azerbaijan ASAN e-Visa with zero embassy visits",
      "Baku Old City, Flame Towers, Gabala cable car & Shahdag winter snow",
      "Optional Istanbul & Cappadocia hot-air balloon twin-country extensions",
      "Smooth Gulf connections via Emirates, FlyDubai & Qatar Airways from CMB",
    ],
    seoTitle: "Azerbaijan (Baku) & Turkey Tour Packages from Sri Lanka | 2026 Deals",
    seoDescription:
      "Book Baku Azerbaijan & Turkey tour packages from Sri Lanka starting at LKR 385,000. Fast ASAN e-Visa, Shahdag mountains, Istanbul & Cappadocia itineraries from Colombo.",
    keywords: [
      "Azerbaijan Baku tour package from Sri Lanka",
      "Turkey tour packages from Sri Lanka",
      "affordable European style countries from Sri Lanka",
      "Baku tour cost in LKR",
    ],
    faqs: [
      {
        question: "Why is Baku so popular for Sri Lankans right now?",
        answer:
          "Baku offers a crisp European-style cityscape, Caucasus snow mountains in Gabala/Shahdag, and historic Silk Road charm—paired with a simple 3-day online ASAN e-Visa and package prices under LKR 400,000.",
      },
    ],
  },
  {
    slug: "europe-uk-tours-from-sri-lanka",
    name: "Europe, UK & Japan Tours from Sri Lanka",
    shortName: "Europe & UK",
    countryLabel: "London • Paris • Switzerland • Italy • Tokyo",
    tier: "Aspirational Long-Haul",
    artwork: "europe",
    flightTimeFromCMB: "10 hrs 45 mins direct to London (LHR) / 1-stop to Europe",
    directAirlines: "SriLankan Airlines (Direct LHR), Emirates, Qatar Airways, Etihad",
    bestTimeToVisit: "May – September (Summer) & Dec (Christmas Markets)",
    startingPriceLkr: 790000,
    visaSummary: {
      status: "UK Standard Visitor / Schengen Embassy Visa",
      badgeTone: "embassy",
      processingTime: "15–25 working days via VFS Colombo",
      feeEstimateLkr: "Embassy + VFS fees + complete dossier prep",
      requirements: [
        "Sri Lankan passport, 6 months bank statements, tax/business/employment proofs",
        "Confirmed flight itinerary, Schengen-compliant travel insurance & hotel bookings",
        "Complete cover letter & VFS appointment booking managed by TuCan Colombo & London",
      ],
    },
    tagline: "Backed by our London West End headquarters—bespoke UK, Schengen & VFR holidays.",
    overview:
      "Unlike agencies that outsource European logistics, TuCan Holidays operates its own London office alongside Colombo. From UK family visits and Swiss Alpine rail journeys to Paris–Rome–Zurich grand tours and Japan cherry blossom circuits, we deliver seamless long-haul precision.",
    topCities: ["London", "Paris", "Zurich & Lucerne", "Rome & Venice", "Tokyo & Kyoto"],
    highlights: [
      "Direct support from our Soho, London UK operations & concierge team",
      "Comprehensive UK & Schengen VFS visa documentation audits in Colombo",
      "Direct SriLankan Airlines CMB–LHR or Emirates/Qatar multi-city itineraries",
      "Tailor-made rail passes, private transfers & VFR family add-on packages",
    ],
    seoTitle: "Europe & UK Tour Packages from Sri Lanka | Schengen Visa & London Experts",
    seoDescription:
      "Custom Europe, Switzerland & UK holiday packages from Sri Lanka backed by our London & Colombo offices. Full Schengen & UK visa assistance at VFS Colombo.",
    keywords: [
      "Europe tour packages from Sri Lanka",
      "UK holiday packages from Colombo",
      "Schengen visa assistance in Colombo Sri Lanka",
      "Switzerland Paris Italy tour from Sri Lanka",
    ],
    faqs: [
      {
        question: "How does TuCan Holidays' London office help Sri Lankan travellers to Europe?",
        answer:
          "Our London team contracts directly with UK & European hotels, rail operators, and private chauffeurs—eliminating middlemen markups while providing live GMT-zone concierge support and authoritative visa invitation/itinerary verification.",
      },
    ],
  },
];

export function getDestinationBySlug(slug: string): DestinationHub | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}
