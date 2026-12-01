import { Sparkles } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TailorMadeForm } from "@/components/TailorMadeForm";
import { TrustBar } from "@/components/TrustBar";

export const metadata = buildMetadata({
  title: "Tailor-Made Holiday Quote in LKR | Custom Trip Builder from Colombo",
  description:
    "Build your custom international holiday from Sri Lanka. Choose destinations, CMB departure dates, hotel star rating, and target LKR budget for an instant TuCan Holidays proposal.",
  path: "/tailor-made-quote",
  keywords: [
    "custom international tour packages Sri Lanka",
    "outbound tour quote LKR",
    "tailor made holidays from Colombo",
  ],
});

export default function TailorMadeQuotePage() {
  return (
    <>
      <section className="bg-hero-pattern py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              { name: "Tailor-Made Trip Builder", path: "/tailor-made-quote" },
            ]}
          />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-tucan-amber px-3.5 py-1 text-xs font-extrabold text-tucan-green-deep">
            <Sparkles className="h-3.5 w-3.5" />
            Bespoke LKR Trip Designer
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">
            Build Your Tailor-Made Holiday Quote
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Tell our Colombo &amp; London destination specialists where you want to fly from CMB, your preferred hotel tier, and your LKR budget—we&apos;ll craft a transparent proposal within hours.
          </p>
        </div>
      </section>

      <TrustBar />

      <section className="bg-tucan-ivory py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <TailorMadeForm />
        </div>
      </section>
    </>
  );
}
