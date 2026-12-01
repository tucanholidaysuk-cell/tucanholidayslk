import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import { GUIDES, getGuideBySlug } from "@/data/guides";
import { getCatalog } from "@/lib/catalog";
import { buildMetadata, faqPageJsonLd, SITE_URL, BRAND_NAME } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DestinationArtwork } from "@/components/DestinationArtwork";
import { PackageCard } from "@/components/PackageCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return buildMetadata({
    title: guide.seoTitle,
    description: guide.seoDescription,
    path: `/guides/${guide.slug}`,
    keywords: guide.keywords,
    type: "article",
  });
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const { destinations, packages } = await getCatalog();
  const relatedPackages = packages.filter((p) =>
    guide.relatedPackageSlugs.includes(p.slug)
  );
  const matchingDest = destinations.find((d) => d.artwork === guide.artwork);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.seoDescription,
    dateModified: guide.updatedDate,
    datePublished: guide.updatedDate,
    author: {
      "@type": "Organization",
      name: `${BRAND_NAME} Sri Lanka Research Desk`,
    },
    publisher: {
      "@type": "Organization",
      name: BRAND_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/tucan-logo.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
  };

  return (
    <>
      <JsonLd data={[articleJsonLd, faqPageJsonLd(guide.faqs)]} />

      <section className="bg-hero-pattern py-12 text-white">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Travel Guides", path: "/outbound-tours-from-sri-lanka" },
              { name: guide.shortTitle, path: `/guides/${guide.slug}` },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-tucan-amber px-3 py-1 font-extrabold text-tucan-green-deep">
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1 text-white/80">
              <Clock className="h-3.5 w-3.5" />
              {guide.readTime}
            </span>
            <span className="text-white/70">Updated {guide.updatedDate}</span>
          </div>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-base text-white/85">{guide.excerpt}</p>
        </div>
      </section>

      <article className="py-12">
        <div className="mx-auto max-w-5xl px-4 lg:px-8">
          <div className="mb-10 h-56 overflow-hidden rounded-3xl border border-tucan-border shadow-sm sm:h-72">
            <DestinationArtwork
              theme={guide.artwork}
              imageUrl={matchingDest?.imageUrl}
              alt={guide.title}
              className="h-full w-full"
              showLabel
            />
          </div>

          <div className="space-y-8">
            {guide.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-display text-2xl font-extrabold text-tucan-green">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-sm leading-relaxed text-tucan-ink sm:text-base">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2 rounded-2xl border border-tucan-border bg-tucan-ivory p-5 text-sm text-tucan-green">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-tucan-amber" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {guide.comparisonTable && (
              <section>
                <h2 className="mb-4 font-display text-2xl font-extrabold text-tucan-green">
                  Quick Comparison Table (From Colombo CMB)
                </h2>
                <div className="overflow-x-auto rounded-2xl border border-tucan-border bg-white shadow-xs">
                  <table className="w-full min-w-[580px] text-left text-xs">
                    <thead className="bg-tucan-green text-white">
                      <tr>
                        {guide.comparisonTable.headers.map((h) => (
                          <th key={h} className="px-4 py-3.5 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-tucan-border">
                      {guide.comparisonTable.rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-tucan-ivory-card">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3.5 ${
                                cIdx === 0
                                  ? "font-bold text-tucan-green"
                                  : "text-tucan-ink"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>

          {/* Related Packages */}
          {relatedPackages.length > 0 && (
            <section className="mt-14 border-t border-tucan-border pt-10">
              <h2 className="mb-6 font-display text-2xl font-extrabold text-tucan-green">
                Featured Packages Mentioned in This Guide
              </h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {relatedPackages.map((pkg) => (
                  <PackageCard key={pkg.slug} pkg={pkg} />
                ))}
              </div>
            </section>
          )}

          <div className="mt-10">
            <FaqAccordion faqs={guide.faqs} />
          </div>

          {/* More Guides Strip */}
          <div className="mt-10 rounded-3xl bg-tucan-ivory p-6">
            <p className="flex items-center gap-2 font-display text-base font-extrabold text-tucan-green">
              <BookOpen className="h-4 w-4 text-tucan-amber-warm" />
              More Sri Lankan Outbound Guides
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {GUIDES.filter((g) => g.slug !== guide.slug).map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="flex items-center justify-between rounded-xl border border-tucan-border bg-white px-4 py-2.5 text-xs font-bold text-tucan-green hover:border-tucan-amber"
                >
                  <span>{g.shortTitle}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-tucan-amber-warm" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
