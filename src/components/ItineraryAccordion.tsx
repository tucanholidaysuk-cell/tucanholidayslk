"use client";

import { useState } from "react";
import { ChevronDown, Utensils, Sparkles } from "lucide-react";
import type { ItineraryDay } from "@/data/packages";

export function ItineraryAccordion({ days }: { days: ItineraryDay[] }) {
  const [openDays, setOpenDays] = useState<number[]>([1, 2]);

  const allOpen = openDays.length === days.length;

  function toggleDay(dayNum: number) {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  }

  function toggleAll() {
    setOpenDays(allOpen ? [1] : days.map((d) => d.day));
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-2xl font-extrabold text-tucan-green">
          Day-by-Day Itinerary
        </h2>
        <button
          type="button"
          onClick={toggleAll}
          className="rounded-lg border border-tucan-border bg-tucan-ivory px-3 py-1.5 text-xs font-bold text-tucan-green hover:border-tucan-amber"
        >
          {allOpen ? "Collapse All" : "Expand All Days"}
        </button>
      </div>

      <div className="space-y-3">
        {days.map((day) => {
          const isOpen = openDays.includes(day.day);
          return (
            <div
              key={day.day}
              className="overflow-hidden rounded-2xl border border-tucan-border bg-white transition-shadow hover:shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggleDay(day.day)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-9 w-16 shrink-0 items-center justify-center rounded-xl bg-tucan-green font-display text-xs font-extrabold text-tucan-amber-bright">
                    Day {day.day}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-tucan-green">
                      {day.title}
                    </h3>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-tucan-muted">
                      <Utensils className="h-3 w-3 text-tucan-amber-warm" />
                      Meals: {day.meals}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-tucan-green transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-tucan-border/70 bg-tucan-ivory-card px-5 py-4">
                  <p className="text-sm leading-relaxed text-tucan-ink">{day.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {day.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1 rounded-full bg-tucan-amber-tint px-3 py-1 text-[11px] font-semibold text-tucan-amber-warm"
                      >
                        <Sparkles className="h-3 w-3" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
