"use client";

import { useState } from "react";
import {
  X,
  Upload,
  RotateCcw,
  Plus,
  Trash2,
  Loader2,
  Image as ImageIcon,
  Save,
} from "lucide-react";
import type { DestinationHub } from "@/data/destinations";
import type { ItineraryDay, TourPackage } from "@/data/packages";
import { DestinationArtwork } from "@/components/DestinationArtwork";

export interface BlobMediaItem {
  url: string;
  pathname: string;
  size: number;
  uploadedAt: string;
}

interface CollectionOption {
  slug: string;
  title: string;
}

interface DealEditorModalProps {
  mode: "create" | "edit";
  initialPackage: TourPackage | null;
  destinations: DestinationHub[];
  collections: CollectionOption[];
  blobs: BlobMediaItem[];
  onClose: () => void;
  onSaved: () => Promise<void>;
  onUploadFile: (file: File, folder: "packages" | "destinations") => Promise<string>;
}

function buildInitialDraft(
  pkg: TourPackage | null,
  destinations: DestinationHub[]
): TourPackage {
  if (pkg) {
    return {
      ...pkg,
      fiveCs: { ...pkg.fiveCs },
      itinerary: pkg.itinerary.map((d) => ({ ...d, highlights: [...d.highlights] })),
      inclusions: [...pkg.inclusions],
      exclusions: [...pkg.exclusions],
      departureDates: [...pkg.departureDates],
      collectionSlugs: [...pkg.collectionSlugs],
      keywords: [...pkg.keywords],
      faqs: pkg.faqs.map((f) => ({ ...f })),
    };
  }

  const firstDest = destinations[0];
  return {
    slug: "",
    title: "",
    shortTitle: "",
    destinationSlug: firstDest.slug,
    destinationName: firstDest.shortName,
    collectionSlugs: ["tailor-made-private-holidays"],
    artwork: firstDest.artwork,
    imageUrl: "",
    duration: "5 Days / 4 Nights",
    nights: 4,
    priceLkr: 245000,
    priceBracket: "200k–300k",
    departureAirport: "Colombo (CMB)",
    flightDuration: firstDest.flightTimeFromCMB,
    hotelCategory: "4-Star Handpicked Resort / Hotel",
    visaType: firstDest.visaSummary.status,
    badge: "New Deal",
    tagline: "",
    seoTitle: "",
    seoDescription: "",
    keywords: [],
    fiveCs: {
      curation: "Handpicked hotels and curated sightseeing from Colombo.",
      clarity: "Transparent all-inclusive LKR twin-sharing rate with zero hidden fees.",
      convenience: "Well-timed CMB departures with seamless airport transfers.",
      concierge: "24/7 Colombo & London WhatsApp travel desk support.",
      confidence: "Backed by TuCan Holidays dual-jurisdiction operations.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo (CMB) Arrival & Check-In",
        meals: "Dinner",
        description: "Arrive from Colombo, meet our local host, and transfer to your hotel.",
        highlights: ["CMB flight arrival", "Hotel check-in"],
      },
    ],
    inclusions: [
      "Return economy flights from Colombo (CMB) with baggage",
      "4-star hotel accommodation with daily breakfast",
      "Return airport transfers & guided sightseeing",
    ],
    exclusions: ["Personal expenses & tipping", "Travel insurance (optional)"],
    departureDates: ["Flexible Daily & Weekend Departures"],
    faqs: [
      {
        question: "Are return flights from Colombo included?",
        answer:
          "Yes, all prices are quoted per person twin-sharing inclusive of return flights from CMB unless stated otherwise.",
      },
    ],
  };
}

export function DealEditorModal({
  mode,
  initialPackage,
  destinations,
  collections,
  blobs,
  onClose,
  onSaved,
  onUploadFile,
}: DealEditorModalProps) {
  const [draft, setDraft] = useState<TourPackage>(() =>
    buildInitialDraft(initialPackage, destinations)
  );
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [activeTab, setActiveTab] = useState<"basics" | "itinerary" | "lists" | "seo">(
    "basics"
  );
  const [error, setError] = useState("");

  const [inclusionsText, setInclusionsText] = useState(() => draft.inclusions.join("\n"));
  const [exclusionsText, setExclusionsText] = useState(() => draft.exclusions.join("\n"));
  const [datesText, setDatesText] = useState(() => draft.departureDates.join("\n"));

  function updateField<K extends keyof TourPackage>(key: K, value: TourPackage[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function handleDestinationChange(slug: string) {
    const dest = destinations.find((d) => d.slug === slug);
    if (!dest) return;
    setDraft((prev) => ({
      ...prev,
      destinationSlug: dest.slug,
      destinationName: dest.shortName,
      artwork: dest.artwork,
    }));
  }

  function toggleCollection(slug: string) {
    setDraft((prev) => {
      const exists = prev.collectionSlugs.includes(slug);
      return {
        ...prev,
        collectionSlugs: exists
          ? prev.collectionSlugs.filter((s) => s !== slug)
          : [...prev.collectionSlugs, slug],
      };
    });
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const url = await onUploadFile(file, "packages");
      updateField("imageUrl", url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function updateItineraryDay(index: number, patch: Partial<ItineraryDay>) {
    setDraft((prev) => {
      const next = prev.itinerary.map((day, idx) =>
        idx === index ? { ...day, ...patch } : day
      );
      return { ...prev, itinerary: next };
    });
  }

  function addItineraryDay() {
    setDraft((prev) => ({
      ...prev,
      itinerary: [
        ...prev.itinerary,
        {
          day: prev.itinerary.length + 1,
          title: `Day ${prev.itinerary.length + 1} Activities`,
          meals: "Breakfast",
          description: "",
          highlights: [],
        },
      ],
    }));
  }

  function removeItineraryDay(index: number) {
    setDraft((prev) => ({
      ...prev,
      itinerary: prev.itinerary
        .filter((_, idx) => idx !== index)
        .map((d, idx) => ({ ...d, day: idx + 1 })),
    }));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const payload: TourPackage = {
      ...draft,
      inclusions: inclusionsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      exclusions: exclusionsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      departureDates: datesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      const url =
        mode === "create"
          ? "/api/admin/packages"
          : `/api/admin/packages/${encodeURIComponent(draft.slug)}`;
      const res = await fetch(url, {
        method: mode === "create" ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to save deal.");
      }
      await onSaved();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save deal.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-tucan-border bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-tucan-border bg-tucan-green px-6 py-4 text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-tucan-amber-bright">
              {mode === "create" ? "Create New Tour Deal" : `Editing Deal: ${draft.slug}`}
            </p>
            <h2 className="font-display text-lg font-extrabold">
              {draft.title || "Untitled Package"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-white/80 hover:bg-white/10 hover:text-white"
            aria-label="Close editor"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Sub-tabs */}
        <div className="flex gap-1 border-b border-tucan-border bg-tucan-ivory px-6 py-2.5 text-xs font-bold">
          {[
            { id: "basics", label: "Basics & Blob Image" },
            { id: "itinerary", label: `Itinerary (${draft.itinerary.length} Days)` },
            { id: "lists", label: "Inclusions & Dates" },
            { id: "seo", label: "5 Cs, FAQs & SEO" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`rounded-xl px-3.5 py-2 transition-colors ${
                activeTab === tab.id
                  ? "bg-tucan-green text-tucan-amber-bright"
                  : "text-tucan-muted hover:bg-white hover:text-tucan-green"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-6">
          {error && (
            <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-semibold text-red-800">
              {error}
            </div>
          )}

          {activeTab === "basics" && (
            <div className="space-y-6">
              {/* Image Upload Block */}
              <div className="grid grid-cols-1 gap-5 rounded-2xl border border-tucan-border bg-tucan-ivory-card p-4 sm:grid-cols-12">
                <div className="h-44 overflow-hidden rounded-xl border border-tucan-border sm:col-span-5">
                  <DestinationArtwork
                    theme={draft.artwork}
                    imageUrl={draft.imageUrl || undefined}
                    alt={draft.title || "Deal preview"}
                    className="h-full w-full"
                    showLabel
                  />
                </div>
                <div className="flex flex-col justify-between gap-3 sm:col-span-7">
                  <div>
                    <label className="block text-xs font-bold text-tucan-green">
                      Deal Hero Image (Stored in Vercel Blob)
                    </label>
                    <input
                      type="url"
                      value={draft.imageUrl ?? ""}
                      onChange={(e) => updateField("imageUrl", e.target.value)}
                      placeholder="https://...public.blob.vercel-storage.com/... (leave empty for default artwork)"
                      className="mt-1.5 w-full rounded-xl border border-tucan-border bg-white px-3 py-2 text-xs outline-none focus:border-tucan-green"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-tucan-green px-3.5 py-2 text-xs font-bold text-white hover:bg-tucan-green-soft">
                      {uploading ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Upload className="h-3.5 w-3.5" />
                      )}
                      {uploading ? "Uploading..." : "Upload Image to Blob"}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        disabled={uploading}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPicker((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-tucan-border bg-white px-3 py-2 text-xs font-bold text-tucan-green hover:border-tucan-amber"
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      Pick from Blob ({blobs.length})
                    </button>
                    {draft.imageUrl && (
                      <button
                        type="button"
                        onClick={() => updateField("imageUrl", "")}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-tucan-border bg-white px-3 py-2 text-xs font-bold text-tucan-muted hover:text-red-700"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Use Default Artwork
                      </button>
                    )}
                  </div>
                  {showPicker && blobs.length > 0 && (
                    <div className="grid max-h-36 grid-cols-4 gap-2 overflow-y-auto rounded-xl border border-tucan-border bg-white p-2">
                      {blobs.map((b) => (
                        <button
                          key={b.url}
                          type="button"
                          onClick={() => {
                            updateField("imageUrl", b.url);
                            setShowPicker(false);
                          }}
                          className="group relative h-16 overflow-hidden rounded-lg border border-tucan-border hover:border-tucan-amber"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={b.url}
                            alt={b.pathname}
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-tucan-green">
                    Full Deal Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={draft.title}
                    onChange={(e) => updateField("title", e.target.value)}
                    placeholder="e.g., Bangkok & Pattaya 5-Day Shopping Escape"
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-tucan-green">
                    Short Title (Breadcrumbs &amp; Cards)
                  </label>
                  <input
                    type="text"
                    value={draft.shortTitle}
                    onChange={(e) => updateField("shortTitle", e.target.value)}
                    placeholder="e.g., Bangkok & Pattaya 5-Day"
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-tucan-green">
                    Destination Hub *
                  </label>
                  <select
                    value={draft.destinationSlug}
                    onChange={(e) => handleDestinationChange(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-tucan-border bg-white px-3 py-2.5 text-xs font-semibold outline-none focus:border-tucan-green"
                  >
                    {destinations.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.shortName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-tucan-green">
                    Price (LKR per person) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1000}
                    step={500}
                    value={draft.priceLkr}
                    onChange={(e) => updateField("priceLkr", Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs font-bold outline-none focus:border-tucan-green"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-tucan-green">Badge Label</label>
                  <input
                    type="text"
                    value={draft.badge}
                    onChange={(e) => updateField("badge", e.target.value)}
                    placeholder="Best Seller / Visa-Free / Honeymoon"
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                <div>
                  <label className="block text-xs font-bold text-tucan-green">Duration Label</label>
                  <input
                    type="text"
                    value={draft.duration}
                    onChange={(e) => updateField("duration", e.target.value)}
                    placeholder="5 Days / 4 Nights"
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-tucan-green">Nights</label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={draft.nights}
                    onChange={(e) => updateField("nights", Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-tucan-green">
                    Departure Airport
                  </label>
                  <input
                    type="text"
                    value={draft.departureAirport}
                    onChange={(e) => updateField("departureAirport", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-tucan-green">Flight Time</label>
                  <input
                    type="text"
                    value={draft.flightDuration}
                    onChange={(e) => updateField("flightDuration", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-tucan-green">
                    Hotel Category
                  </label>
                  <input
                    type="text"
                    value={draft.hotelCategory}
                    onChange={(e) => updateField("hotelCategory", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-tucan-green">
                    Sri Lankan Visa Summary
                  </label>
                  <input
                    type="text"
                    value={draft.visaType}
                    onChange={(e) => updateField("visaType", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-tucan-green">Tagline</label>
                <textarea
                  rows={2}
                  value={draft.tagline}
                  onChange={(e) => updateField("tagline", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-tucan-border p-3 text-xs outline-none focus:border-tucan-green"
                />
              </div>

              {mode === "create" && (
                <div>
                  <label className="block text-xs font-bold text-tucan-green">
                    Custom URL Slug (optional — auto-generated from title if blank)
                  </label>
                  <input
                    type="text"
                    value={draft.slug}
                    onChange={(e) => updateField("slug", e.target.value)}
                    placeholder="e.g., phuket-krabi-5-day-beach-escape"
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-tucan-green">
                  Collections (Where this deal appears)
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {collections.map((c) => {
                    const active = draft.collectionSlugs.includes(c.slug);
                    return (
                      <button
                        key={c.slug}
                        type="button"
                        onClick={() => toggleCollection(c.slug)}
                        className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                          active
                            ? "bg-tucan-green text-tucan-amber-bright"
                            : "border border-tucan-border bg-tucan-ivory text-tucan-muted"
                        }`}
                      >
                        {c.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === "itinerary" && (
            <div className="space-y-4">
              {draft.itinerary.map((day, idx) => (
                <div
                  key={idx}
                  className="space-y-3 rounded-2xl border border-tucan-border bg-tucan-ivory-card p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-tucan-green px-3 py-1 text-xs font-extrabold text-tucan-amber-bright">
                      Day {day.day}
                    </span>
                    {draft.itinerary.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItineraryDay(idx)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-red-700 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove Day
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-tucan-green">
                        Day Title
                      </label>
                      <input
                        type="text"
                        value={day.title}
                        onChange={(e) => updateItineraryDay(idx, { title: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-tucan-border bg-white px-3 py-2 text-xs outline-none focus:border-tucan-green"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-tucan-green">Meals</label>
                      <input
                        type="text"
                        value={day.meals}
                        onChange={(e) => updateItineraryDay(idx, { meals: e.target.value })}
                        placeholder="Breakfast, Dinner"
                        className="mt-1 w-full rounded-xl border border-tucan-border bg-white px-3 py-2 text-xs outline-none focus:border-tucan-green"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-tucan-green">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={day.description}
                      onChange={(e) =>
                        updateItineraryDay(idx, { description: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-tucan-border bg-white p-2.5 text-xs outline-none focus:border-tucan-green"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-tucan-green">
                      Highlights (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={day.highlights.join(", ")}
                      onChange={(e) =>
                        updateItineraryDay(idx, {
                          highlights: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-tucan-border bg-white px-3 py-2 text-xs outline-none focus:border-tucan-green"
                    />
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={addItineraryDay}
                className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-tucan-green px-4 py-2.5 text-xs font-bold text-tucan-green hover:bg-tucan-ivory"
              >
                <Plus className="h-4 w-4" />
                Add Itinerary Day
              </button>
            </div>
          )}

          {activeTab === "lists" && (
            <div className="grid grid-cols-1 gap-5">
              <div>
                <label className="block text-xs font-bold text-tucan-green">
                  Inclusions (one per line)
                </label>
                <textarea
                  rows={6}
                  value={inclusionsText}
                  onChange={(e) => setInclusionsText(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-tucan-border p-3 text-xs outline-none focus:border-tucan-green"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-tucan-green">
                  Exclusions (one per line)
                </label>
                <textarea
                  rows={4}
                  value={exclusionsText}
                  onChange={(e) => setExclusionsText(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-tucan-border p-3 text-xs outline-none focus:border-tucan-green"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-tucan-green">
                  Departure Dates (one per line)
                </label>
                <textarea
                  rows={3}
                  value={datesText}
                  onChange={(e) => setDatesText(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-tucan-border p-3 text-xs outline-none focus:border-tucan-green"
                />
              </div>
            </div>
          )}

          {activeTab === "seo" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-tucan-green">SEO Title</label>
                  <input
                    type="text"
                    value={draft.seoTitle}
                    onChange={(e) => updateField("seoTitle", e.target.value)}
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2 text-xs outline-none focus:border-tucan-green"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-tucan-green">
                    Keywords (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={draft.keywords.join(", ")}
                    onChange={(e) =>
                      updateField(
                        "keywords",
                        e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean)
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2 text-xs outline-none focus:border-tucan-green"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-tucan-green">
                  SEO Meta Description
                </label>
                <textarea
                  rows={2}
                  value={draft.seoDescription}
                  onChange={(e) => updateField("seoDescription", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-tucan-border p-2.5 text-xs outline-none focus:border-tucan-green"
                />
              </div>

              <div className="space-y-3 rounded-2xl border border-tucan-border bg-tucan-ivory-card p-4">
                <p className="text-xs font-extrabold text-tucan-green">The 5 Cs Highlights</p>
                {(
                  ["curation", "clarity", "convenience", "concierge", "confidence"] as const
                ).map((key) => (
                  <div key={key}>
                    <label className="block text-[11px] font-bold capitalize text-tucan-green">
                      {key}
                    </label>
                    <input
                      type="text"
                      value={draft.fiveCs[key]}
                      onChange={(e) =>
                        updateField("fiveCs", { ...draft.fiveCs, [key]: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-tucan-border bg-white px-3 py-2 text-xs outline-none focus:border-tucan-green"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer actions */}
          <div className="flex items-center justify-end gap-3 border-t border-tucan-border pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-tucan-border px-4 py-2.5 text-xs font-bold text-tucan-muted hover:text-tucan-green"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="inline-flex items-center gap-2 rounded-xl bg-tucan-green px-5 py-2.5 text-xs font-extrabold text-white hover:bg-tucan-green-soft disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4 text-tucan-amber-bright" />
              )}
              {mode === "create" ? "Publish New Deal" : "Save Deal Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
