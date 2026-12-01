import Link from "next/link";
import {
  ArrowRight,
  PlaneTakeoff,
  ShieldCheck,
  Sparkles,
  Star,
  CalendarDays,
  BookOpen,
  FileCheck2,
  MapPin,
} from "lucide-react";
import { DESTINATIONS, type DestinationTier } from "@/data/destinations";
import { COLLECTIONS } from "@/data/collections";
import { GUIDES } from "@/data/guides";
import { TESTIMONIALS, SEASONAL_WINDOWS } from "@/data/site";
import { buildMetadata, formatLkr } from "@/lib/seo";
import { TrustBar } from "@/components/TrustBar";
import { FiveCsSection } from "@/components/FiveCsSection";
import { HomeSearchExplorer } from "@/components/HomeSearchExplorer";
import { DestinationArtwork } from "@/components/DestinationArtwork";

export const metadata = buildMetadata({
  title: "TuCan Holidays Sri Lanka | Outbound Tour Packages from Colombo (CMB)",
  description:
    "Discover outbound tour packages from Sri Lanka in transparent LKR pricing. Backed by Colombo & London offices—Thailand, Malaysia, Singapore, Dubai, Maldives, Bali, Vietnam & Europe.",
  path: "/",
  keywords: [
    "outbound tour packages from Sri Lanka",
    "international holiday packages from Sri Lanka",
    "best outbound travel agency in Colombo",
    "Thailand tour packages from Sri Lanka",
    "Malaysia tour packages from Sri Lanka",
    "Dubai tour packages from Sri Lanka with visa",
  ],
});

const TIERS: DestinationTier[] = [
  "Short-Haul Budget & Shopping",
  "Visa-Easy Luxury & Honeymoon",
  "Cultural & Regional Tours",
  "Aspirational Long-Haul",
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-hero-pattern relative overflow-hidden text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-tucan-amber/40 bg-tucan-green-deep/80 px-4 py-1.5 text-xs font-bold text-tucan-amber-bright">
              <Sparkles className="h-3.5 w-3.5" />
              Colombo (CMB) &amp; London Dual-Jurisdiction Tour Operator
            </div>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Making Every Holiday{" "}
              <span className="text-tucan-amber-bright">Extraordinary.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Bridge the gap between effortless short-haul Asian escapes and handcrafted luxury journeys. Transparent all-inclusive{" "}
              <strong className="text-white">LKR pricing</strong>, direct departures from{" "}
              <strong className="text-white">Bandaranaike International Airport (CMB)</strong>, and full Sri Lankan passport visa care.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/outbound-tours-from-sri-lanka"
                className="inline-flex items-center gap-2 rounded-xl bg-tucan-amber px-6 py-3.5 text-sm font-extrabold text-tucan-green-deep shadow-lg transition-all hover:bg-tucan-amber-bright"
              >
                Explore LKR Packages
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tailor-made-quote"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                Build Tailor-Made Quote
              </Link>
              <Link
                href="/visa-assistance-sri-lanka"
                className="inline-flex items-center gap-2 rounded-xl border border-tucan-amber/40 px-5 py-3.5 text-sm font-bold text-tucan-amber-bright hover:bg-tucan-green-deep/60"
              >
                <FileCheck2 className="h-4 w-4" />
                SL Visa Desk
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/15 pt-6 text-xs text-white/80">
              <span className="flex items-center gap-1.5">
                <PlaneTakeoff className="h-4 w-4 text-tucan-amber-bright" />
                From LKR 185,000 All-In
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-tucan-amber-bright" />
                Sri Lankan Tour Managers
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-tucan-amber-bright" />
                Galle Rd, Colombo 03 &amp; Soho, London
              </span>
            </div>
          </div>

          {/* Hero Spotlight Deals Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-tucan-green-deep/85 p-5 shadow-2xl backdrop-blur-md">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-tucan-amber-bright">
                  Trending CMB Departures 2026
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold">
                  Flight + Hotel
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    name: "Kuala Lumpur & Genting 5-Day",
                    meta: "3h 30m Direct • Visa-Free (MDAC)",
                    price: 185000,
                    href: "/packages/kuala-lumpur-genting-4-night-family-getaway",
                  },
                  {
                    name: "Bangkok & Pattaya 5-Day Shopping",
                    meta: "3h 35m Direct • Coral Island & Safari",
                    price: 239000,
                    href: "/packages/bangkok-pattaya-5-day-shopping-escape",
                  },
                  {
                    name: "Dubai 5-Day Desert & Luxury",
                    meta: "4h 45m Direct • 30-Day UAE Visa Incl.",
                    price: 289000,
                    href: "/packages/dubai-5-day-desert-and-city-luxury",
                  },
                  {
                    name: "Maldives 4-Day All-Inclusive",
                    meta: "1h 15m Direct • Free VoA + Speedboat",
                    price: 325000,
                    href: "/packages/maldives-4-day-all-inclusive-honeymoon",
                  },
                ].map((deal) => (
                  <Link
                    key={deal.href}
                    href={deal.href}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition-all hover:border-tucan-amber hover:bg-white/10"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-white">{deal.name}</p>
                      <p className="mt-0.5 text-[11px] text-white/70">{deal.meta}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[10px] uppercase text-white/60">From</p>
                      <p className="font-display text-sm font-extrabold text-tucan-amber-bright">
                        {formatLkr(deal.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                href="/collections/fixed-departure-group-tours"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 py-2.5 text-xs font-bold text-white hover:bg-tucan-amber hover:text-tucan-green-deep transition-colors"
              >
                <CalendarDays className="h-4 w-4" />
                View 2026 / 2027 Group Departure Calendar
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar />

      {/* Interactive Package Explorer by LKR Budget */}
      <HomeSearchExplorer />

      {/* The 5 Cs */}
      <FiveCsSection />

      {/* 4 Outbound Destination Tiers for Sri Lankans */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="inline-flex rounded-full bg-tucan-amber-tint px-3 py-1 text-xs font-bold uppercase tracking-wider text-tucan-amber-warm">
              Curated by Travel Demand from CMB
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-tucan-green">
              10 Destination Hubs Built for Sri Lankan Travellers
            </h2>
            <p className="mt-2 text-sm text-tucan-muted">
              Each destination hub includes direct flight times from Colombo, Sri Lankan passport visa instructions, best travel windows, and transparent LKR packages.
            </p>
          </div>

          <div className="space-y-10">
            {TIERS.map((tier) => {
              const items = DESTINATIONS.filter((d) => d.tier === tier);
              return (
                <div key={tier}>
                  <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-extrabold text-tucan-green">
                    <span className="h-2.5 w-2.5 rounded-full bg-tucan-amber" />
                    {tier}
                  </h3>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((dest) => (
                      <Link
                        key={dest.slug}
                        href={`/destinations/${dest.slug}`}
                        className="group overflow-hidden rounded-2xl border border-tucan-border bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-tucan-amber hover:shadow-md"
                      >
                        <div className="relative h-36">
                          <DestinationArtwork theme={dest.artwork} className="h-full w-full" showLabel />
                          <span className="absolute top-3 right-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-tucan-green shadow">
                            From {formatLkr(dest.startingPriceLkr)}
                          </span>
                        </div>
                        <div className="p-4">
                          <h4 className="font-display text-lg font-bold text-tucan-green group-hover:text-tucan-amber-warm">
                            {dest.shortName}
                          </h4>
                          <p className="text-[11px] font-semibold text-tucan-amber-warm">
                            {dest.flightTimeFromCMB}
                          </p>
                          <p className="mt-1.5 text-xs text-tucan-muted line-clamp-2">
                            {dest.tagline}
                          </p>
                          <div className="mt-3 flex items-center justify-between border-t border-tucan-border/70 pt-2.5 text-[11px]">
                            <span className="font-semibold text-tucan-green">
                              {dest.visaSummary.status}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 text-tucan-amber-warm" />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Travel Style Collections */}
      <section className="bg-tucan-green py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="rounded-full bg-tucan-amber px-3 py-1 text-xs font-extrabold text-tucan-green-deep">
                Travel Your Way
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold">
                Curated Travel Collections
              </h2>
            </div>
            <Link
              href="/tailor-made-quote"
              className="text-xs font-bold text-tucan-amber-bright hover:underline"
            >
              Need a custom group or corporate itinerary? Request quote →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COLLECTIONS.map((col) => (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-6 transition-all hover:border-tucan-amber hover:bg-white/10"
              >
                <div>
                  <span className="inline-block rounded-full bg-tucan-amber/20 px-3 py-1 text-[11px] font-bold text-tucan-amber-bright">
                    {col.badge}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold group-hover:text-tucan-amber-bright">
                    {col.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">{col.tagline}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-tucan-amber-bright">
                  Explore Collection <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Calendar & Visa Spotlight */}
      <section className="bg-tucan-ivory py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex rounded-full bg-tucan-amber-tint px-3 py-1 text-xs font-bold uppercase tracking-wider text-tucan-amber-warm">
              Peak Sri Lankan Holiday Windows
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-tucan-green sm:text-3xl">
              Plan Around April Avurudu, August &amp; December Peaks
            </h2>
            <div className="mt-6 space-y-4">
              {SEASONAL_WINDOWS.map((s) => (
                <div
                  key={s.season}
                  className="rounded-2xl border border-tucan-border bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-tucan-green">
                      {s.season}
                    </h3>
                    <span className="rounded-full bg-tucan-green px-3 py-1 text-[11px] font-bold text-tucan-amber-bright">
                      {s.months}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-tucan-amber-warm">
                    Top Picks: {s.bestFor}
                  </p>
                  <p className="mt-1 text-xs text-tucan-muted">{s.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visa Assistance Box */}
          <div className="flex flex-col justify-between rounded-3xl border border-tucan-green/15 bg-white p-7 shadow-sm lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
                <FileCheck2 className="h-3.5 w-3.5" />
                Zero Visa Anxiety
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-tucan-green">
                Sri Lankan Passport Visa Assistance Desk
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-tucan-muted">
                Visa rules shouldn&apos;t stop your dream holiday. Our Colombo &amp; London visa specialists audit your bank statements, employment letters, Form 14A, VFS bookings, and e-Visas so you travel with peace of mind.
              </p>

              <ul className="mt-5 space-y-2.5 text-xs">
                {[
                  "Dubai 30/60-Day e-Visa (3–5 working days)",
                  "Singapore Authorised Form 14A Submission",
                  "Schengen & UK Standard Visitor VFS Dossiers",
                  "Vietnam, Azerbaijan (ASAN) & India e-Visas",
                  "Malaysia MDAC & Maldives IMUGA Cards Included",
                ].map((v) => (
                  <li key={v} className="flex items-center gap-2 font-semibold text-tucan-green">
                    <span className="h-2 w-2 rounded-full bg-tucan-amber" />
                    {v}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <Link
                href="/visa-assistance-sri-lanka"
                className="flex-1 rounded-xl bg-tucan-green py-3 text-center text-xs font-extrabold text-white hover:bg-tucan-green-soft"
              >
                Check Visa Requirements
              </Link>
              <Link
                href="/contact-colombo"
                className="flex-1 rounded-xl bg-tucan-amber py-3 text-center text-xs font-extrabold text-tucan-green-deep hover:bg-tucan-amber-bright"
              >
                Talk to Visa Desk
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews & SEO Guides */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {/* Testimonials */}
          <div className="mb-14">
            <h2 className="font-display text-2xl font-extrabold text-tucan-green sm:text-3xl">
              Trusted by Sri Lankan Families, Couples &amp; Corporates
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="rounded-2xl border border-tucan-border bg-tucan-ivory-card p-6"
                >
                  <div className="flex gap-1 text-tucan-amber">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-tucan-ink">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-4 border-t border-tucan-border pt-3">
                    <p className="text-xs font-bold text-tucan-green">{t.name}</p>
                    <p className="text-[11px] font-semibold text-tucan-amber-warm">{t.route}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resource Guides */}
          <div>
            <div className="mb-6 flex items-end justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-tucan-amber-warm">
                  <BookOpen className="h-3.5 w-3.5" />
                  Outbound Travel Guides
                </span>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-tucan-green">
                  Smart Guides for Sri Lankan Travellers
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {GUIDES.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-tucan-border bg-white p-5 transition-all hover:border-tucan-amber hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="rounded-full bg-tucan-amber-tint px-2.5 py-0.5 text-tucan-amber-warm">
                        {g.category}
                      </span>
                      <span className="text-tucan-muted">{g.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-base font-bold text-tucan-green group-hover:text-tucan-amber-warm">
                      {g.title}
                    </h3>
                    <p className="mt-2 text-xs text-tucan-muted line-clamp-2">{g.excerpt}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-tucan-green">
                    Read Guide <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
