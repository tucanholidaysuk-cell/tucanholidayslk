"use client";

import { useState } from "react";
import { CheckCircle2, Send, MessageCircle } from "lucide-react";
import { CONTACT_INFO } from "@/lib/seo";

export function ColomboContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Outbound Holiday Package");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-3xl border border-tucan-amber bg-tucan-ivory p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-tucan-green" />
        <h3 className="mt-3 font-display text-xl font-extrabold text-tucan-green">
          Consultation Request Received
        </h3>
        <p className="mt-2 text-xs text-tucan-muted">
          A Colombo Travel Consultant will call or WhatsApp <strong>{phone || name}</strong> within 2 business hours.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-4 rounded-xl bg-tucan-green px-4 py-2 text-xs font-bold text-white"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-4 rounded-3xl border border-tucan-border bg-white p-6 shadow-xs lg:p-8"
    >
      <h2 className="font-display text-xl font-extrabold text-tucan-green">
        Book a Colombo Desk or Video Consultation
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold text-tucan-green">Your Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-tucan-green">WhatsApp / Phone *</label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+94 77 XXX XXXX"
            className="mt-1 w-full rounded-xl border border-tucan-border px-3 py-2.5 text-xs outline-none focus:border-tucan-green"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-tucan-green">Inquiry Type</label>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1 w-full rounded-xl border border-tucan-border bg-tucan-ivory-card px-3 py-2.5 text-xs font-semibold text-tucan-ink"
        >
          <option>Outbound Holiday Package</option>
          <option>Sri Lankan Passport Visa Assistance</option>
          <option>Honeymoon / Tailor-Made Escape</option>
          <option>April / December Group Tour Booking</option>
          <option>Corporate MICE &amp; Incentive Group</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-bold text-tucan-green">Message</label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Destination, travel dates, number of travellers, or visa questions..."
          className="mt-1 w-full rounded-xl border border-tucan-border p-3 text-xs outline-none focus:border-tucan-green"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-tucan-green py-3 text-xs font-extrabold text-white hover:bg-tucan-green-soft"
        >
          <Send className="h-4 w-4" />
          Request Colombo Callback
        </button>
        <a
          href={CONTACT_INFO.colombo.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-tucan-amber px-5 py-3 text-xs font-extrabold text-tucan-green-deep hover:bg-tucan-amber-bright"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp Now
        </a>
      </div>
    </form>
  );
}
