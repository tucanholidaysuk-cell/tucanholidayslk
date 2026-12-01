import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Plane,
  Calendar,
  FileCheck2,
  MapPin,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { getDestination, getPackagesForDestination } from "@/lib/catalog";
import { buildMetadata, formatLkr, faqPageJsonLd, CONTACT_INFO } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationArtwork } from "@/components/DestinationArtwork";
import { PackageCard } from "@/components/PackageCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = await getDestination(slug);
  if (!dest) return {};
  return buildMetadata({
    title: dest.seoTitle,
    description: dest.seoDescription,
    path: `/destinations/${dest.slug}`,
    keywords: dest.keywords,
  });
}

export default async function DestinationHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = await getDestination(slug);
  if (!dest) notFound();

  const matchingPackages = await getPackagesForDestination(dest.slug);

  const badgeToneClass =
    dest.visaSummary.badgeTone === "easy"
      ? "bg-emerald-100 text-emerald-900"
      : dest.visaSummary.badgeTone === "evisa"
      ? "bg-tucan-amber-tint text-tucan-amber-warm"
      : "bg-slate-100 text-tucan-green";

  return (
    <>
      <JsonLd data={faqPageJsonLd(dest.faqs)} />

      {/* Hero */}
      <section className="bg-hero-pattern py-12 text-white lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Breadcrumbs
              light
              items={[
                { name: "Home", path: "/" },
                { name: "Outbound Tours", path: "/outbound-tours-from-sri-lanka" },
                { name: dest.shortName, path: `/destinations/${dest.slug}` },
              ]}
            />
            <span className="inline-flex rounded-full bg-tucan-amber px-3.5 py-1 text-xs font-extrabold text-tucan-green-deep">
              {dest.tier}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
              {dest.name}
            </h1>
            <p className="mt-2 text-sm font-semibold text-tucan-amber-bright">
              {dest.countryLabel}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              {dest.overview}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/tailor-made-quote"
                className="inline-flex items-center gap-2 rounded-xl bg-tucan-amber px-5 py-3 text-xs font-extrabold text-tucan-green-deep hover:bg-tucan-amber-bright"
              >
                Plan Custom {dest.shortName} Trip
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`${CONTACT_INFO.colombo.whatsappHref}?text=${encodeURIComponent(
                  `Hi TuCan Holidays! Please send me your latest LKR deals for ${dest.shortName} from Colombo.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp {dest.shortName} Desk
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <div className="h-52">
                <DestinationArtwork
                  theme={dest.artwork}
                  imageUrl={dest.imageUrl}
                  alt={dest.name}
                  className="h-full w-full"
                  showLabel
                />
              </div>
              <div className="grid grid-cols-2 gap-3 bg-tucan-green-deep p-5 text-xs">
                <div>
                  <p className="text-[10px] uppercase text-white/60">Starting From</p>
                  <p className="font-display text-lg font-extrabold text-tucan-amber-bright">
                    {formatLkr(dest.startingPriceLkr)}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-white/60">From Colombo (CMB)</p>
                  <p className="font-bold text-white">{dest.flightTimeFromCMB}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-white/60">Airlines</p>
                  <p className="text-white/90">{dest.directAirlines}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-white/60">Best Season</p>
                  <p className="text-white/90">{dest.bestTimeToVisit}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sri Lankan Passport Visa & Key Highlights */}
      <section className="border-b border-tucan-border bg-tucan-ivory py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-12 lg:px-8">
          {/* Visa Box */}
          <div className="rounded-3xl border border-tucan-border bg-white p-6 shadow-xs lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-tucan-green">
                <FileCheck2 className="h-5 w-5 text-tucan-amber-warm" />
                Sri Lankan Passport Visa Guide
              </h2>
              <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${badgeToneClass}`}>
                {dest.visaSummary.status}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 rounded-2xl bg-tucan-ivory p-4 text-xs sm:grid-cols-2">
              <div>
                <p className="font-bold text-tucan-green">Processing Timeline</p>
                <p className="mt-0.5 text-tucan-muted">{dest.visaSummary.processingTime}</p>
              </div>
              <div>
                <p className="font-bold text-tucan-green">Fee Estimate</p>
                <p className="mt-0.5 text-tucan-muted">{dest.visaSummary.feeEstimateLkr}</p>
              </div>
            </div>

            <ul className="mt-4 space-y-2 text-xs text-tucan-ink">
              {dest.visaSummary.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tucan-green" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/visa-assistance-sri-lanka"
              className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-tucan-amber-warm hover:underline"
            >
              View Full Sri Lanka Visa Desk →
            </Link>
          </div>

          {/* Highlights & Top Cities */}
          <div className="rounded-3xl border border-tucan-border bg-white p-6 shadow-xs lg:col-span-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-tucan-green">
              <Plane className="h-5 w-5 text-tucan-amber-warm" />
              Why Book {dest.shortName} with TuCan Holidays
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs text-tucan-ink">
              {dest.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-tucan-amber" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-tucan-border pt-4">
              <p className="flex items-center gap-1.5 text-xs font-bold text-tucan-green">
                <MapPin className="h-4 w-4 text-tucan-amber-warm" />
                Top Hubs &amp; Cities Covered
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {dest.topCities.map((city) => (
                  <span
                    key={city}
                    className="rounded-full border border-tucan-border bg-tucan-ivory px-3 py-1 text-xs font-semibold text-tucan-green"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Matching Packages */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-tucan-green sm:text-3xl">
                {dest.shortName} Packages Departing Colombo (CMB)
              </h2>
              <p className="mt-1 text-xs text-tucan-muted">
                Transparent LKR twin-sharing rates—fully customisable for couples, families &amp; groups.
              </p>
            </div>
            <Link
              href="/tailor-made-quote"
              className="text-xs font-bold text-tucan-amber-warm hover:underline"
            >
              Need different dates or hotel stars? Request custom quote →
            </Link>
          </div>

          {matchingPackages.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {matchingPackages.map((pkg) => (
                <PackageCard key={pkg.slug} pkg={pkg} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-tucan-border bg-tucan-ivory p-8 text-center">
              <Calendar className="mx-auto h-10 w-10 text-tucan-amber-warm" />
              <h3 className="mt-3 font-display text-xl font-extrabold text-tucan-green">
                100% Tailor-Made {dest.shortName} Itineraries
              </h3>
              <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-tucan-muted">
                Every {dest.shortName} holiday is custom-quoted in LKR by our Colombo &amp; London destination specialists around your exact travel dates, visa profile, and preferred airline from CMB.
              </p>
              <Link
                href="/tailor-made-quote"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-tucan-green px-6 py-3 text-xs font-extrabold text-white hover:bg-tucan-amber hover:text-tucan-green-deep"
              >
                Build My {dest.shortName} Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}

          <div className="mt-10 max-w-4xl">
            <FaqAccordion faqs={dest.faqs} title={`${dest.shortName} Travel FAQs`} />
          </div>
        </div>
      </section>
    </>
  );
}
