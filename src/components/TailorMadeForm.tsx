"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { CONTACT_INFO, formatLkr } from "@/lib/seo";

export function TailorMadeForm() {
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([
    "Thailand",
  ]);
  const [travelMonth, setTravelMonth] = useState("April 2026 (Avurudu)");
  const [nights, setNights] = useState(5);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [budgetPerPerson, setBudgetPerPerson] = useState(275000);
  const [hotelTier, setHotelTier] = useState("4-Star Boutique / Resort");
  const [needVisa, setNeedVisa] = useState(true);
  const [needFlights, setNeedFlights] = useState(true);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function toggleDest(name: string) {
    setSelectedDestinations((prev) =>
      prev.includes(name) ? prev.filter((d) => d !== name) : [...prev, name]
    );
  }

  const totalEstimateLkr = budgetPerPerson * (adults + children * 0.75);

  const whatsappMessage = encodeURIComponent(
    `Hi TuCan Holidays Colombo Desk! I'd like a tailor-made LKR quote:\n` +
      `• Destinations: ${selectedDestinations.join(", ") || "Open to advice"}\n` +
      `• Travel Window: ${travelMonth} (${nights} nights)\n` +
      `• Travellers: ${adults} Adults, ${children} Children\n` +
      `• Target Budget: ${formatLkr(budgetPerPerson)} / person\n` +
      `• Hotel Tier: ${hotelTier}\n` +
      `• Flights from CMB: ${needFlights ? "Yes" : "Land only"} | Visa Help: ${needVisa ? "Yes" : "No"}\n` +
      `• Name: ${name || "Guest"} | Contact: ${phone || email || "Via WhatsApp"}`
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-tucan-amber bg-tucan-ivory p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-tucan-green text-tucan-amber-bright">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-extrabold text-tucan-green">
          Your Custom Trip Brief Is Ready!
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-tucan-muted">
          Thank you, <strong>{name || "Traveller"}</strong>. Our Colombo &amp; London destination architects have logged your{" "}
          <strong>{selectedDestinations.join(" + ") || "custom"}</strong> request ({nights} nights,{" "}
          {adults} adults{children > 0 ? `, ${children} children` : ""}).
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={`${CONTACT_INFO.colombo.whatsappHref}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-tucan-amber px-6 py-3 text-sm font-extrabold text-tucan-green-deep shadow hover:bg-tucan-amber-bright"
          >
            <MessageCircle className="h-4 w-4" />
            Send Brief Instantly via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-xl border border-tucan-border bg-white px-5 py-3 text-sm font-bold text-tucan-green"
          >
            Edit Trip Preferences
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="space-y-6 rounded-3xl border border-tucan-border bg-white p-6 shadow-xs lg:col-span-2 lg:p-8">
        <div>
          <label className="block font-display text-sm font-bold text-tucan-green">
            1. Choose Your Destination(s)
          </label>
          <p className="mt-0.5 text-xs text-tucan-muted">
            Select one or combine multiple destinations (e.g. Singapore + Malaysia or Dubai + Maldives).
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {DESTINATIONS.map((d) => {
              const active = selectedDestinations.includes(d.shortName);
              return (
                <button
                  key={d.slug}
                  type="button"
                  onClick={() => toggleDest(d.shortName)}
                  className={`rounded-full px-3.5 py-2 text-xs font-bold transition-all ${
                    active
                      ? "bg-tucan-green text-tucan-amber-bright shadow-xs"
                      : "border border-tucan-border bg-tucan-ivory text-tucan-green hover:border-tucan-amber"
                  }`}
                >
                  {d.shortName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-tucan-green">
              2. Preferred Travel Month
            </label>
            <select
              value={travelMonth}
              onChange={(e) => setTravelMonth(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-tucan-border bg-tucan-ivory-card px-3 py-2.5 text-xs font-semibold text-tucan-ink"
            >
              <option>April 2026 (Avurudu)</option>
              <option>May – June 2026</option>
              <option>July – August 2026 (School Break)</option>
              <option>September – November 2026</option>
              <option>December 2026 (Festive)</option>
              <option>Early 2027</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-tucan-green">
              Duration (Nights)
            </label>
            <input
              type="number"
              min={2}
              max={30}
              value={nights}
              onChange={(e) => setNights(Number(e.target.value) || 4)}
              className="mt-1.5 w-full rounded-xl border border-tucan-border bg-tucan-ivory-card px-3 py-2.5 text-xs font-semibold text-tucan-ink"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-tucan-green">
              Hotel Star Rating
            </label>
            <select
              value={hotelTier}
              onChange={(e) => setHotelTier(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-tucan-border bg-tucan-ivory-card px-3 py-2.5 text-xs font-semibold text-tucan-ink"
            >
              <option>3-Star Value &amp; Clean</option>
              <option>4-Star Boutique / Resort</option>
              <option>5-Star Luxury / Pool Villa</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-tucan-green">Adults (12+ yrs)</label>
            <input
              type="number"
              min={1}
              max={50}
              value={adults}
              onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
              className="mt-1.5 w-full rounded-xl border border-tucan-border bg-tucan-ivory-card px-3 py-2.5 text-xs font-semibold text-tucan-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-tucan-green">Children (2–11 yrs)</label>
            <input
              type="number"
              min={0}
              max={30}
              value={children}
              onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-xl border border-tucan-border bg-tucan-ivory-card px-3 py-2.5 text-xs font-semibold text-tucan-ink"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-tucan-green">
              Target Budget / Person: <span className="text-tucan-amber-warm">{formatLkr(budgetPerPerson)}</span>
            </label>
            <input
              type="range"
              min={150000}
              max={1200000}
              step={25000}
              value={budgetPerPerson}
              onChange={(e) => setBudgetPerPerson(Number(e.target.value))}
              className="mt-3 w-full accent-tucan-amber"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-4 pt-1">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-tucan-border bg-tucan-ivory px-3.5 py-2 text-xs font-semibold text-tucan-green">
            <input
              type="checkbox"
              checked={needFlights}
              onChange={(e) => setNeedFlights(e.target.checked)}
              className="accent-tucan-green"
            />
            Include Return Flights from Colombo (CMB)
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-tucan-border bg-tucan-ivory px-3.5 py-2 text-xs font-semibold text-tucan-green">
            <input
              type="checkbox"
              checked={needVisa}
              onChange={(e) => setNeedVisa(e.target.checked)}
              className="accent-tucan-green"
            />
            Include Sri Lankan Passport Visa Assistance
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-tucan-border pt-5 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-tucan-green">Full Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Kasun Perera"
              className="mt-1.5 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-tucan-green">WhatsApp / Mobile *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+94 77 XXX XXXX"
              className="mt-1.5 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-tucan-green">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="mt-1.5 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-tucan-green">
            Special Requests (Honeymoon, Halal/Veg Dining, Wheelchair, Visa Notes)
          </label>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tell us if you prefer SriLankan Airlines direct flights, interconnecting family rooms, or private pool villas..."
            className="mt-1.5 w-full rounded-xl border border-tucan-border p-3 text-xs outline-none focus:border-tucan-green"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-tucan-green py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-tucan-amber hover:text-tucan-green-deep"
        >
          <Send className="h-4 w-4" />
          Generate My LKR Custom Proposal
        </button>
      </div>

      {/* Sticky Live Summary */}
      <aside className="h-fit rounded-3xl bg-tucan-green p-6 text-white shadow-lg lg:sticky lg:top-28">
        <span className="rounded-full bg-tucan-amber px-3 py-1 text-[11px] font-extrabold text-tucan-green-deep">
          Live Trip Blueprint
        </span>
        <h3 className="mt-3 font-display text-xl font-extrabold">
          {selectedDestinations.length > 0
            ? selectedDestinations.join(" + ")
            : "Your Custom Escape"}
        </h3>
        <dl className="mt-5 space-y-2.5 border-y border-white/15 py-4 text-xs">
          <div className="flex justify-between">
            <dt className="text-white/75">Departure Window</dt>
            <dd className="font-bold">{travelMonth}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-white/75">Length of Stay</dt>
            <dd className="font-bold">{nights} Nights</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-white/75">Party Size</dt>
            <dd className="font-bold">
              {adults} Adults{children > 0 ? `, ${children} Kids` : ""}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-white/75">Accommodation</dt>
            <dd className="font-bold">{hotelTier}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-white/75">CMB Flights &amp; Visa</dt>
            <dd className="font-bold text-tucan-amber-bright">
              {needFlights ? "Flights Incl." : "Land Only"} •{" "}
              {needVisa ? "Visa Assisted" : "Own Visa"}
            </dd>
          </div>
        </dl>

        <div className="mt-4">
          <p className="text-[11px] uppercase tracking-wider text-white/70">
            Estimated Group Total (Target)
          </p>
          <p className="font-display text-2xl font-extrabold text-tucan-amber-bright">
            {formatLkr(Math.round(totalEstimateLkr))}
          </p>
          <p className="mt-1 text-[11px] text-white/70">
            Final quote locked in LKR with zero hidden taxes within 4 business hours.
          </p>
        </div>

        <a
          href={`${CONTACT_INFO.colombo.whatsappHref}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-tucan-amber py-3 text-xs font-extrabold text-tucan-green-deep hover:bg-tucan-amber-bright"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp This Blueprint Now
        </a>
      </aside>
    </form>
  );
}
