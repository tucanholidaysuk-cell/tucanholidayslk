import Link from "next/link";
import { FileCheck2, ShieldAlert, ArrowRight } from "lucide-react";
import { buildMetadata, faqPageJsonLd } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VisaExplorer } from "@/components/VisaExplorer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export const metadata = buildMetadata({
  title: "Sri Lankan Passport Visa Assistance | Dubai, Singapore, Schengen, UK & e-Visas",
  description:
    "Complete tourist visa processing in Colombo for Sri Lankan passport holders. Check requirements, processing times & LKR fees for Dubai, Singapore, Schengen, UK, Vietnam & Malaysia.",
  path: "/visa-assistance-sri-lanka",
  keywords: [
    "Dubai tourist visa from Sri Lanka price and requirements",
    "Singapore visa requirements for Sri Lankan passport",
    "Schengen visa assistance in Colombo Sri Lanka",
    "Vietnam e-visa for Sri Lankan citizens",
    "visa free countries for Sri Lankan passport",
  ],
});

const VISA_FAQS = [
  {
    question: "Can I apply for Dubai or Singapore tourist visas through TuCan without booking a full group tour?",
    answer:
      "Yes! Our Colombo Visa Desk assists with standalone UAE/Dubai tourist visas, Singapore Form 14A authorised agent submissions, Vietnam/Azerbaijan e-Visas, and Schengen/UK VFS documentation packages.",
  },
  {
    question: "How much bank balance is typically needed for a Schengen or UK tourist visa from Sri Lanka?",
    answer:
      "Embassies assess steady 6-month income consistency rather than a sudden lump sum. Generally, showing sufficient liquid LKR savings to comfortably cover flights, hotels, and ~EUR 100/day spending—backed by salary slips or business BR/tax proofs—is recommended.",
  },
  {
    question: "What digital cards are mandatory even for visa-free destinations like Malaysia and Maldives?",
    answer:
      "Sri Lankan travellers must submit the Malaysia Digital Arrival Card (MDAC) within 72 hours before landing in Kuala Lumpur, and the Maldives IMUGA traveller declaration within 96 hours before arrival in Malé. We handle both automatically for our guests.",
  },
];

export default function VisaAssistancePage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(VISA_FAQS)} />

      <section className="bg-hero-pattern py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Visa Assistance Sri Lanka", path: "/visa-assistance-sri-lanka" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-tucan-amber px-3.5 py-1 text-xs font-extrabold text-tucan-green-deep">
              <FileCheck2 className="h-3.5 w-3.5" />
              Sri Lankan Passport Visa Desk
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
              Tourist Visa Assistance in Sri Lanka
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/85">
              Visa uncertainty shouldn&apos;t delay your holiday. Check live entry rules, processing timelines, document checklists, and LKR fee guides for Sri Lankan passport holders—managed by our Colombo &amp; London visa specialists.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Visa Explorer */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <VisaExplorer />

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-tucan-amber/40 bg-tucan-amber-tint p-6 sm:flex-row sm:items-center lg:p-8">
            <div className="flex items-start gap-3.5">
              <ShieldAlert className="mt-0.5 h-7 w-7 shrink-0 text-tucan-amber-warm" />
              <div>
                <h2 className="font-display text-lg font-extrabold text-tucan-green">
                  Applying for a UK or Schengen Visa at VFS Colombo?
                </h2>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-tucan-ink">
                  Don&apos;t risk a refusal due to mismatched flight itineraries, missing cover letters, or unverified hotel bookings. Our London &amp; Colombo team prepares complete, embassy-compliant VFS dossiers.
                </p>
              </div>
            </div>
            <Link
              href="/contact-colombo"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-tucan-green px-5 py-3 text-xs font-extrabold text-white hover:bg-tucan-green-soft"
            >
              Book Visa Audit
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 max-w-4xl">
            <FaqAccordion faqs={VISA_FAQS} title="Sri Lankan Passport Visa FAQs" />
          </div>
        </div>
      </section>
    </>
  );
}
