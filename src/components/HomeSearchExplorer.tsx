"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { PACKAGES, type PriceBracket, type TourPackage } from "@/data/packages";
import { PackageCard } from "./PackageCard";

const BRACKETS: ("All Budgets" | PriceBracket)[] = [
  "All Budgets",
  "Below 200k",
  "200k–300k",
  "300k–400k",
  "Above 400k",
];

export function HomeSearchExplorer({
  title = "Find Your Outbound Holiday by LKR Budget",
  subtitle = "Compare transparent flight-inclusive packages departing Colombo (CMB).",
  packages = PACKAGES,
}: {
  title?: string;
  subtitle?: string;
  packages?: TourPackage[];
}) {
  const [query, setQuery] = useState("");
  const [selectedBracket, setSelectedBracket] = useState<"All Budgets" | PriceBracket>("All Budgets");
  const [selectedDest, setSelectedDest] = useState("All Destinations");

  const destinationOptions = useMemo(() => {
    const unique = Array.from(new Set(packages.map((p) => p.destinationName)));
    return ["All Destinations", ...unique];
  }, [packages]);

  const filtered = useMemo(() => {
    return packages.filter((pkg) => {
      const matchesBudget =
        selectedBracket === "All Budgets" || pkg.priceBracket === selectedBracket;
      const matchesDest =
        selectedDest === "All Destinations" || pkg.destinationName === selectedDest;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.destinationName.toLowerCase().includes(q) ||
        pkg.tagline.toLowerCase().includes(q) ||
        pkg.visaType.toLowerCase().includes(q);
      return matchesBudget && matchesDest && matchesQuery;
    });
  }, [query, selectedBracket, selectedDest, packages]);

  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-tucan-amber-tint px-3 py-1 text-xs font-bold uppercase tracking-wider text-tucan-amber-warm">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Quick Package Explorer
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-tucan-green sm:text-3xl">
              {title}
            </h2>
            <p className="mt-1 text-sm text-tucan-muted">{subtitle}</p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tucan-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Thailand, visa, honeymoon..."
                className="w-full rounded-xl border border-tucan-border bg-white py-2.5 pl-9 pr-4 text-xs font-medium text-tucan-ink outline-none focus:border-tucan-green sm:w-64"
              />
            </div>

            <select
              value={selectedDest}
              onChange={(e) => setSelectedDest(e.target.value)}
              aria-label="Filter by destination"
              className="rounded-xl border border-tucan-border bg-white px-3 py-2.5 text-xs font-semibold text-tucan-green outline-none focus:border-tucan-green"
            >
              {destinationOptions.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* LKR Bracket Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          {BRACKETS.map((b) => {
            const active = selectedBracket === b;
            return (
              <button
                key={b}
                type="button"
                onClick={() => setSelectedBracket(b)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  active
                    ? "bg-tucan-green text-tucan-amber-bright shadow-sm"
                    : "border border-tucan-border bg-tucan-ivory text-tucan-green hover:border-tucan-amber"
                }`}
              >
                {b === "All Budgets" ? b : `LKR ${b}`}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-tucan-border bg-tucan-ivory p-10 text-center">
            <p className="font-display text-lg font-bold text-tucan-green">
              No pre-set packages match that exact filter yet.
            </p>
            <p className="mt-1 text-xs text-tucan-muted">
              Try resetting your LKR bracket or let our Colombo &amp; London desks design a custom itinerary for you.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedBracket("All Budgets");
                setSelectedDest("All Destinations");
              }}
              className="mt-4 rounded-xl bg-tucan-green px-4 py-2 text-xs font-bold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
