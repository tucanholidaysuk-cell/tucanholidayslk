import Link from "next/link";
import { ArrowRight, CalendarDays, Plane } from "lucide-react";
import { buildMetadata, formatLkr, faqPageJsonLd } from "@/lib/seo";
import { COLLECTIONS } from "@/data/collections";
import { getCatalog } from "@/lib/catalog";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HomeSearchExplorer } from "@/components/HomeSearchExplorer";
import { FiveCsSection } from "@/components/FiveCsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Outbound Tour Packages from Sri Lanka 2026 / 2027 | Colombo Departures",
  description:
    "Browse all outbound tour packages from Sri Lanka in transparent LKR pricing. Departures from Colombo (CMB) to Thailand, Malaysia, Singapore, Dubai, Maldives, Bali, Vietnam & Europe.",
  path: "/outbound-tours-from-sri-lanka",
  keywords: [
    "outbound tour packages from Sri Lanka",
    "international holiday packages from Sri Lanka",
    "all inclusive international tour packages Sri Lanka",
    "group tours from Sri Lanka 2026",
  ],
});

const HUB_FAQS = [
  {
    question: "Are flights from Bandaranaike International Airport (CMB) included in the LKR prices?",
    answer:
      "Yes. Every package listed on our Outbound Tours hub includes return economy flights from Colombo (CMB) with checked baggage and airport taxes, unless explicitly marked as a Land-Only custom option.",
  },
  {
    question: "Can TuCan Holidays arrange visas for Sri Lankan passport holders?",
    answer:
      "Yes! From complimentary MDAC & IMUGA arrival forms to Dubai 30-day visas, Singapore Form 14A submissions, Vietnam/Azerbaijan e-Visas, and Schengen/UK VFS dossiers, our Colombo desk handles your paperwork end-to-end.",
  },
  {
    question: "Do you offer Sinhala and English-speaking tour leaders?",
    answer:
      "All fixed-departure group tours during April Avurudu, August, and December include experienced Sri Lankan tour managers flying out of Colombo with the group.",
  },
];

export const dynamic = "force-dynamic";

export default async function OutboundToursPage() {
  const { destinations, packages } = await getCatalog();
  return (
    <>
      <JsonLd data={faqPageJsonLd(HUB_FAQS)} />

      {/* Pillar Hero */}
      <section className="bg-hero-pattern py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Outbound Tours from Sri Lanka", path: "/outbound-tours-from-sri-lanka" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-tucan-amber px-3.5 py-1 text-xs font-extrabold text-tucan-green-deep">
              <Plane className="h-3.5 w-3.5" />
              Departures from Colombo (CMB)
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
              Outbound Tour Packages from Sri Lanka
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              Compare all-inclusive LKR holiday packages, escorted group departures for 2026/2027, and custom private tours backed by our Colombo &amp; London operations teams.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/collections/fixed-departure-group-tours"
                className="inline-flex items-center gap-2 rounded-xl bg-tucan-amber px-5 py-3 text-xs font-extrabold text-tucan-green-deep hover:bg-tucan-amber-bright"
              >
                <CalendarDays className="h-4 w-4" />
                2026 / 2027 Group Calendar
              </Link>
              <Link
                href="/tailor-made-quote"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-xs font-bold text-white hover:bg-white/20"
              >
                Request Custom LKR Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Package Explorer */}
      <HomeSearchExplorer
        title="Filter Outbound Packages by LKR Budget & Destination"
        subtitle="Select your preferred LKR bracket or destination below."
        packages={packages}
      />

      {/* Quick Destination Matrix */}
      <section className="border-t border-tucan-border bg-tucan-ivory py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-tucan-green sm:text-3xl">
            CMB Flight Time &amp; Visa Snapshot by Country
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-tucan-border bg-white shadow-xs">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="bg-tucan-green text-white">
                <tr>
                  <th className="px-4 py-3.5 font-bold">Destination</th>
                  <th className="px-4 py-3.5 font-bold">Flight from Colombo (CMB)</th>
                  <th className="px-4 py-3.5 font-bold">SL Passport Visa</th>
                  <th className="px-4 py-3.5 font-bold">Starting From</th>
                  <th className="px-4 py-3.5 font-bold">Hub</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tucan-border">
                {destinations.map((d) => (
                  <tr key={d.slug} className="hover:bg-tucan-ivory-card">
                    <td className="px-4 py-3.5 font-bold text-tucan-green">{d.shortName}</td>
                    <td className="px-4 py-3.5 text-tucan-muted">{d.flightTimeFromCMB}</td>
                    <td className="px-4 py-3.5 font-medium text-tucan-ink">
                      {d.visaSummary.status}
                    </td>
                    <td className="px-4 py-3.5 font-extrabold text-tucan-amber-warm">
                      {formatLkr(d.startingPriceLkr)}
                    </td>
                    <td className="px-4 py-3.5">
                      <Link
                        href={`/destinations/${d.slug}`}
                        className="inline-flex items-center gap-1 font-bold text-tucan-green hover:text-tucan-amber-warm"
                      >
                        Explore <ArrowRight className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Travel Style Strip */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-tucan-green">
            Browse by Travel Style
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COLLECTIONS.map((c) => (
              <Link
                key={c.slug}
                href={`/collections/${c.slug}`}
                className="flex items-center justify-between rounded-2xl border border-tucan-border bg-white p-4 hover:border-tucan-amber"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase text-tucan-amber-warm">
                    {c.badge}
                  </span>
                  <p className="font-display text-sm font-bold text-tucan-green">{c.shortTitle}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-tucan-green" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FiveCsSection />

      <div className="mx-auto max-w-4xl px-4 pb-12 lg:px-8">
        <FaqAccordion faqs={HUB_FAQS} title="Sri Lanka Outbound Travel FAQs" />
      </div>
    </>
  );
}
