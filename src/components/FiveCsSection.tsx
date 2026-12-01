import { THE_FIVE_CS } from "@/data/site";

export function FiveCsSection({
  customNotes,
  compact = false,
}: {
  customNotes?: {
    curation: string;
    clarity: string;
    convenience: string;
    concierge: string;
    confidence: string;
  };
  compact?: boolean;
}) {
  const mappedDescriptions = customNotes
    ? [
        customNotes.curation,
        customNotes.clarity,
        customNotes.convenience,
        customNotes.concierge,
        customNotes.confidence,
      ]
    : THE_FIVE_CS.map((c) => c.description);

  return (
    <section className={compact ? "py-10" : "bg-tucan-ivory py-16"}>
      <div className={compact ? "" : "mx-auto max-w-7xl px-4 lg:px-8"}>
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full bg-tucan-amber-tint px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-tucan-amber-warm">
              The TuCan Difference
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-tucan-green sm:text-3xl">
              Built Around The 5 Cs of Extraordinary Travel
            </h2>
          </div>
          <p className="max-w-md text-sm text-tucan-muted">
            Backed by our Colombo &amp; London offices, every departure solves the real anxieties Sri Lankan outbound travellers face.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {THE_FIVE_CS.map((item, idx) => (
            <div
              key={item.letter}
              className="group relative flex flex-col rounded-2xl border border-tucan-border bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-tucan-amber hover:shadow-md"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-tucan-green font-display text-sm font-extrabold text-tucan-amber-bright">
                  {item.letter}
                </span>
                <span className="h-1.5 w-8 rounded-full bg-tucan-amber/40 transition-colors group-hover:bg-tucan-amber" />
              </div>
              <h3 className="font-display text-lg font-bold text-tucan-green">{item.title}</h3>
              <p className="mt-1 text-xs font-semibold text-tucan-amber-warm">{item.subtitle}</p>
              <p className="mt-2.5 text-xs leading-relaxed text-tucan-muted">
                {mappedDescriptions[idx]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
