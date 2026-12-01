import { NextResponse } from "next/server";
import { DESTINATIONS } from "@/data/destinations";
import { PACKAGES, type ItineraryDay, type TourPackage } from "@/data/packages";
import { requireAdminResponse } from "@/lib/admin-auth";
import {
  computePriceBracket,
  loadCatalogOverrides,
  saveCatalogOverrides,
  slugify,
} from "@/lib/catalog";
import { revalidateCatalogPaths } from "@/lib/revalidate";

function sanitizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => (typeof item === "string" ? item.trim() : ""))
    .filter(Boolean);
}

function sanitizeItinerary(val: unknown): ItineraryDay[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item, idx) => {
      const row = (item ?? {}) as Partial<ItineraryDay>;
      return {
        day: typeof row.day === "number" && row.day > 0 ? row.day : idx + 1,
        title: typeof row.title === "string" ? row.title.trim() : `Day ${idx + 1}`,
        meals: typeof row.meals === "string" ? row.meals.trim() : "Breakfast",
        description: typeof row.description === "string" ? row.description.trim() : "",
        highlights: sanitizeStringArray(row.highlights),
      };
    })
    .filter((d) => d.title || d.description);
}

function sanitizeFaqs(val: unknown): { question: string; answer: string }[] {
  if (!Array.isArray(val)) return [];
  return val
    .map((item) => {
      const row = (item ?? {}) as { question?: string; answer?: string };
      return {
        question: typeof row.question === "string" ? row.question.trim() : "",
        answer: typeof row.answer === "string" ? row.answer.trim() : "",
      };
    })
    .filter((f) => f.question && f.answer);
}

export async function POST(request: Request) {
  const unauth = await requireAdminResponse();
  if (unauth) return unauth;

  let body: Partial<TourPackage>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  const destinationSlug =
    typeof body.destinationSlug === "string" ? body.destinationSlug.trim() : "";
  const priceLkr = Number(body.priceLkr);

  if (!title) {
    return NextResponse.json({ error: "Deal title is required." }, { status: 400 });
  }

  const destination = DESTINATIONS.find((d) => d.slug === destinationSlug);
  if (!destination) {
    return NextResponse.json({ error: "Valid destination is required." }, { status: 400 });
  }

  if (!Number.isFinite(priceLkr) || priceLkr <= 0) {
    return NextResponse.json({ error: "Valid price in LKR is required." }, { status: 400 });
  }

  const overrides = await loadCatalogOverrides();
  const existingSlugs = new Set([
    ...PACKAGES.map((p) => p.slug),
    ...overrides.customPackages.map((p) => p.slug),
  ]);

  const baseSlug = slugify(
    typeof body.slug === "string" && body.slug.trim() ? body.slug : title
  );
  if (!baseSlug) {
    return NextResponse.json({ error: "Could not derive a valid URL slug." }, { status: 400 });
  }

  let finalSlug = baseSlug;
  let counter = 2;
  while (existingSlugs.has(finalSlug)) {
    finalSlug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const nights =
    Number.isFinite(Number(body.nights)) && Number(body.nights) > 0
      ? Math.round(Number(body.nights))
      : 4;
  const duration =
    typeof body.duration === "string" && body.duration.trim()
      ? body.duration.trim()
      : `${nights + 1} Days / ${nights} Nights`;

  const shortTitle =
    typeof body.shortTitle === "string" && body.shortTitle.trim()
      ? body.shortTitle.trim()
      : title;

  const itinerary = sanitizeItinerary(body.itinerary);
  const inclusions = sanitizeStringArray(body.inclusions);
  const exclusions = sanitizeStringArray(body.exclusions);
  const departureDates = sanitizeStringArray(body.departureDates);
  const faqs = sanitizeFaqs(body.faqs);

  const newPkg: TourPackage = {
    slug: finalSlug,
    title,
    shortTitle,
    destinationSlug: destination.slug,
    destinationName: destination.shortName,
    collectionSlugs: sanitizeStringArray(body.collectionSlugs),
    artwork: destination.artwork,
    imageUrl: typeof body.imageUrl === "string" && body.imageUrl.trim() ? body.imageUrl.trim() : undefined,
    duration,
    nights,
    priceLkr: Math.round(priceLkr),
    priceBracket: body.priceBracket || computePriceBracket(priceLkr),
    departureAirport:
      typeof body.departureAirport === "string" && body.departureAirport.trim()
        ? body.departureAirport.trim()
        : "Colombo (CMB)",
    flightDuration:
      typeof body.flightDuration === "string" && body.flightDuration.trim()
        ? body.flightDuration.trim()
        : destination.flightTimeFromCMB,
    hotelCategory:
      typeof body.hotelCategory === "string" && body.hotelCategory.trim()
        ? body.hotelCategory.trim()
        : "4-Star Handpicked Accommodation",
    visaType:
      typeof body.visaType === "string" && body.visaType.trim()
        ? body.visaType.trim()
        : destination.visaSummary.status,
    badge:
      typeof body.badge === "string" && body.badge.trim()
        ? body.badge.trim()
        : "Featured Deal",
    tagline:
      typeof body.tagline === "string" && body.tagline.trim()
        ? body.tagline.trim()
        : destination.tagline,
    seoTitle:
      typeof body.seoTitle === "string" && body.seoTitle.trim()
        ? body.seoTitle.trim()
        : `${title} | TuCan Holidays Sri Lanka`,
    seoDescription:
      typeof body.seoDescription === "string" && body.seoDescription.trim()
        ? body.seoDescription.trim()
        : `${title} from Colombo (CMB) starting at LKR ${Math.round(priceLkr).toLocaleString("en-US")}.`,
    keywords: sanitizeStringArray(body.keywords),
    fiveCs: {
      curation:
        body.fiveCs?.curation?.trim() ||
        `Handpicked ${destination.shortName} stay and guided sightseeing.`,
      clarity:
        body.fiveCs?.clarity?.trim() ||
        `Transparent LKR ${Math.round(priceLkr).toLocaleString("en-US")} twin-sharing pricing.`,
      convenience:
        body.fiveCs?.convenience?.trim() ||
        `Curated connections from Colombo (CMB) with seamless airport transfers.`,
      concierge:
        body.fiveCs?.concierge?.trim() ||
        "24/7 Colombo & London WhatsApp travel desk support.",
      confidence:
        body.fiveCs?.confidence?.trim() ||
        "Backed by TuCan Holidays dual-jurisdiction operations.",
    },
    itinerary:
      itinerary.length > 0
        ? itinerary
        : [
            {
              day: 1,
              title: `Colombo (CMB) → ${destination.shortName} Arrival`,
              meals: "Dinner",
              description: `Depart Colombo for ${destination.shortName}, meet our local representative, and check in to your hotel.`,
              highlights: ["Airport meet & greet", "Hotel check-in"],
            },
          ],
    inclusions:
      inclusions.length > 0
        ? inclusions
        : [
            "Return economy flights from Colombo (CMB)",
            "Hotel accommodation with daily breakfast",
            "Airport transfers & sightseeing as per itinerary",
          ],
    exclusions:
      exclusions.length > 0
        ? exclusions
        : ["Personal expenses & tipping", "Travel insurance (available on request)"],
    departureDates:
      departureDates.length > 0 ? departureDates : ["Flexible Daily / Weekly Departures"],
    faqs:
      faqs.length > 0
        ? faqs
        : [
            {
              question: `What is included in ${shortTitle}?`,
              answer:
                "All-inclusive twin-sharing pricing covers return CMB flights, handpicked accommodation, daily breakfast, transfers, and Colombo desk support.",
            },
          ],
  };

  overrides.customPackages.push(newPkg);
  await saveCatalogOverrides(overrides);
  revalidateCatalogPaths([
    `/packages/${newPkg.slug}`,
    `/destinations/${newPkg.destinationSlug}`,
  ]);

  return NextResponse.json({ package: newPkg }, { status: 201 });
}
