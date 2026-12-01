import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Plane,
  Clock,
  Hotel,
  FileCheck2,
  CheckCircle2,
  XCircle,
  CalendarDays,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { getPackage } from "@/lib/catalog";
import {
  buildMetadata,
  formatLkr,
  faqPageJsonLd,
  SITE_URL,
  BRAND_NAME,
  CONTACT_INFO,
} from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationArtwork } from "@/components/DestinationArtwork";
import { FiveCsSection } from "@/components/FiveCsSection";
import { ItineraryAccordion } from "@/components/ItineraryAccordion";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackage(slug);
  if (!pkg) return {};
  return buildMetadata({
    title: pkg.seoTitle,
    description: pkg.seoDescription,
    path: `/packages/${pkg.slug}`,
    keywords: pkg.keywords,
  });
}

export default async function PackageLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = await getPackage(slug);
  if (!pkg) notFound();

  const touristTripJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.title,
    description: pkg.seoDescription,
    touristType: "Sri Lankan Outbound Travellers",
    provider: {
      "@type": "TravelAgency",
      name: BRAND_NAME,
      url: SITE_URL,
    },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: pkg.itinerary.length,
      itemListElement: pkg.itinerary.map((d) => ({
        "@type": "ListItem",
        position: d.day,
        name: `Day ${d.day}: ${d.title}`,
      })),
    },
    offers: {
      "@type": "Offer",
      price: pkg.priceLkr,
      priceCurrency: "LKR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/packages/${pkg.slug}`,
    },
  };

  const whatsappText = encodeURIComponent(
    `Hi TuCan Holidays! I'm interested in "${pkg.title}" (${formatLkr(pkg.priceLkr)}). Please share availability from Colombo (CMB).`
  );

  return (
    <>
      <JsonLd data={[touristTripJsonLd, faqPageJsonLd(pkg.faqs)]} />

      {/* Package Hero */}
      <section className="bg-hero-pattern py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: pkg.destinationName, path: `/destinations/${pkg.destinationSlug}` },
              { name: pkg.shortTitle, path: `/packages/${pkg.slug}` },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-tucan-amber px-3.5 py-1 text-xs font-extrabold text-tucan-green-deep">
                  {pkg.badge}
                </span>
                <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold">
                  {pkg.duration}
                </span>
                <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold">
                  Departs {pkg.departureAirport}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                {pkg.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
                {pkg.tagline}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-xs">
                  <Plane className="h-4 w-4 text-tucan-amber-bright" />
                  <p className="mt-1 text-[10px] uppercase text-white/60">Flight</p>
                  <p className="font-bold">{pkg.flightDuration}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-xs">
                  <Clock className="h-4 w-4 text-tucan-amber-bright" />
                  <p className="mt-1 text-[10px] uppercase text-white/60">Duration</p>
                  <p className="font-bold">{pkg.duration}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-xs">
                  <Hotel className="h-4 w-4 text-tucan-amber-bright" />
                  <p className="mt-1 text-[10px] uppercase text-white/60">Stay</p>
                  <p className="font-bold line-clamp-1">{pkg.hotelCategory}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-xs">
                  <FileCheck2 className="h-4 w-4 text-tucan-amber-bright" />
                  <p className="mt-1 text-[10px] uppercase text-white/60">SL Visa</p>
                  <p className="font-bold line-clamp-1">{pkg.visaType}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <div className="h-48">
                  <DestinationArtwork
                    theme={pkg.artwork}
                    imageUrl={pkg.imageUrl}
                    alt={pkg.title}
                    className="h-full w-full"
                    showLabel
                  />
                </div>
                <div className="bg-tucan-green-deep p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white/65">
                    Transparent All-In Rate
                  </p>
                  <p className="font-display text-3xl font-extrabold text-tucan-amber-bright">
                    {formatLkr(pkg.priceLkr)}
                  </p>
                  <p className="text-xs text-white/75">Per person twin-sharing (CMB Flights Incl.)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Booking Sidebar */}
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 lg:grid-cols-12 lg:px-8">
          <div className="space-y-10 lg:col-span-8">
            {/* The 5 Cs for This Package */}
            <FiveCsSection customNotes={pkg.fiveCs} compact />

            {/* Expandable Day-by-Day Itinerary */}
            <ItineraryAccordion days={pkg.itinerary} />

            {/* Clear Inclusions / Exclusions */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-6">
                <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-tucan-green">
                  <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                  What&apos;s Included in LKR Price
                </h2>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-tucan-ink">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-amber-200 bg-tucan-amber-tint/50 p-6">
                <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-tucan-green">
                  <XCircle className="h-5 w-5 text-tucan-amber-warm" />
                  Clear Exclusions (No Surprises)
                </h2>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-tucan-ink">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2">
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-tucan-amber-warm" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <FaqAccordion faqs={pkg.faqs} title="Package & Departure FAQs" />
          </div>

          {/* Sticky Booking Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-5 rounded-3xl border border-tucan-border bg-tucan-ivory p-6 shadow-md">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-tucan-amber-warm">
                  Book With Confidence
                </span>
                <p className="mt-1 font-display text-3xl font-extrabold text-tucan-green">
                  {formatLkr(pkg.priceLkr)}
                </p>
                <p className="text-xs text-tucan-muted">
                  per person twin-sharing • CMB return airfare included
                </p>
              </div>

              <div className="rounded-2xl border border-tucan-border bg-white p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold text-tucan-green">
                  <CalendarDays className="h-4 w-4 text-tucan-amber-warm" />
                  Upcoming Departures
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {pkg.departureDates.map((date) => (
                    <span
                      key={date}
                      className="rounded-lg bg-tucan-ivory px-2.5 py-1 text-[11px] font-semibold text-tucan-green"
                    >
                      {date}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={`${CONTACT_INFO.colombo.whatsappHref}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-tucan-amber py-3.5 text-xs font-extrabold text-tucan-green-deep shadow hover:bg-tucan-amber-bright"
                >
                  <MessageCircle className="h-4 w-4" />
                  Reserve / Inquire via WhatsApp
                </a>
                <Link
                  href="/tailor-made-quote"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-tucan-green py-3.5 text-xs font-extrabold text-white hover:bg-tucan-green-soft"
                >
                  Customise Dates or 5★ Upgrade
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="border-t border-tucan-border pt-4 text-[11px] text-tucan-muted">
                <p className="font-bold text-tucan-green">Need Sri Lankan Visa Support?</p>
                <p className="mt-1">
                  {pkg.visaType}. Our Colombo 03 desk handles your complete documentation.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
