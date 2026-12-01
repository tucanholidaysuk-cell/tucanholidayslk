import { ShieldCheck, Globe2, BadgeCheck, PlaneTakeoff, Headphones } from "lucide-react";
import { TRUST_SIGNALS } from "@/data/site";

const ICONS = [Globe2, BadgeCheck, ShieldCheck, PlaneTakeoff, Headphones];

export function TrustBar() {
  return (
    <section
      aria-label="TuCan Holidays Trust Guarantees"
      className="border-y border-tucan-border bg-tucan-ivory"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-5 sm:grid-cols-2 lg:grid-cols-5 lg:px-8">
        {TRUST_SIGNALS.map((item, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <div key={item.title} className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tucan-green text-tucan-amber-bright shadow-sm">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-tucan-green">{item.title}</p>
                <p className="text-xs leading-relaxed text-tucan-muted">{item.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
