"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, CheckCircle2, Clock, ArrowRight } from "lucide-react";
import { SRI_LANKA_VISAS, type VisaCategory } from "@/data/visas";

const CATEGORIES: ("All" | VisaCategory)[] = [
  "All",
  "Visa-Free / VoA",
  "Fast e-Visa",
  "Embassy / VFS Visa",
];

export function VisaExplorer() {
  const [category, setCategory] = useState<"All" | VisaCategory>("All");
  const [search, setSearch] = useState("");

  const items = useMemo(() => {
    return SRI_LANKA_VISAS.filter((v) => {
      const catOk = category === "All" || v.category === category;
      const q = search.trim().toLowerCase();
      const qOk =
        !q ||
        v.country.toLowerCase().includes(q) ||
        v.statusLabel.toLowerCase().includes(q) ||
        v.region.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, search]);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                category === cat
                  ? "bg-tucan-green text-tucan-amber-bright"
                  : "border border-tucan-border bg-tucan-ivory text-tucan-green hover:border-tucan-amber"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tucan-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search country (Dubai, UK, Schengen...)"
            className="w-full rounded-xl border border-tucan-border bg-white py-2.5 pl-9 pr-4 text-xs font-medium text-tucan-ink outline-none focus:border-tucan-green sm:w-64"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((visa) => {
          const badgeColors =
            visa.category === "Visa-Free / VoA"
              ? "bg-emerald-100 text-emerald-900"
              : visa.category === "Fast e-Visa"
              ? "bg-tucan-amber-tint text-tucan-amber-warm"
              : "bg-slate-100 text-tucan-green";

          return (
            <div
              key={visa.country}
              className="flex flex-col rounded-2xl border border-tucan-border bg-white p-5 shadow-xs transition-all hover:border-tucan-amber hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-tucan-muted">
                    {visa.region}
                  </span>
                  <h3 className="font-display text-xl font-extrabold text-tucan-green">
                    {visa.country}
                  </h3>
                </div>
                <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${badgeColors}`}>
                  {visa.category}
                </span>
              </div>

              <p className="mt-2 text-xs font-bold text-tucan-amber-warm">{visa.statusLabel}</p>

              <div className="mt-4 space-y-1.5 rounded-xl bg-tucan-ivory p-3 text-xs">
                <p className="flex items-center gap-1.5 text-tucan-green">
                  <Clock className="h-3.5 w-3.5 text-tucan-amber-warm" />
                  <strong>Processing:</strong> {visa.processingTime}
                </p>
                <p className="text-tucan-ink">
                  <strong>Fee Guide:</strong> {visa.feeGuideLkr}
                </p>
                <p className="text-tucan-muted">
                  <strong>Stay Validity:</strong> {visa.validityStay}
                </p>
              </div>

              <ul className="mt-4 flex-1 space-y-1.5 text-xs text-tucan-muted">
                {visa.keyDocuments.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-tucan-green" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between border-t border-tucan-border pt-3">
                {visa.destinationSlug ? (
                  <Link
                    href={`/destinations/${visa.destinationSlug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-tucan-green hover:text-tucan-amber-warm"
                  >
                    Explore Tours <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <span />
                )}
                <Link
                  href="/tailor-made-quote"
                  className="rounded-lg bg-tucan-green px-3 py-1.5 text-[11px] font-bold text-white hover:bg-tucan-amber hover:text-tucan-green-deep"
                >
                  Apply with TuCan
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
