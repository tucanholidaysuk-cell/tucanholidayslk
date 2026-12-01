import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { COLLECTIONS } from "@/data/collections";
import { GUIDES } from "@/data/guides";
import { CONTACT_INFO } from "@/lib/seo";

export function Footer() {
  return (
    <footer className="bg-tucan-green-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + Offices */}
          <div className="space-y-5">
            <Link href="/" className="inline-block rounded-2xl bg-white px-4 py-2.5 shadow-md">
              <Image
                src="/images/tucan-logo.png"
                alt="TuCan Holidays"
                width={175}
                height={58}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-xs leading-relaxed text-white/80">
              Premier outbound holiday specialist connecting Sri Lanka (CMB) to the world—backed by our Colombo &amp; London offices, transparent LKR pricing, and dedicated visa assistance.
            </p>

            <div className="space-y-3 rounded-2xl border border-white/10 bg-tucan-green p-4 text-xs">
              <div>
                <p className="font-bold text-tucan-amber-bright">Colombo Regional Desk</p>
                <p className="mt-1 flex items-start gap-1.5 text-white/80">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-tucan-amber" />
                  {CONTACT_INFO.colombo.address}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-white/80">
                  <Phone className="h-3.5 w-3.5 text-tucan-amber" />
                  {CONTACT_INFO.colombo.phone}
                </p>
              </div>
              <div className="border-t border-white/10 pt-2.5">
                <p className="font-bold text-tucan-amber-bright">London Headquarters</p>
                <p className="mt-1 flex items-start gap-1.5 text-white/80">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-tucan-amber" />
                  {CONTACT_INFO.london.address}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-white/80">
                  <Mail className="h-3.5 w-3.5 text-tucan-amber" />
                  {CONTACT_INFO.london.email}
                </p>
              </div>
            </div>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-tucan-amber-bright">
              Top Destinations from CMB
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-white/80">
              {DESTINATIONS.map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/destinations/${d.slug}`}
                    className="hover:text-tucan-amber-bright transition-colors"
                  >
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Travel Styles & Services */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-tucan-amber-bright">
              Collections &amp; Services
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-white/80">
              <li>
                <Link
                  href="/outbound-tours-from-sri-lanka"
                  className="font-semibold text-white hover:text-tucan-amber-bright"
                >
                  All Outbound Tours from Sri Lanka
                </Link>
              </li>
              {COLLECTIONS.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/collections/${c.slug}`}
                    className="hover:text-tucan-amber-bright transition-colors"
                  >
                    {c.shortTitle}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/visa-assistance-sri-lanka"
                  className="font-semibold text-tucan-amber-bright hover:underline"
                >
                  Sri Lankan Passport Visa Assistance →
                </Link>
              </li>
              <li>
                <Link
                  href="/tailor-made-quote"
                  className="font-semibold text-tucan-amber-bright hover:underline"
                >
                  Tailor-Made Trip Builder →
                </Link>
              </li>
            </ul>
          </div>

          {/* Guides & Direct Support */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-tucan-amber-bright">
              Sri Lanka Travel Guides
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-white/80">
              {GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guides/${g.slug}`}
                    className="hover:text-tucan-amber-bright transition-colors"
                  >
                    {g.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-2xl border border-tucan-amber/30 bg-tucan-green p-4">
              <p className="text-xs font-bold text-white">Need Urgent Visa or Fare Help?</p>
              <p className="mt-1 text-[11px] text-white/75">
                Message our Colombo travel specialists directly on WhatsApp.
              </p>
              <a
                href={CONTACT_INFO.colombo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-tucan-amber px-4 py-2.5 text-xs font-extrabold text-tucan-green-deep transition-colors hover:bg-tucan-amber-bright"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} TuCan Holidays (Colombo &amp; London). All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/about-us" className="hover:text-white">
              About TuCan
            </Link>
            <Link href="/contact-colombo" className="hover:text-white">
              Colombo Office
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white">
              XML Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
