import type { ArtworkTheme } from "./destinations";

export type PriceBracket =
  | "Below 200k"
  | "200k–300k"
  | "300k–400k"
  | "Above 400k";

export interface ItineraryDay {
  day: number;
  title: string;
  meals: string;
  description: string;
  highlights: string[];
}

export interface TourPackage {
  slug: string;
  title: string;
  shortTitle: string;
  destinationSlug: string;
  destinationName: string;
  collectionSlugs: string[];
  artwork: ArtworkTheme;
  imageUrl?: string;
  duration: string;
  nights: number;
  priceLkr: number;
  priceBracket: PriceBracket;
  departureAirport: string;
  flightDuration: string;
  hotelCategory: string;
  visaType: string;
  badge: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  fiveCs: {
    curation: string;
    clarity: string;
    convenience: string;
    concierge: string;
    confidence: string;
  };
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  departureDates: string[];
  faqs: { question: string; answer: string }[];
}

export const PACKAGES: TourPackage[] = [
  {
    slug: "bangkok-pattaya-5-day-shopping-escape",
    title: "Bangkok & Pattaya 5-Day Shopping & Theme Park Escape",
    shortTitle: "Bangkok & Pattaya 5-Day Escape",
    destinationSlug: "thailand-tours-from-sri-lanka",
    destinationName: "Thailand",
    collectionSlugs: [
      "fixed-departure-group-tours",
      "family-and-kids-holidays",
      "tailor-made-private-holidays",
    ],
    artwork: "thailand",
    duration: "5 Days / 4 Nights",
    nights: 4,
    priceLkr: 239000,
    priceBracket: "200k–300k",
    departureAirport: "Colombo (CMB)",
    flightDuration: "3 hrs 35 mins Direct",
    hotelCategory: "4-Star Pratunam & Pattaya Beachfront",
    visaType: "60-Day Visa Exemption / TDAC Support",
    badge: "Best Seller",
    tagline: "Coral Island speedboats, Safari World, Chao Phraya dinner cruise & Pratunam shopping.",
    seoTitle: "Bangkok Pattaya 5-Day Tour Package from Sri Lanka | LKR 239,000 All-In",
    seoDescription:
      "5-day Bangkok & Pattaya tour package from Sri Lanka starting at LKR 239,000. Includes direct CMB flights, 4-star hotels, Coral Island, Safari World & Chao Phraya cruise.",
    keywords: [
      "Bangkok Pattaya tour package price in Sri Lanka",
      "Thailand tour packages from Sri Lanka",
      "Thailand tour cost from Sri Lanka in rupees",
    ],
    fiveCs: {
      curation: "Handpicked 4★ Pratunam hotel steps from Platinum Mall plus Coral Island beachfront time.",
      clarity: "LKR 239,000 twin-sharing includes return CMB airfare, taxes, 4 breakfasts & 2 lunches.",
      convenience: "Direct Colombo–Bangkok flight timing with zero red-eye hotel wait via early check-in option.",
      concierge: "Sri Lankan tour manager on group departures + 24/7 WhatsApp dining & shopping tips.",
      confidence: "Backed by TuCan Colombo & global Thailand DMC partners with guaranteed seat blocks.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo (CMB) → Bangkok → Pattaya Beachfront",
        meals: "Dinner",
        description:
          "Depart Bandaranaike International Airport (CMB) on a direct flight to Bangkok. Meet our local host and transfer comfortably via highway to Pattaya. Check in, unwind by the coast, and enjoy an evening Alcazar Cabaret Show followed by dinner.",
        highlights: ["Direct CMB departure", "Alcazar Show", "Pattaya 4★ check-in"],
      },
      {
        day: 2,
        title: "Coral Island Speedboat Excursion & Gems Gallery",
        meals: "Breakfast, Lunch",
        description:
          "Board a speedboat to Koh Larn (Coral Island) for crystal-clear swimming, optional parasailing or sea-walking, and a Thai/seafood island lunch. Afternoon visit to Nong Nooch Tropical Village or Gems Gallery before free evening along Walking Street.",
        highlights: ["Koh Larn Coral Island", "Speedboat transfers", "Optional water sports"],
      },
      {
        day: 3,
        title: "Pattaya → Bangkok Temple & Chao Phraya Dinner Cruise",
        meals: "Breakfast, Dinner Cruise",
        description:
          "Return to Bangkok with a curated Golden Buddha & Wat Arun viewpoint city tour. Check into your central Pratunam hotel. Tonight, step aboard a luxury Chao Phraya River Dinner Cruise with live music and illuminated temple views.",
        highlights: ["Pratunam shopping district stay", "Chao Phraya Dinner Cruise", "City landmarks"],
      },
      {
        day: 4,
        title: "Safari World & Marine Park + Pratunam Shopping",
        meals: "Breakfast, Buffet Lunch",
        description:
          "Full-day adventure at Thailand's famed Safari World & Marine Park—witness the Safari drive-through, Dolphin & Sea Lion shows, and enjoy an international buffet lunch. Evening free for Platinum Fashion Mall, Big C & MBK Center.",
        highlights: ["Safari World & Marine Park", "Platinum & MBK shopping", "Halal/Veg options"],
      },
      {
        day: 5,
        title: "Final Souvenir Morning → Bangkok → Colombo (CMB)",
        meals: "Breakfast",
        description:
          "After breakfast, enjoy last-minute duty-free or Indra Square shopping before your private airport transfer to Suvarnabhumi (BKK) for your direct flight home to Colombo.",
        highlights: ["Private BKK airport drop-off", "20kg+ baggage allowance"],
      },
    ],
    inclusions: [
      "Return economy airfare from Colombo (CMB) with checked baggage & airport taxes",
      "2 nights 4★ Pattaya hotel + 2 nights 4★ central Bangkok (Pratunam) hotel",
      "Daily hotel breakfast + 2 lunches + Alcazar evening & Chao Phraya Dinner Cruise",
      "All AC coach/van transfers & Safari World / Coral Island entry tickets",
      "TDAC pre-arrival documentation & Sri Lankan tour coordinator",
    ],
    exclusions: [
      "Personal shopping, optional water sports on Coral Island & tips",
      "Travel insurance (available via TuCan desk from LKR 4,500)",
      "Single room supplement if travelling solo",
    ],
    departureDates: ["12 Apr 2026 (Avurudu)", "18 May 2026", "14 Aug 2026", "16 Dec 2026"],
    faqs: [
      {
        question: "Can we extend this Bangkok & Pattaya tour to Phuket?",
        answer:
          "Yes! We can easily add 2–3 nights in Phuket (Patong or Kata Beach) with domestic Bangkok–Phuket flights for approximately LKR 65,000 extra per person.",
      },
      {
        question: "Are vegetarian or Halal meals available on Safari World & Dinner Cruise?",
        answer:
          "Yes, both our Chao Phraya Cruise and Safari World buffet offer dedicated Indian, vegetarian, and Halal counters.",
      },
    ],
  },
  {
    slug: "kuala-lumpur-genting-4-night-family-getaway",
    title: "Kuala Lumpur & Genting Highlands 4-Night Family Getaway",
    shortTitle: "KL & Genting 4-Night Getaway",
    destinationSlug: "malaysia-tours-from-sri-lanka",
    destinationName: "Malaysia",
    collectionSlugs: [
      "family-and-kids-holidays",
      "fixed-departure-group-tours",
      "tailor-made-private-holidays",
    ],
    artwork: "malaysia",
    duration: "5 Days / 4 Nights",
    nights: 4,
    priceLkr: 185000,
    priceBracket: "Below 200k",
    departureAirport: "Colombo (CMB)",
    flightDuration: "3 hrs 30 mins Direct",
    hotelCategory: "4-Star Bukit Bintang & Resorts World Genting",
    visaType: "Visa-Free (30 Days) + MDAC Included",
    badge: "Best Value Under 200k",
    tagline: "Most affordable international family escape from Colombo—theme parks, cable cars & city lights.",
    seoTitle: "Kuala Lumpur & Genting 4-Night Tour Package from Sri Lanka | LKR 185,000",
    seoDescription:
      "Affordable Malaysia tour package from Sri Lanka starting at LKR 185,000. Direct CMB flights, Genting Awana SkyWay, Batu Caves, Petronas Twin Towers & Sunway Lagoon option.",
    keywords: [
      "Malaysia tour packages from Sri Lanka",
      "cheapest countries to visit from Sri Lanka",
      "budget foreign tours from Sri Lanka",
    ],
    fiveCs: {
      curation: "Perfect pacing for children & elders—combining cool highland misty air with lively Bukit Bintang.",
      clarity: "Transparent LKR 185,000 starting rate—zero hidden airport taxes or surprise transfer fees.",
      convenience: "Visa-free entry for Sri Lankan passports; we file your MDAC 72 hours before departure.",
      concierge: "Dedicated family seating assistance on CMB–KUL flights & halal/vegetarian restaurant guide.",
      confidence: "Top-rated family itinerary vetted by our Colombo & regional Malaysian operations partners.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo (CMB) → Kuala Lumpur City Orientation",
        meals: "Breakfast on flight (airline dependent)",
        description:
          "Fly direct from Colombo to Kuala Lumpur (KLIA). Meet your TuCan representative and transfer to Bukit Bintang. Evening stroll past Pavilion KL and Jalan Alor night food street.",
        highlights: ["Direct CMB–KUL flight", "Bukit Bintang central hotel"],
      },
      {
        day: 2,
        title: "KL City Tour, Petronas Photo Stop & KL Tower",
        meals: "Breakfast",
        description:
          "Morning half-day Kuala Lumpur tour covering King's Palace, Independence Square, National Mosque, Cocoa Boutique, and Petronas Twin Towers photo stop, plus KL Tower Observation Deck tickets.",
        highlights: ["Petronas Twin Towers", "KL Tower Deck", "King's Palace"],
      },
      {
        day: 3,
        title: "Batu Caves & Genting Highlands Awana SkyWay",
        meals: "Breakfast",
        description:
          "Ascend into the cool mountain air! Stop at iconic Batu Caves' rainbow steps en route to Awana SkyWay glass-floor/standard cable car up to Genting Highlands. Enjoy SkyAvenue, indoor Skytropolis, or outdoor Genting SkyWorlds.",
        highlights: ["Batu Caves", "Awana SkyWay Cable Car", "Genting Highlands cool climate"],
      },
      {
        day: 4,
        title: "Sunway Lagoon 6-Park Day OR Putrajaya & Shopping",
        meals: "Breakfast",
        description:
          "Choose an optional full-day splash at Sunway Lagoon (Water Park, Amusement Park, Wildlife & Nickelodeon Lost Lagoon) or a relaxed Putrajaya Pink Mosque tour and Berjaya Times Square / Suria KLCC shopping.",
        highlights: ["Sunway Lagoon option", "Suria KLCC & Times Square"],
      },
      {
        day: 5,
        title: "Kuala Lumpur → Colombo (CMB)",
        meals: "Breakfast",
        description:
          "Check out after breakfast with transfer to KLIA (with Mitsui Outlet Park stop if flight timing permits) for your direct flight back to Colombo.",
        highlights: ["Mitsui Outlet stop (time permitting)", "Direct flight to CMB"],
      },
    ],
    inclusions: [
      "Return economy flight Colombo (CMB) – Kuala Lumpur (KUL) with taxes",
      "4 nights in 4★ central Kuala Lumpur (or 3N KL + 1N Genting upgrade)",
      "Daily buffet breakfast & all private/seat-in-coach transfers",
      "KL Half-Day City Tour, Batu Caves & two-way Genting Awana SkyWay Cable Car",
      "MDAC Malaysia Digital Arrival Card submission",
    ],
    exclusions: [
      "Sunway Lagoon or Genting SkyWorlds theme park entrance passes (add-on from LKR 22,000)",
      "Malaysian Tourism Tax (MYR 10 per room per night paid at hotel)",
      "Lunch, dinner & personal expenses",
    ],
    departureDates: ["10 Apr 2026", "22 May 2026", "08 Aug 2026", "18 Dec 2026"],
    faqs: [
      {
        question: "Why is MYR 10 hotel tax listed under exclusions?",
        answer:
          "In Malaysia, all foreign tourists pay a statutory MYR 10 (~LKR 700) per room per night Tourism Tax directly at hotel check-in. Listing it upfront reflects our Clarity commitment.",
      },
    ],
  },
  {
    slug: "singapore-malaysia-7-day-twin-centre",
    title: "Singapore & Malaysia 7-Day Twin-Centre Family Tour",
    shortTitle: "Singapore & Malaysia 7-Day Twin-Centre",
    destinationSlug: "singapore-tours-from-sri-lanka",
    destinationName: "Singapore & Malaysia",
    collectionSlugs: [
      "family-and-kids-holidays",
      "fixed-departure-group-tours",
      "tailor-made-private-holidays",
    ],
    artwork: "singapore",
    duration: "7 Days / 6 Nights",
    nights: 6,
    priceLkr: 345000,
    priceBracket: "300k–400k",
    departureAirport: "Colombo (CMB)",
    flightDuration: "4 hrs 05 mins to SIN / Return from KUL",
    hotelCategory: "4-Star Singapore City + Kuala Lumpur Central",
    visaType: "Singapore e-Visa Handled + Malaysia Visa-Free",
    badge: "Family Favourite",
    tagline: "Fly into Singapore, cross comfortably to Malaysia—two iconic nations in one smart open-jaw trip.",
    seoTitle: "Singapore & Malaysia 7-Day Tour Package from Colombo | LKR 345,000",
    seoDescription:
      "7-day Singapore & Malaysia twin-centre tour package from Colombo at LKR 345,000. Universal Studios, Gardens by the Bay, Genting Highlands & full Singapore e-Visa support.",
    keywords: [
      "Singapore Malaysia tour package from Colombo",
      "Singapore tour packages from Sri Lanka",
      "affordable family holiday packages abroad from Sri Lanka",
    ],
    fiveCs: {
      curation: "Open-jaw routing (fly in SIN, fly out KUL) saves an entire travel day of backtracking.",
      clarity: "LKR 345,000 covers open-jaw CMB flights, luxury express coach, Universal Studios & 6 breakfasts.",
      convenience: "Complete Singapore e-Visa + Malaysia MDAC paperwork managed under one roof in Colombo.",
      concierge: "Border-crossing assistance between Singapore and Malaysia with guaranteed luggage transfer.",
      confidence: "Escorted group departures led by senior Sri Lankan tour directors during school holidays.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo (CMB) → Singapore & Gardens by the Bay",
        meals: "Dinner",
        description:
          "Arrive at Changi Airport, admire the Jewel Rain Vortex, check in, and visit Gardens by the Bay (Cloud Forest & Supertree Grove light show).",
        highlights: ["Jewel Changi", "Cloud Forest", "Supertree Light Show"],
      },
      {
        day: 2,
        title: "Full-Day Universal Studios Singapore & Sentosa",
        meals: "Breakfast",
        description:
          "Spend the entire day at Sentosa Island's Universal Studios Singapore—Transformers 3D, Jurassic Park Rapids, Ancient Egypt & Far Far Away, plus Wings of Time evening sea show.",
        highlights: ["Universal Studios Singapore", "Sentosa Island", "Wings of Time"],
      },
      {
        day: 3,
        title: "Singapore City Highlights & Night Safari Option",
        meals: "Breakfast",
        description:
          "Explore Merlion Park, Chinatown, Little India, and Orchard Road. Afternoon free for shopping or optional Singapore Zoo / Night Safari excursion.",
        highlights: ["Merlion Park", "Orchard Road", "Chinatown & Little India"],
      },
      {
        day: 4,
        title: "Singapore → Kuala Lumpur via Luxury Coach",
        meals: "Breakfast, Dinner",
        description:
          "Board a comfortable executive coach across the Causeway into Malaysia (passing historic Melaka). Check into your 4★ Kuala Lumpur hotel and enjoy an evening view of the illuminated Petronas Towers.",
        highlights: ["Executive coach border crossing", "Kuala Lumpur check-in"],
      },
      {
        day: 5,
        title: "Batu Caves & Genting Highlands Day Trip",
        meals: "Breakfast",
        description:
          "Morning visit to Batu Caves followed by the scenic Awana SkyWay cable car to Genting Highlands for cool mountain air, SkyAvenue & indoor theme park fun.",
        highlights: ["Batu Caves", "Genting SkyWay Cable Car"],
      },
      {
        day: 6,
        title: "KL City Discovery & Putrajaya / Shopping",
        meals: "Breakfast",
        description:
          "Guided KL City Tour (King's Palace, Merdeka Square, Petronas photo stop) plus afternoon shopping at Pavilion KL and Suria KLCC.",
        highlights: ["KL City Tour", "Pavilion & Suria KLCC"],
      },
      {
        day: 7,
        title: "Kuala Lumpur (KUL) → Colombo (CMB)",
        meals: "Breakfast",
        description:
          "Transfer to KLIA for your direct return flight to Colombo with unforgettable two-country memories.",
        highlights: ["Direct KUL–CMB flight"],
      },
    ],
    inclusions: [
      "Open-jaw CMB–SIN // KUL–CMB airfare with taxes & baggage",
      "3 nights 4★ Singapore + 3 nights 4★ Kuala Lumpur with daily breakfast",
      "Universal Studios Singapore 1-Day Pass + Gardens by the Bay + Genting Cable Car",
      "Executive coach Singapore–KL transfer & all sightseeing transport",
      "Singapore e-Visa processing assistance & Malaysia MDAC filing",
    ],
    exclusions: [
      "Singapore e-Visa statutory fee (~LKR 15,000)",
      "Malaysia Tourism Tax (MYR 10/room/night)",
      "Lunches, personal shopping & travel insurance",
    ],
    departureDates: ["11 Apr 2026 (Avurudu)", "02 Aug 2026", "12 Dec 2026", "20 Feb 2027"],
    faqs: [
      {
        question: "Is the border crossing between Singapore and Malaysia smooth for Sri Lankans?",
        answer:
          "Yes, with a valid multiple/single Singapore visa (exiting Singapore) and Malaysia MDAC submitted, our coach crew guides everyone smoothly through Woodlands/Tuas immigration.",
      },
    ],
  },
  {
    slug: "dubai-5-day-desert-and-city-luxury",
    title: "Dubai 5-Day Desert Safari & City Luxury (Visa Included)",
    shortTitle: "Dubai 5-Day Luxury + Visa",
    destinationSlug: "dubai-uae-tours-from-sri-lanka",
    destinationName: "Dubai & UAE",
    collectionSlugs: [
      "tailor-made-private-holidays",
      "family-and-kids-holidays",
      "overseas-honeymoon-packages",
    ],
    artwork: "dubai",
    duration: "5 Days / 4 Nights",
    nights: 4,
    priceLkr: 289000,
    priceBracket: "200k–300k",
    departureAirport: "Colombo (CMB)",
    flightDuration: "4 hrs 45 mins Direct",
    hotelCategory: "4-Star Al Barsha / Business Bay (5★ Upgrade Available)",
    visaType: "30-Day UAE Tourist e-Visa INCLUDED",
    badge: "Visa Included",
    tagline: "Burj Khalifa 124th floor, 4x4 Desert Safari BBQ, Marina Dhow Cruise & Abu Dhabi Mosque.",
    seoTitle: "Dubai 5-Day Tour Package from Sri Lanka with Visa | LKR 289,000",
    seoDescription:
      "5-day Dubai tour package from Sri Lanka at LKR 289,000 with 30-day UAE Tourist Visa included. Direct CMB flights, Burj Khalifa, Desert Safari & Marina Dhow Cruise.",
    keywords: [
      "Dubai tour packages from Sri Lanka with visa",
      "Dubai tourist visa from Sri Lanka price and requirements",
      "Dubai 5 day package LKR",
    ],
    fiveCs: {
      curation: "Balanced mix of futuristic Downtown icons, Arabian desert adventure & Abu Dhabi grandeur.",
      clarity: "30-day UAE Tourist Visa & OK-to-Board are baked right into the LKR 289,000 rate.",
      convenience: "Direct Emirates or FlyDubai flights from Colombo with pre-arranged DXB airport meet & greet.",
      concierge: "Museum of the Future, Dubai Frame & Miracle Garden add-ons booked in LKR without FX card fees.",
      confidence: "Direct UAE visa sponsorship & licensed Dubai desert operators.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo (CMB) → Dubai & Marina Dhow Cruise",
        meals: "Dinner Cruise",
        description:
          "Arrive at Dubai International (DXB) and transfer to your 4★ Downtown/Al Barsha hotel. Tonight, glide through Dubai Marina on a luxury glass-enclosed Dhow Dinner Cruise with international buffet.",
        highlights: ["DXB arrival transfer", "Dubai Marina Dhow Cruise"],
      },
      {
        day: 2,
        title: "Dubai City Tour & Burj Khalifa 124th Floor",
        meals: "Breakfast",
        description:
          "Morning panoramic tour covering Jumeirah Mosque, Burj Al Arab photo stop, Palm Jumeirah Atlantis Monorail view, and Gold & Spice Souks. Afternoon access to Dubai Mall & Burj Khalifa 124th/125th Floor At The Top + Fountain Show.",
        highlights: ["Burj Khalifa 124th Floor", "Dubai Mall & Fountain", "Palm Jumeirah"],
      },
      {
        day: 3,
        title: "4x4 Red Dunes Desert Safari & Bedouin BBQ",
        meals: "Breakfast, BBQ Dinner",
        description:
          "Relaxed shopping morning before a thrilling 4x4 Land Cruiser pickup at 3:00 PM. Experience dune bashing, sunset photography, camel rides, henna, Tanoura & Fire shows, and a gourmet BBQ dinner under desert stars.",
        highlights: ["4x4 Red Dunes Safari", "Sunset camel ride", "Live BBQ camp dinner"],
      },
      {
        day: 4,
        title: "Abu Dhabi Grand Mosque & Yas Island Tour",
        meals: "Breakfast",
        description:
          "Full-day excursion along Sheikh Zayed Road to Abu Dhabi. Visit the breathtaking Sheikh Zayed Grand Mosque, Emirates Palace photo stop, Heritage Village, and Ferrari World photo stop on Yas Island.",
        highlights: ["Sheikh Zayed Grand Mosque", "Yas Island", "Abu Dhabi Corniche"],
      },
      {
        day: 5,
        title: "Dubai Frame / Shopping → Colombo (CMB)",
        meals: "Breakfast",
        description:
          "Free morning for Mall of the Emirates or Meena Bazaar gold/perfume shopping before your transfer to DXB for your return flight to Colombo.",
        highlights: ["Last-minute duty-free & gold souk time", "Direct DXB–CMB flight"],
      },
    ],
    inclusions: [
      "Return direct airfare CMB–DXB–CMB with taxes & baggage",
      "30-Day UAE Tourist e-Visa + Airline OK-to-Board (OTB) clearance",
      "4 nights 4★ Dubai hotel with daily breakfast",
      "Dubai Marina Dhow Dinner Cruise, Burj Khalifa 124th Floor (Non-Prime) & 4x4 Desert Safari BBQ",
      "Half-Day Dubai City Tour + Full-Day Abu Dhabi Grand Mosque Tour",
    ],
    exclusions: [
      "Dubai Tourism Dirham (AED 15–20 per room/night paid at hotel)",
      "Museum of the Future / Ferrari World ride passes (optional LKR add-ons)",
      "Personal shopping & travel insurance",
    ],
    departureDates: ["Daily Private Departures", "13 Apr 2026", "15 Aug 2026", "19 Dec 2026"],
    faqs: [
      {
        question: "Do solo female or young male Sri Lankan travellers get Dubai visa approval easily?",
        answer:
          "Approval rules vary periodically by age/nationality, and booking flight + hotel + visa together through a licensed operator like TuCan Holidays significantly increases approval certainty.",
      },
    ],
  },
  {
    slug: "maldives-4-day-all-inclusive-honeymoon",
    title: "Maldives 4-Day All-Inclusive Resort & Honeymoon Escape",
    shortTitle: "Maldives 4-Day All-Inclusive",
    destinationSlug: "maldives-holidays-from-sri-lanka",
    destinationName: "Maldives",
    collectionSlugs: [
      "overseas-honeymoon-packages",
      "tailor-made-private-holidays",
    ],
    artwork: "maldives",
    duration: "4 Days / 3 Nights",
    nights: 3,
    priceLkr: 325000,
    priceBracket: "300k–400k",
    departureAirport: "Colombo (CMB)",
    flightDuration: "1 hr 15 mins Direct",
    hotelCategory: "4★/5★ Private Island Resort (Water Villa Upgrade)",
    visaType: "Free 30-Day Visa on Arrival + IMUGA",
    badge: "Honeymoon #1",
    tagline: "Zero visa hassle, 75-minute flight from Colombo, unlimited dining & turquoise lagoon villas.",
    seoTitle: "Maldives 4-Day All-Inclusive Honeymoon Package from Sri Lanka | LKR 325,000",
    seoDescription:
      "Maldives all-inclusive honeymoon package from Sri Lanka starting at LKR 325,000. 1hr 15m from CMB, private island resort, return speedboat transfers & romantic inclusions.",
    keywords: [
      "Maldives honeymoon packages from Sri Lanka",
      "overseas honeymoon destinations from Sri Lanka",
      "all inclusive international tour packages Sri Lanka",
    ],
    fiveCs: {
      curation: "Hand-vetted private island resorts near Malé with vibrant house reefs & romantic dining.",
      clarity: "Green Tax, 10% Service Charge, 17% GST & speedboat transfers are 100% included in LKR.",
      convenience: "75-minute direct hop from Colombo—leave at breakfast and dip in the lagoon by lunch.",
      concierge: "Complimentary honeymoon bed decor, celebration cake & sunset dolphin cruise coordination.",
      confidence: "Direct island contracts via our Colombo & London luxury resort desks.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo (CMB) → Malé → Private Speedboat to Resort",
        meals: "Lunch, Dinner (All-Inclusive)",
        description:
          "Board your quick 75-minute morning flight from CMB to Malé. Our resort airport host greets you and escorts you aboard a private/shared speedboat across turquoise atolls directly to your island check-in.",
        highlights: ["75-min flight from CMB", "Speedboat lagoon arrival", "Welcome drinks"],
      },
      {
        day: 2,
        title: "House Reef Snorkelling, Kayaking & Sunset Cruise",
        meals: "Breakfast, Lunch, Dinner & Unlimited Beverages",
        description:
          "Wake up to ocean waves. Enjoy complimentary non-motorised watersports (kayaks, stand-up paddleboards, snorkel gear), lounge by the infinity pool, and set sail on an optional sunset dolphin cruise.",
        highlights: ["House reef snorkelling", "Complimentary kayaks/SUP", "All-inclusive dining"],
      },
      {
        day: 3,
        title: "Couples Spa & Romantic Candlelit Beach Dinner",
        meals: "Breakfast, Lunch, Dinner & Unlimited Beverages",
        description:
          "Indulge in an optional overwater Balinese spa ritual, capture drone-worthy sandbank portraits, and celebrate with a romantic honeymoon dinner setup by the shoreline.",
        highlights: ["Honeymoon table setup", "Water Villa upgrade option", "Infinity pool sunset"],
      },
      {
        day: 4,
        title: "Morning Lagoon Dip → Speedboat → Colombo (CMB)",
        meals: "Breakfast",
        description:
          "Enjoy a final barefoot breakfast overlooking the Indian Ocean before your scheduled speedboat transfer back to Velana International Airport for your flight to Colombo.",
        highlights: ["Coordinated speedboat to MLE", "Direct flight to CMB"],
      },
    ],
    inclusions: [
      "Return airfare Colombo (CMB) – Malé (MLE) with taxes & baggage",
      "3 nights Beach Villa (upgradeable to Overwater Pool Villa) at a 4★/5★ private island",
      "All-Inclusive meal plan (Breakfast, Lunch, Dinner, afternoon snacks & select beverages)",
      "Return Airport Speedboat transfers + Maldives Green Tax & GST",
      "Honeymoon amenities (valid wedding copy within 6–12 months) & IMUGA filing",
    ],
    exclusions: [
      "Seaplane surcharge if upgrading to outer Baa/Ari Atoll luxury resorts",
      "Motorised watersports (jet ski, parasailing) & spa treatments",
    ],
    departureDates: ["Daily Honeymoon & Weekend Departures"],
    faqs: [
      {
        question: "Can we upgrade 1 or 2 nights to an Overwater Villa?",
        answer:
          "Yes! A popular TuCan split-stay option is 2 nights Beach Villa + 1 night Overwater Villa, keeping budgets balanced while still enjoying the iconic water-villa experience.",
      },
    ],
  },
  {
    slug: "vietnam-hanoi-halong-danang-7-day-explorer",
    title: "Vietnam 7-Day Hanoi, Ha Long Bay & Da Nang Explorer",
    shortTitle: "Vietnam 7-Day Explorer",
    destinationSlug: "vietnam-tours-from-sri-lanka",
    destinationName: "Vietnam",
    collectionSlugs: [
      "fixed-departure-group-tours",
      "tailor-made-private-holidays",
      "family-and-kids-holidays",
    ],
    artwork: "vietnam",
    duration: "7 Days / 6 Nights",
    nights: 6,
    priceLkr: 365000,
    priceBracket: "300k–400k",
    departureAirport: "Colombo (CMB)",
    flightDuration: "1-Stop via SIN / KUL / BKK",
    hotelCategory: "4-Star Boutique Hotels + Overnight Ha Long Cruise",
    visaType: "Vietnam e-Visa Handled by TuCan",
    badge: "Trending 2026",
    tagline: "Overnight Ha Long Bay cruise, Ba Na Hills Golden Bridge & lantern-lit Hoi An.",
    seoTitle: "Vietnam 7-Day Tour Package from Sri Lanka | Hanoi, Ha Long & Da Nang",
    seoDescription:
      "7-day Vietnam tour package from Sri Lanka at LKR 365,000. Overnight Ha Long Bay cruise, Hanoi Old Quarter, Da Nang Golden Bridge, Hoi An & complete e-Visa filing.",
    keywords: [
      "Vietnam tour packages from Sri Lanka",
      "Vietnam e-visa for Sri Lankan citizens",
      "Ha Long Bay Golden Bridge tour Sri Lanka",
    ],
    fiveCs: {
      curation: "Combines Northern UNESCO heritage with Central Vietnam's Golden Bridge & lantern towns.",
      clarity: "Domestic Hanoi–Da Nang flight, Ha Long overnight cabin & cable cars all included in LKR.",
      convenience: "Full Vietnam e-Visa filing and multi-airport flight sync out of Colombo.",
      concierge: "Curated vegetarian, seafood & halal-friendly dining options across every Vietnamese city.",
      confidence: "Vetted 4★ boutique properties & top safety-rated Ha Long cruise vessels.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo (CMB) → Hanoi Old Quarter",
        meals: "Dinner",
        description:
          "Arrive in Hanoi and transfer to your Old Quarter boutique hotel. Stroll around Hoan Kiem Lake and enjoy a vibrant cyclo ride through Hanoi's 36 historic guild streets.",
        highlights: ["Hoan Kiem Lake", "Hanoi Old Quarter", "Cyclo ride"],
      },
      {
        day: 2,
        title: "Hanoi → Ha Long Bay Overnight Luxury Cruise",
        meals: "Breakfast, Lunch, Dinner",
        description:
          "Drive through the Red River Delta to Ha Long Bay. Board your boutique cruise ship, savour fresh seafood lunch while gliding past limestone karsts, kayak through Luon Cave, and enjoy sunset Tai Chi on deck.",
        highlights: ["UNESCO Ha Long Bay", "Overnight cabin cruise", "Kayaking & caves"],
      },
      {
        day: 3,
        title: "Ha Long Sunrise → Hanoi Flight → Da Nang",
        meals: "Breakfast, Brunch",
        description:
          "Sunrise over emerald waters, visit Sung Sot Cave, disembark after brunch, and take a quick domestic flight south to coastal Da Nang.",
        highlights: ["Domestic flight included", "Da Nang My Khe Beach"],
      },
      {
        day: 4,
        title: "Ba Na Hills & Iconic Golden Hands Bridge",
        meals: "Breakfast, Buffet Lunch",
        description:
          "Ride one of the world's longest cable cars up to Ba Na Hills. Walk across the legendary Golden Bridge held by giant stone hands, explore French Village, and enjoy Fantasy Park.",
        highlights: ["Golden Hands Bridge", "Ba Na Hills Cable Car", "French Village"],
      },
      {
        day: 5,
        title: "Coconut Basket Boats & Hoi An Lantern Town",
        meals: "Breakfast, Dinner",
        description:
          "Spin through Bay Mau coconut forest in traditional round basket boats before heading to UNESCO-listed Hoi An Ancient Town—famous for yellow heritage walls, tailors, and glowing river lanterns.",
        highlights: ["Cam Thanh Basket Boats", "Hoi An Lantern Ancient Town"],
      },
      {
        day: 6,
        title: "Marble Mountains & Dragon Bridge Leisure Day",
        meals: "Breakfast",
        description:
          "Morning climb through Marble Mountains' sacred caves and pagodas, followed by free afternoon beach/shopping time and Dragon Bridge fire show (weekends).",
        highlights: ["Marble Mountains", "Han Market shopping", "Dragon Bridge"],
      },
      {
        day: 7,
        title: "Da Nang → Colombo (CMB)",
        meals: "Breakfast",
        description:
          "Transfer to Da Nang International Airport for your smooth return journey to Colombo.",
        highlights: ["Seamless 1-stop return to CMB"],
      },
    ],
    inclusions: [
      "Return international airfare from CMB + domestic Hanoi–Da Nang flight",
      "5 nights 4★ hotels + 1 night Luxury Ha Long Bay Cruise (balcony/sea-view cabin)",
      "Daily breakfast, Ha Long full-board meals & Ba Na Hills lunch",
      "Ba Na Hills cable car, Golden Bridge, Hoi An & Marble Mountains tickets",
      "Vietnam e-Visa application handling",
    ],
    exclusions: [
      "Vietnam e-Visa government stamp (~USD 25 / LKR 8,000)",
      "Tipping for local driver/guide & personal expenses",
    ],
    departureDates: ["15 Apr 2026", "20 Jun 2026", "09 Aug 2026", "14 Dec 2026"],
    faqs: [
      {
        question: "Can we add Ho Chi Minh City & Mekong Delta to this itinerary?",
        answer:
          "Yes, we offer a 9-day North-to-South Grand Vietnam extension adding Ho Chi Minh City, Cu Chi Tunnels & Mekong Delta from LKR 425,000.",
      },
    ],
  },
  {
    slug: "bali-ubud-and-beach-6-day-romantic-escape",
    title: "Bali 6-Day Ubud Jungle Villa & Beach Romantic Escape",
    shortTitle: "Bali 6-Day Romantic Escape",
    destinationSlug: "bali-indonesia-tours-from-sri-lanka",
    destinationName: "Bali, Indonesia",
    collectionSlugs: [
      "overseas-honeymoon-packages",
      "tailor-made-private-holidays",
    ],
    artwork: "bali",
    duration: "6 Days / 5 Nights",
    nights: 5,
    priceLkr: 295000,
    priceBracket: "200k–300k",
    departureAirport: "Colombo (CMB)",
    flightDuration: "1-Stop via KUL / SIN",
    hotelCategory: "Ubud Private Pool Villa + 4★ Seminyak Beach Resort",
    visaType: "e-Visa on Arrival (e-VOA)",
    badge: "Couples Pick",
    tagline: "Ubud private pool villas, Bali Swing, Nusa Penida cliffs & Uluwatu sunset Kecak.",
    seoTitle: "Bali 6-Day Tour Package from Sri Lanka for Couples | LKR 295,000",
    seoDescription:
      "Romantic 6-day Bali tour package from Sri Lanka starting at LKR 295,000. Ubud private pool villa, Seminyak beach stay, Nusa Penida boat tour & Bali e-VOA guidance.",
    keywords: [
      "Bali tour packages from Sri Lanka for couples",
      "overseas honeymoon destinations from Colombo",
      "Bali package price in Sri Lanka",
    ],
    fiveCs: {
      curation: "Signature 2-night Ubud rainforest villa + 3-night Seminyak coastal resort split.",
      clarity: "Private English-speaking chauffeur-guide, Nusa Penida fast boat & swing passes included.",
      convenience: "Pre-processed Indonesian e-VOA so couples skip arrival queues at Denpasar.",
      concierge: "Floating breakfast, floral bath setup & sunset beach club reservations arranged.",
      confidence: "Hand-inspected villas and top-rated Balinese private drivers.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo (CMB) → Bali → Ubud Private Pool Villa",
        meals: "Welcome Refreshment",
        description:
          "Arrive at Denpasar (DPS), meet your private Bali driver, and drive inland to serene Ubud. Check into your private pool villa surrounded by tropical palms.",
        highlights: ["Private DPS airport pickup", "Ubud private pool villa"],
      },
      {
        day: 2,
        title: "Tegalalang Rice Terraces, Bali Swing & Kintamani",
        meals: "Breakfast (Floating Option), Lunch",
        description:
          "Start with an optional floating breakfast in your villa pool. Visit Tegalalang Rice Terraces, soar on the iconic Bali Swing, sample Luwak coffee, and admire Mount Batur volcano views over lunch.",
        highlights: ["Floating breakfast option", "Bali Swing", "Mount Batur Kintamani view"],
      },
      {
        day: 3,
        title: "Ubud → Bedugul Water Temple → Seminyak Beach",
        meals: "Breakfast",
        description:
          "Journey past lush hills to Ulun Danu Beratan floating temple and Handara Gate before checking into your beachfront resort in lively Seminyak.",
        highlights: ["Ulun Danu Temple", "Seminyak sunset beach stay"],
      },
      {
        day: 4,
        title: "Full-Day Nusa Penida West Island Adventure",
        meals: "Breakfast, Island Lunch",
        description:
          "Take a morning fast boat to Nusa Penida. Explore T-Rex-shaped Kelingking Beach, Angel's Billabong, Broken Beach, and Crystal Bay with private island transport.",
        highlights: ["Kelingking Beach", "Broken Beach & Angel's Billabong", "Fast boat included"],
      },
      {
        day: 5,
        title: "Nusa Dua Watersports & Uluwatu Sunset Cliff Temple",
        meals: "Breakfast, Jimbaran Seafood Dinner",
        description:
          "Morning Tanjung Benoa beach watersports (optional banana boat/parasailing), then sunset at cliff-top Uluwatu Temple watching the dramatic Kecak Fire Dance, followed by candlelit seafood on Jimbaran Bay.",
        highlights: ["Uluwatu Temple", "Jimbaran Beach Dinner"],
      },
      {
        day: 6,
        title: "Bali (DPS) → Colombo (CMB)",
        meals: "Breakfast",
        description:
          "Enjoy Krisna souvenir shopping or a Balinese massage before transferring to Denpasar Airport for your flight back to Colombo.",
        highlights: ["Private airport drop-off"],
      },
    ],
    inclusions: [
      "Return flights CMB–DPS–CMB with taxes & checked luggage",
      "2 nights Ubud Private Pool Villa + 3 nights 4★ Seminyak/Kuta Beach Resort",
      "Private AC car with dedicated English-speaking Bali driver throughout",
      "Nusa Penida West Island return fast boat + lunch + Uluwatu & Tegalalang entries",
      "Jimbaran Bay Beachfront Sunset Dinner & Bali e-VOA preparation",
    ],
    exclusions: [
      "Indonesia VoA (~IDR 500,000) & Bali Tourist Levy (IDR 150,000)",
      "Personal watersports & travel insurance",
    ],
    departureDates: ["Daily Private Departures"],
    faqs: [
      {
        question: "Is Bali suitable for families as well as couples?",
        answer:
          "Absolutely! We convert the Ubud pool villa into a 2-bedroom family villa and include Bali Safari & Marine Park or Waterbom Bali for kids.",
      },
    ],
  },
  {
    slug: "baku-azerbaijan-6-day-eurasian-discovery",
    title: "Baku & Gabala 6-Day Eurasian Discovery (e-Visa Included)",
    shortTitle: "Baku & Gabala 6-Day Tour",
    destinationSlug: "azerbaijan-turkey-tours-from-sri-lanka",
    destinationName: "Azerbaijan",
    collectionSlugs: [
      "fixed-departure-group-tours",
      "tailor-made-private-holidays",
      "overseas-honeymoon-packages",
    ],
    artwork: "azerbaijan",
    duration: "6 Days / 5 Nights",
    nights: 5,
    priceLkr: 385000,
    priceBracket: "300k–400k",
    departureAirport: "Colombo (CMB)",
    flightDuration: "1-Stop via DXB / SHJ / DOH",
    hotelCategory: "4-Star Baku Nizami Street & Gabala Resort",
    visaType: "Azerbaijan ASAN e-Visa INCLUDED",
    badge: "European Vibe",
    tagline: "Parisian-style Baku boulevards, Flame Towers & Caucasus cable cars—no Schengen hassle.",
    seoTitle: "Baku Azerbaijan 6-Day Tour Package from Sri Lanka | LKR 385,000",
    seoDescription:
      "6-day Baku & Gabala Azerbaijan tour package from Sri Lanka at LKR 385,000. Includes ASAN e-Visa, CMB flights, Heydar Aliyev Center, Shahdag/Gabala mountains & Old City.",
    keywords: [
      "Baku Azerbaijan tour from Sri Lanka",
      "Azerbaijan tour packages from Colombo",
      "affordable European vibe destinations from Sri Lanka",
    ],
    fiveCs: {
      curation: "Pairs cosmopolitan Baku with alpine Caucasus peaks in Gabala & Shahdag.",
      clarity: "ASAN e-Visa, CMB return airfare, cable cars & mountain transfers included in LKR.",
      convenience: "Approved ASAN e-Visa in 3–4 working days with zero embassy interviews.",
      concierge: "Sri Lankan/English-speaking guides plus Baku Nizami Street halal & vegetarian dining.",
      confidence: "Curated with our London-region Eurasia specialists for European-grade comfort.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo (CMB) → Baku & Evening Nizami Street",
        meals: "Dinner",
        description:
          "Fly from Colombo via Dubai/Doha to Heydar Aliyev International Airport (GYD). Check into your central 4★ Baku hotel and stroll pedestrian-only Nizami Street.",
        highlights: ["Baku arrival", "Nizami Street boulevard"],
      },
      {
        day: 2,
        title: "Baku Old City (Icherisheher) & Flame Towers",
        meals: "Breakfast",
        description:
          "Explore UNESCO-listed Icherisheher Old City, Maiden Tower, Palace of the Shirvanshahs, Little Venice canals, and Highland Park overlooking the glowing Flame Towers and Caspian Sea.",
        highlights: ["UNESCO Old City", "Flame Towers viewpoint", "Baku Boulevard"],
      },
      {
        day: 3,
        title: "Absheron Fire Temple, Burning Mountain & Heydar Aliyev Center",
        meals: "Breakfast",
        description:
          "Visit the ancient Ateshgah Fire Temple, Yanar Dag eternal natural gas flames, and capture photos at Zaha Hadid's futuristic Heydar Aliyev Center.",
        highlights: ["Ateshgah Fire Temple", "Yanar Dag", "Heydar Aliyev Center"],
      },
      {
        day: 4,
        title: "Gabala Caucasus Mountains & Tufandag Cable Car",
        meals: "Breakfast",
        description:
          "Scenic drive into the Caucasus mountains to Gabala! Ride the Tufandag Mountain Resort cable cars (snow-covered Nov–Mar; alpine green Apr–Oct) and visit emerald Nohur Lake.",
        highlights: ["Tufandag Cable Car", "Nohur Lake", "Caucasus peaks"],
      },
      {
        day: 5,
        title: "Gobustan Mud Volcanoes & Carpet Museum Shopping",
        meals: "Breakfast",
        description:
          "Return to Baku with stops at Gobustan Rock Art & Mud Volcanoes (optional), the rolled-carpet Azerbaijan Carpet Museum, and Deniz Mall.",
        highlights: ["Deniz Mall & Carpet Museum", "Artisan souvenirs"],
      },
      {
        day: 6,
        title: "Baku (GYD) → Colombo (CMB)",
        meals: "Breakfast",
        description:
          "Transfer to Baku airport for your return flight to Colombo.",
        highlights: ["Private airport transfer"],
      },
    ],
    inclusions: [
      "Return airfare Colombo (CMB) – Baku (GYD) with taxes & baggage",
      "Official Azerbaijan ASAN e-Visa included",
      "5 nights 4★ central Baku hotel with daily buffet breakfast",
      "Baku Old City, Absheron Fire Tour & Full-Day Gabala + Tufandag Cable Car",
      "All AC tourist coach/sedan transfers & English-speaking guide",
    ],
    exclusions: [
      "Shahdag Mountain Coaster / ski gear rentals",
      "Lunches, dinners (except Day 1) & travel insurance",
    ],
    departureDates: ["14 Apr 2026", "10 Jul 2026", "16 Oct 2026", "21 Dec 2026"],
    faqs: [
      {
        question: "When can Sri Lankans see snow in Azerbaijan?",
        answer:
          "December through March brings reliable snow in Gabala (Tufandag) and Shahdag mountain resorts—making Baku a top winter snow trip without needing a Schengen visa.",
      },
    ],
  },
  {
    slug: "india-golden-triangle-6-day-heritage-tour",
    title: "India Golden Triangle 6-Day Delhi, Agra & Jaipur Heritage Tour",
    shortTitle: "India Golden Triangle 6-Day",
    destinationSlug: "india-tours-from-sri-lanka",
    destinationName: "India",
    collectionSlugs: [
      "fixed-departure-group-tours",
      "dambadiva-and-pilgrimage-tours",
      "family-and-kids-holidays",
    ],
    artwork: "india",
    duration: "6 Days / 5 Nights",
    nights: 5,
    priceLkr: 215000,
    priceBracket: "200k–300k",
    departureAirport: "Colombo (CMB)",
    flightDuration: "3 hrs 35 mins Direct to Delhi",
    hotelCategory: "4-Star Boutique & Heritage Stays",
    visaType: "India e-Tourist Visa Handled",
    badge: "Heritage Classic",
    tagline: "Sunrise at the Taj Mahal, Pink City Jaipur palaces & Old Delhi bazaars from Colombo.",
    seoTitle: "India Golden Triangle 6-Day Tour Package from Sri Lanka | LKR 215,000",
    seoDescription:
      "6-day India Golden Triangle tour package from Sri Lanka (Delhi, Agra Taj Mahal & Jaipur) from LKR 215,000. Direct CMB–DEL flights, heritage hotels & India e-Visa support.",
    keywords: [
      "India tour packages from Sri Lanka",
      "Golden Triangle India tour from Colombo",
      "Taj Mahal tour package price in Sri Lanka",
    ],
    fiveCs: {
      curation: "Sunrise Taj Mahal entry plus royal Rajasthani Amber Fort & heritage haveli dining.",
      clarity: "LKR 215,000 covers direct Colombo–Delhi flights, private AC Toyota/coach & 5 breakfasts.",
      convenience: "Preferential Sri Lankan India e-Visa processed online in 2–4 working days.",
      concierge: "Trusted Indian heritage guides + authentic shopping guidance (sarees, leather, gems).",
      confidence: "Zero tourist-trap detours—vetted 4★ Delhi, Agra & Jaipur properties.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo (CMB) → New Delhi Heritage Arrival",
        meals: "Dinner",
        description:
          "Fly direct from Colombo to Indira Gandhi International Airport (DEL). Transfer to your hotel and relax before an evening welcome dinner.",
        highlights: ["Direct CMB–DEL flight", "4★ Delhi check-in"],
      },
      {
        day: 2,
        title: "Old & New Delhi Exploration → Agra",
        meals: "Breakfast",
        description:
          "Morning tour of Jama Masjid, Humayun's Tomb, Qutub Minar, India Gate & Parliament drive-past. Afternoon Yamuna Expressway drive to Agra.",
        highlights: ["Qutub Minar", "India Gate", "Yamuna Expressway to Agra"],
      },
      {
        day: 3,
        title: "Sunrise Taj Mahal, Agra Fort → Jaipur via Fatehpur Sikri",
        meals: "Breakfast",
        description:
          "Witness the Taj Mahal glowing at sunrise! After breakfast, explore red sandstone Agra Fort, then drive to Jaipur stopping at UNESCO ghost capital Fatehpur Sikri.",
        highlights: ["Taj Mahal Sunrise", "Agra Fort", "Fatehpur Sikri"],
      },
      {
        day: 4,
        title: "Jaipur Pink City, Amber Fort & Hawa Mahal",
        meals: "Breakfast, Cultural Dinner",
        description:
          "Ascend Amber Fort (Sheesh Mahal mirror palace), photograph Jal Mahal & Hawa Mahal (Palace of Winds), and visit City Palace & Jantar Mantar.",
        highlights: ["Amber Fort", "Hawa Mahal", "Rajasthani folk dinner"],
      },
      {
        day: 5,
        title: "Jaipur → Delhi Sarojini / Connaught Place Shopping",
        meals: "Breakfast",
        description:
          "Drive back to Delhi with free afternoon shopping time at Connaught Place, Janpath, or Dilli Haat for textiles, jewellery, and spices.",
        highlights: ["Delhi bazaar shopping", "Dilli Haat crafts"],
      },
      {
        day: 6,
        title: "Delhi (DEL) → Colombo (CMB)",
        meals: "Breakfast",
        description:
          "Transfer to Delhi Airport for your direct afternoon flight home to Colombo.",
        highlights: ["Direct DEL–CMB return"],
      },
    ],
    inclusions: [
      "Return direct airfare CMB–DEL–CMB with airport taxes & baggage",
      "5 nights 4★ hotels in Delhi, Agra & Jaipur with daily breakfast",
      "Private AC transport throughout the Golden Triangle circuit",
      "English-speaking local guides & Rajasthani cultural dinner in Jaipur",
      "India e-Tourist Visa filing support",
    ],
    exclusions: [
      "India e-Visa fee (~LKR 8,500) & monument camera fees",
      "Personal shopping & gratuities",
    ],
    departureDates: ["Monthly Group Departures & Daily Private Trips"],
    faqs: [
      {
        question: "Are Taj Mahal tickets different for Sri Lankan (SAARC) citizens?",
        answer:
          "Yes! Sri Lankan passport holders enjoy discounted BIMSTEC/SAARC monument entry rates across Indian ASI monuments like the Taj Mahal and Agra Fort—a huge saving!",
      },
    ],
  },
];

export function getPackageBySlug(slug: string): TourPackage | undefined {
  return PACKAGES.find((p) => p.slug === slug);
}

export function getPackagesByDestination(destinationSlug: string): TourPackage[] {
  return PACKAGES.filter((p) => p.destinationSlug === destinationSlug);
}

export function getPackagesByCollection(collectionSlug: string): TourPackage[] {
  return PACKAGES.filter((p) => p.collectionSlugs.includes(collectionSlug));
}
