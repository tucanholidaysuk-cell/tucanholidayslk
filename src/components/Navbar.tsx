"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, Phone, MessageCircle, Globe } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { COLLECTIONS } from "@/data/collections";
import { CONTACT_INFO } from "@/lib/seo";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-tucan-border bg-white/95 backdrop-blur-md">
      {/* Top Dual-Office Strip */}
      <div className="bg-tucan-green text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-tucan-ivory">
              <Globe className="h-3.5 w-3.5 text-tucan-amber-bright" />
              Colombo &amp; London Dual-Office Tour Operator
            </span>
            <span className="hidden text-white/75 sm:inline">
              Departures from Bandaranaike Intl. Airport (CMB) • All-In LKR Pricing
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${CONTACT_INFO.colombo.phone.replace(/\s+/g, "")}`}
              className="hidden items-center gap-1 text-white/90 hover:text-tucan-amber-bright md:inline-flex"
            >
              <Phone className="h-3 w-3" />
              CMB Desk: {CONTACT_INFO.colombo.phone}
            </a>
            <a
              href={CONTACT_INFO.colombo.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-tucan-amber-bright hover:underline"
            >
              <MessageCircle className="h-3 w-3" />
              WhatsApp Quick Quote
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="TuCan Holidays Home">
          <Image
            src="/images/tucan-logo.png"
            alt="TuCan Holidays — Making Every Holiday Extraordinary"
            width={185}
            height={62}
            priority
            className="h-11 w-auto object-contain sm:h-12"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 text-sm font-semibold text-tucan-green lg:flex">
          <Link
            href="/outbound-tours-from-sri-lanka"
            className="hover:text-tucan-amber-warm transition-colors"
          >
            Outbound Tours
          </Link>

          {/* Destinations Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDestOpen(true)}
            onMouseLeave={() => setDestOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDestOpen((v) => !v)}
              className="inline-flex items-center gap-1 py-2 hover:text-tucan-amber-warm transition-colors"
              aria-expanded={destOpen}
            >
              Destinations
              <ChevronDown className="h-4 w-4" />
            </button>
            {destOpen && (
              <div className="absolute left-0 top-full w-[540px] rounded-2xl border border-tucan-border bg-white p-5 shadow-xl">
                <div className="mb-3 flex items-center justify-between border-b border-tucan-border pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-tucan-amber-warm">
                    Popular Destinations from Colombo (CMB)
                  </span>
                  <Link
                    href="/outbound-tours-from-sri-lanka"
                    className="text-xs font-bold text-tucan-green hover:underline"
                    onClick={() => setDestOpen(false)}
                  >
                    View All →
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {DESTINATIONS.map((dest) => (
                    <Link
                      key={dest.slug}
                      href={`/destinations/${dest.slug}`}
                      onClick={() => setDestOpen(false)}
                      className="flex flex-col rounded-xl p-2.5 transition-colors hover:bg-tucan-ivory"
                    >
                      <span className="text-sm font-bold text-tucan-green">{dest.shortName}</span>
                      <span className="text-[11px] text-tucan-muted">{dest.flightTimeFromCMB}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/collections/fixed-departure-group-tours"
            className="hover:text-tucan-amber-warm transition-colors"
          >
            Group Tours
          </Link>

          <Link
            href="/visa-assistance-sri-lanka"
            className="hover:text-tucan-amber-warm transition-colors"
          >
            Visa Assistance
          </Link>

          <Link
            href="/guides/visa-free-and-visa-on-arrival-countries-for-sri-lankans"
            className="hover:text-tucan-amber-warm transition-colors"
          >
            Travel Guides
          </Link>

          <Link
            href="/about-us"
            className="hover:text-tucan-amber-warm transition-colors"
          >
            About Us
          </Link>

          <Link
            href="/contact-colombo"
            className="hover:text-tucan-amber-warm transition-colors"
          >
            Colombo Desk
          </Link>
        </nav>

        {/* CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <Link
            href="/tailor-made-quote"
            className="hidden rounded-xl bg-tucan-amber px-4 py-2.5 text-xs font-extrabold tracking-wide text-tucan-green-deep shadow-sm transition-all hover:bg-tucan-amber-bright sm:inline-flex"
          >
            Plan Custom Trip
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-tucan-border text-tucan-green lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-tucan-border bg-white px-4 py-5 lg:hidden">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/outbound-tours-from-sri-lanka"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-tucan-ivory px-3 py-2.5 text-sm font-bold text-tucan-green"
              >
                All Outbound Tours
              </Link>
              <Link
                href="/visa-assistance-sri-lanka"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-tucan-ivory px-3 py-2.5 text-sm font-bold text-tucan-green"
              >
                SL Visa Desk
              </Link>
              <Link
                href="/about-us"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-tucan-ivory px-3 py-2.5 text-sm font-bold text-tucan-green"
              >
                About Us
              </Link>
              <Link
                href="/contact-colombo"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-tucan-ivory px-3 py-2.5 text-sm font-bold text-tucan-green"
              >
                Colombo Desk
              </Link>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-tucan-amber-warm">
                Destinations from CMB
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {DESTINATIONS.map((d) => (
                  <Link
                    key={d.slug}
                    href={`/destinations/${d.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-xs font-semibold text-tucan-green hover:bg-tucan-ivory"
                  >
                    {d.shortName}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-tucan-amber-warm">
                Travel Styles
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {COLLECTIONS.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/collections/${c.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-2 py-1.5 text-xs font-semibold text-tucan-green hover:bg-tucan-ivory"
                  >
                    {c.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/tailor-made-quote"
              onClick={() => setMobileOpen(false)}
              className="block w-full rounded-xl bg-tucan-amber py-3 text-center text-sm font-extrabold text-tucan-green-deep"
            >
              Build Tailor-Made LKR Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
