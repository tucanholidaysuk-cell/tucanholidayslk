import Link from "next/link";
import { Globe2, ShieldCheck, Headphones, Award, CheckCircle2, Star } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FiveCsSection } from "@/components/FiveCsSection";
import { TESTIMONIALS } from "@/data/site";

export const metadata = buildMetadata({
  title: "About TuCan Holidays | Colombo & London Outbound Travel Specialists",
  description:
    "Discover TuCan Holidays—connecting Sri Lankan travellers to the world with dual Colombo & London offices, transparent LKR pricing, 24/7 concierge support & visa guidance.",
  path: "/about-us",
  keywords: [
    "best outbound travel agency in Colombo",
    "TuCan Holidays Sri Lanka",
    "London Colombo travel agency",
  ],
});

export default function AboutUsPage() {
  return (
    <>
      <section className="bg-hero-pattern py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about-us" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-tucan-amber px-3.5 py-1 text-xs font-extrabold text-tucan-green-deep">
              Dual-Jurisdiction Excellence
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
              London Global Reach. Colombo Heart &amp; Care.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              While many local agencies stop at basic short-haul group packages, TuCan Holidays bridges the gap between accessible Asian escapes and handcrafted, multi-centre luxury holidays—powered by our sister teams in Colombo and London.
            </p>
          </div>
        </div>
      </section>

      {/* Dual Office Story */}
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-2 lg:px-8">
          <div className="rounded-3xl border border-tucan-border bg-tucan-ivory p-8">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-tucan-green text-tucan-amber-bright">
              <Globe2 className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-tucan-green">
              Why Our Colombo + London Model Matters to You
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-tucan-muted">
              Operating across both Sri Lanka (IST) and the United Kingdom (GMT) lets us contract directly with international hotel groups, European rail networks, and trusted DMCs—eliminating unnecessary middlemen layers while giving Sri Lankan families and corporates local LKR payment convenience.
            </p>
            <ul className="mt-5 space-y-2.5 text-xs font-semibold text-tucan-green">
              {[
                "Direct global supplier & resort contracting across Asia, Middle East & Europe",
                "Transparent all-inclusive LKR quotations with clear inclusions & exclusions",
                "Dedicated Sri Lankan passport visa dossier auditing in Colombo",
                "24/7 real-time flight disruption & airport concierge support",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tucan-amber-warm" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              {
                icon: ShieldCheck,
                title: "IATA & SLTDA Aligned",
                desc: "Operating to strict international ticketing, financial protection, and Sri Lanka tourism service benchmarks.",
              },
              {
                icon: Headphones,
                title: "24/7 Trip Concierge",
                desc: "Always-on WhatsApp support across Colombo and London time zones from CMB check-in to return.",
              },
              {
                icon: Award,
                title: "Curated Hotel Vetting",
                desc: "Central Pratunam, Bukit Bintang, Marina Bay, Downtown Dubai & Ubud villas inspected for family safety.",
              },
              {
                icon: Globe2,
                title: "10+ Destination Hubs",
                desc: "Short-haul Asian escapes, visa-easy Maldives/Bali honeymoons, Baku & bespoke UK/Schengen journeys.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-tucan-border bg-white p-6 shadow-xs"
                >
                  <Icon className="h-7 w-7 text-tucan-amber-warm" />
                  <h3 className="mt-3 font-display text-base font-extrabold text-tucan-green">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-tucan-muted">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FiveCsSection />

      {/* Reviews */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="font-display text-2xl font-extrabold text-tucan-green">
            Guest Stories
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-2xl border border-tucan-border bg-white p-6 shadow-xs">
                <div className="flex gap-1 text-tucan-amber">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-tucan-ink">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-4 text-xs font-bold text-tucan-green">{t.name}</p>
                <p className="text-[11px] text-tucan-amber-warm">{t.route}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl bg-tucan-green p-8 text-center text-white">
            <h2 className="font-display text-2xl font-extrabold">
              Ready to Plan Your Next Departure from Colombo?
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-xs text-white/80">
              Visit our Colombo 03 regional desk or build a custom LKR itinerary online in under 2 minutes.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/tailor-made-quote"
                className="rounded-xl bg-tucan-amber px-6 py-3 text-xs font-extrabold text-tucan-green-deep hover:bg-tucan-amber-bright"
              >
                Build Tailor-Made Quote
              </Link>
              <Link
                href="/contact-colombo"
                className="rounded-xl border border-white/25 px-6 py-3 text-xs font-bold text-white hover:bg-white/10"
              >
                Contact Colombo Desk
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
