import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { buildMetadata, CONTACT_INFO } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ColomboContactForm } from "@/components/ColomboContactForm";

export const metadata = buildMetadata({
  title: "Colombo Travel Agency Office & Quick Quote | Contact TuCan Holidays",
  description:
    "Visit TuCan Holidays' Colombo 03 regional desk for outbound holiday packages, WhatsApp quick quotes, visa consultations & corporate MICE travel. Backed by our London HQ.",
  path: "/contact-colombo",
  keywords: [
    "best outbound travel agency in Colombo",
    "travel agency Colombo 03",
    "TuCan Holidays Colombo contact",
    "Schengen visa assistance in Colombo Sri Lanka",
  ],
});

export default function ContactColomboPage() {
  return (
    <>
      <section className="bg-hero-pattern py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Colombo Regional Desk", path: "/contact-colombo" },
            ]}
          />
          <h1 className="font-display text-3xl font-extrabold sm:text-5xl">
            Colombo Regional Desk &amp; London HQ
          </h1>
          <p className="mt-3 max-w-2xl text-base text-white/85">
            Drop by our Galle Road, Colombo 03 office for passport visa reviews and in-person trip planning, or message our specialists instantly on WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            {/* Colombo Office */}
            <div className="rounded-3xl border border-tucan-border bg-tucan-ivory p-6">
              <span className="rounded-full bg-tucan-green px-3 py-1 text-[11px] font-bold text-tucan-amber-bright">
                Sri Lanka Operations
              </span>
              <h2 className="mt-3 font-display text-xl font-extrabold text-tucan-green">
                TuCan Holidays — Colombo Desk
              </h2>
              <div className="mt-4 space-y-3 text-xs text-tucan-ink">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tucan-amber-warm" />
                  <span>{CONTACT_INFO.colombo.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-tucan-amber-warm" />
                  <a
                    href={`tel:${CONTACT_INFO.colombo.phone.replace(/\s+/g, "")}`}
                    className="font-bold text-tucan-green hover:underline"
                  >
                    {CONTACT_INFO.colombo.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 shrink-0 text-tucan-amber-warm" />
                  <a
                    href={CONTACT_INFO.colombo.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-tucan-green hover:underline"
                  >
                    WhatsApp: {CONTACT_INFO.colombo.whatsapp}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-tucan-amber-warm" />
                  <span>{CONTACT_INFO.colombo.email}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-tucan-amber-warm" />
                  <span>{CONTACT_INFO.colombo.hours}</span>
                </p>
              </div>
            </div>

            {/* London Office */}
            <div className="rounded-3xl border border-tucan-border bg-white p-6 shadow-xs">
              <span className="rounded-full bg-tucan-amber-tint px-3 py-1 text-[11px] font-bold text-tucan-amber-warm">
                United Kingdom Headquarters
              </span>
              <h2 className="mt-3 font-display text-xl font-extrabold text-tucan-green">
                TuCan Holidays — London Office
              </h2>
              <div className="mt-4 space-y-2.5 text-xs text-tucan-muted">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tucan-green" />
                  <span>{CONTACT_INFO.london.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-tucan-green" />
                  <span>{CONTACT_INFO.london.phone}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-tucan-green" />
                  <span>{CONTACT_INFO.london.email}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-tucan-green" />
                  <span>{CONTACT_INFO.london.hours}</span>
                </p>
              </div>
            </div>

            {/* Map Embed Card */}
            <div className="overflow-hidden rounded-3xl border border-tucan-border bg-tucan-ivory">
              <iframe
                title="TuCan Holidays Colombo 03 Location Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=79.845%2C6.905%2C79.860%2C6.920&layer=mapnik"
                className="h-56 w-full border-0"
                loading="lazy"
              />
              <div className="px-4 py-2.5 text-[11px] font-semibold text-tucan-muted">
                Conveniently located on Galle Road, Colombo 03 (Kollupitiya) with visitor parking.
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ColomboContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
