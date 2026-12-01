import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, CalendarDays, ArrowRight } from "lucide-react";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { getPackagesForCollection } from "@/lib/catalog";
import { buildMetadata, faqPageJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PackageCard } from "@/components/PackageCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) return {};
  return buildMetadata({
    title: col.seoTitle,
    description: col.seoDescription,
    path: `/collections/${col.slug}`,
    keywords: col.keywords,
  });
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) notFound();

  const matchingPackages = await getPackagesForCollection(col.slug);

  return (
    <>
      <JsonLd data={faqPageJsonLd(col.faqs)} />

      <section className="bg-hero-pattern py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Outbound Tours", path: "/outbound-tours-from-sri-lanka" },
              { name: col.shortTitle, path: `/collections/${col.slug}` },
            ]}
          />
          <span className="inline-flex rounded-full bg-tucan-amber px-3.5 py-1 text-xs font-extrabold text-tucan-green-deep">
            {col.badge}
          </span>
          <h1 className="mt-4 max-w-4xl font-display text-3xl font-extrabold sm:text-5xl">
            {col.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85">{col.tagline}</p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-8 rounded-3xl border border-tucan-border bg-tucan-ivory p-7 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-extrabold text-tucan-green">
                What Sets This Collection Apart
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-tucan-muted">{col.description}</p>
              <Link
                href="/tailor-made-quote"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-tucan-green px-5 py-3 text-xs font-extrabold text-white hover:bg-tucan-amber hover:text-tucan-green-deep"
              >
                Request Custom Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <ul className="space-y-3 rounded-2xl bg-white p-5 text-xs font-semibold text-tucan-green shadow-xs">
                {col.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-tucan-amber-warm" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 2026 / 2027 Fixed Departure Calendar Table if present */}
          {col.departuresCalendar && (
            <div className="mt-12">
              <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold text-tucan-green">
                <CalendarDays className="h-6 w-6 text-tucan-amber-warm" />
                2026 / 2027 Escorted Group Departure Calendar (From CMB)
              </h2>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-tucan-border bg-white shadow-xs">
                <table className="w-full min-w-[640px] text-left text-xs">
                  <thead className="bg-tucan-green text-white">
                    <tr>
                      <th className="px-4 py-3.5 font-bold">Departure Date</th>
                      <th className="px-4 py-3.5 font-bold">Escorted Tour</th>
                      <th className="px-4 py-3.5 font-bold">All-In LKR</th>
                      <th className="px-4 py-3.5 font-bold">Status</th>
                      <th className="px-4 py-3.5 font-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-tucan-border">
                    {col.departuresCalendar.map((row) => (
                      <tr key={row.month + row.packageSlug} className="hover:bg-tucan-ivory-card">
                        <td className="px-4 py-3.5 font-bold text-tucan-green">{row.month}</td>
                        <td className="px-4 py-3.5 font-semibold text-tucan-ink">{row.tour}</td>
                        <td className="px-4 py-3.5 font-extrabold text-tucan-amber-warm">
                          {row.priceLkr}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="rounded-full bg-tucan-amber-tint px-2.5 py-1 text-[11px] font-bold text-tucan-amber-warm">
                            {row.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <Link
                            href={`/packages/${row.packageSlug}`}
                            className="font-bold text-tucan-green hover:underline"
                          >
                            View Itinerary →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Matching Packages */}
          {matchingPackages.length > 0 && (
            <div className="mt-12">
              <h2 className="mb-6 font-display text-2xl font-extrabold text-tucan-green">
                Recommended Packages in This Collection
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {matchingPackages.map((pkg) => (
                  <PackageCard key={pkg.slug} pkg={pkg} />
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 max-w-4xl">
            <FaqAccordion faqs={col.faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
