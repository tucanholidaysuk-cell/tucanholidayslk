export type VisaCategory = "Visa-Free / VoA" | "Fast e-Visa" | "Embassy / VFS Visa";

export interface VisaRequirementItem {
  country: string;
  region: string;
  category: VisaCategory;
  statusLabel: string;
  processingTime: string;
  feeGuideLkr: string;
  validityStay: string;
  keyDocuments: string[];
  destinationSlug?: string;
}

export const SRI_LANKA_VISAS: VisaRequirementItem[] = [
  {
    country: "Maldives",
    region: "South Asia",
    category: "Visa-Free / VoA",
    statusLabel: "Free 30-Day Visa on Arrival",
    processingTime: "Instant at Malé (MLE) + IMUGA form",
    feeGuideLkr: "Complimentary (Free)",
    validityStay: "30 days",
    keyDocuments: [
      "Sri Lankan passport (valid 1+ month; 6 months advised)",
      "Confirmed resort/hotel booking & return ticket",
      "IMUGA online traveller declaration (96 hrs before flight)",
    ],
    destinationSlug: "maldives-holidays-from-sri-lanka",
  },
  {
    country: "Malaysia",
    region: "Southeast Asia",
    category: "Visa-Free / VoA",
    statusLabel: "Visa-Free (30 Days) + MDAC",
    processingTime: "MDAC submitted 3 days before flight",
    feeGuideLkr: "Complimentary (MDAC included in tours)",
    validityStay: "Up to 30 days",
    keyDocuments: [
      "Sri Lankan passport (6+ months validity)",
      "Malaysia Digital Arrival Card (MDAC) confirmation",
      "Confirmed return CMB–KUL ticket & hotel voucher",
    ],
    destinationSlug: "malaysia-tours-from-sri-lanka",
  },
  {
    country: "Thailand",
    region: "Southeast Asia",
    category: "Visa-Free / VoA",
    statusLabel: "60-Day Visa Exemption / TDAC",
    processingTime: "Pre-arrival digital card / instant entry",
    feeGuideLkr: "Complimentary entry facilitation",
    validityStay: "Up to 60 days",
    keyDocuments: [
      "Sri Lankan passport (6+ months validity)",
      "Confirmed return flight & hotel reservation",
      "Proof of travel funds (THB 20,000 / equivalent per person)",
    ],
    destinationSlug: "thailand-tours-from-sri-lanka",
  },
  {
    country: "Bali (Indonesia)",
    region: "Southeast Asia",
    category: "Visa-Free / VoA",
    statusLabel: "e-Visa on Arrival (e-VOA / VoA)",
    processingTime: "Instant online e-VOA",
    feeGuideLkr: "~LKR 10,500 (IDR 500,000) + Tourist Levy",
    validityStay: "30 days (extendable once)",
    keyDocuments: [
      "Sri Lankan passport (6+ months validity)",
      "Return flight ticket & Bali accommodation",
      "Pre-paid e-VOA & Bali Levy receipt",
    ],
    destinationSlug: "bali-indonesia-tours-from-sri-lanka",
  },
  {
    country: "Dubai & UAE",
    region: "Middle East",
    category: "Fast e-Visa",
    statusLabel: "30-Day / 60-Day Tourist e-Visa",
    processingTime: "3–5 working days (Express 48h available)",
    feeGuideLkr: "From LKR 34,000 (or Included in Packages)",
    validityStay: "30 or 60 days single/multiple",
    keyDocuments: [
      "Clear colour scan of Sri Lankan passport bio page",
      "White-background digital passport photograph",
      "Confirmed flight ticket & hotel booking (sponsored via TuCan)",
    ],
    destinationSlug: "dubai-uae-tours-from-sri-lanka",
  },
  {
    country: "Singapore",
    region: "Southeast Asia",
    category: "Fast e-Visa",
    statusLabel: "Authorised Agent e-Visa",
    processingTime: "4–6 working days via Colombo Desk",
    feeGuideLkr: "LKR 14,500 – 18,000 (incl. submission)",
    validityStay: "Up to 30 days per entry (9 weeks–2 yrs validity)",
    keyDocuments: [
      "Signed Form 14A & original passport (6+ months)",
      "3 months stamped bank statements & employment/business letter",
      "Matte white photo (35x45mm) & confirmed flight/hotel",
    ],
    destinationSlug: "singapore-tours-from-sri-lanka",
  },
  {
    country: "Vietnam",
    region: "Southeast Asia",
    category: "Fast e-Visa",
    statusLabel: "Official Vietnam e-Visa",
    processingTime: "4–6 working days",
    feeGuideLkr: "LKR 12,500 – 16,500 (incl. assistance)",
    validityStay: "Up to 90 days (Single or Multiple)",
    keyDocuments: [
      "Passport bio page scan (6+ months validity)",
      "Digital portrait photo (no glasses)",
      "Exact entry & exit airport ports matching tickets",
    ],
    destinationSlug: "vietnam-tours-from-sri-lanka",
  },
  {
    country: "Azerbaijan (Baku)",
    region: "Eurasia / Caucasus",
    category: "Fast e-Visa",
    statusLabel: "ASAN Official e-Visa",
    processingTime: "3–4 working days",
    feeGuideLkr: "~LKR 11,500 (Standard ASAN)",
    validityStay: "30 days",
    keyDocuments: [
      "Sri Lankan passport scan (valid 3+ months beyond stay)",
      "Hotel address in Baku & travel dates",
    ],
    destinationSlug: "azerbaijan-turkey-tours-from-sri-lanka",
  },
  {
    country: "India",
    region: "South Asia",
    category: "Fast e-Visa",
    statusLabel: "India e-Tourist Visa",
    processingTime: "2–4 working days",
    feeGuideLkr: "Preferential SAARC fee (~LKR 8,500 – 12,000)",
    validityStay: "30 days / 1 year / 5 years",
    keyDocuments: [
      "Sri Lankan passport (6+ months validity, 2 blank pages)",
      "Digital square white-background photo & bio scan",
    ],
    destinationSlug: "india-tours-from-sri-lanka",
  },
  {
    country: "United Kingdom (UK)",
    region: "Europe",
    category: "Embassy / VFS Visa",
    statusLabel: "UK Standard Visitor Visa (VFS)",
    processingTime: "15–20 working days post-biometrics",
    feeGuideLkr: "UKVI Fee (~GBP 115) + TuCan Dossier Prep",
    validityStay: "6 months / 2, 5 or 10 years",
    keyDocuments: [
      "6 months personal/company bank statements & source of income",
      "Employment leave letter / BR / tax returns & property ties",
      "Detailed itinerary or UK sponsor invitation (London desk vetted)",
    ],
    destinationSlug: "europe-uk-tours-from-sri-lanka",
  },
  {
    country: "Schengen (Europe)",
    region: "Europe",
    category: "Embassy / VFS Visa",
    statusLabel: "Schengen Short-Stay Visa (VFS Colombo)",
    processingTime: "15–25 working days",
    feeGuideLkr: "EUR 90 Embassy + VFS + TuCan Dossier Prep",
    validityStay: "Up to 90 days in 180-day period",
    keyDocuments: [
      "EUR 30,000 medical travel insurance & confirmed hotel/flight plan",
      "6 months bank statements, salary slips / business registration",
      "Cover letter, tie-to-Sri-Lanka proofs & VFS biometric booking",
    ],
    destinationSlug: "europe-uk-tours-from-sri-lanka",
  },
  {
    country: "Turkey",
    region: "Eurasia",
    category: "Embassy / VFS Visa",
    statusLabel: "Sticker Visa (or e-Visa w/ UK/US/Schengen)",
    processingTime: "10–15 working days via Gateway/VFS",
    feeGuideLkr: "Sticker Visa + Service (~LKR 24,000+)",
    validityStay: "30 days",
    keyDocuments: [
      "Passport, 3–6 months bank statements & employment letter",
      "Confirmed flights, hotel vouchers & travel insurance",
      "(Holders of valid UK/US/Schengen visa qualify for instant Turkish e-Visa)",
    ],
    destinationSlug: "azerbaijan-turkey-tours-from-sri-lanka",
  },
];
