const steps = [
  {
    n: "01",
    t: "Call Hoan",
    b: "Phone 916.469.9017. The owner answers. Tell him the car, the year, and what you&rsquo;re trying to get done — smog renewal, registration, a warning light, an overheating problem.",
    note: "Owner picks up",
  },
  {
    n: "02",
    t: "Bring the car in",
    b: "Drive to 8481 Florin Road, weekdays. For a STAR smog inspection you can typically come right in; for repair work we&rsquo;ll set a time so the bay is open when you arrive.",
    note: "Walk-ins fine for smog",
  },
  {
    n: "03",
    t: "Hoan diagnoses",
    b: "If it&rsquo;s a smog inspection, the certificate is transmitted to the DMV before you leave. If it&rsquo;s repair work, Hoan looks at the car, tells you what he sees, and gives you a written quote — parts and labor separated.",
    note: "Diagnose first, quote second",
  },
  {
    n: "04",
    t: "You decide, we do the work",
    b: "Repairs happen only on your approval. Nothing is added to the invoice without a conversation first. If something small turned up during the diagnosis that takes ten minutes to fix, Hoan often just fixes it.",
    note: "No surprise charges",
  },
];

export function Process() {
  return (
    <section id="process" className="border-b border-rule-soft bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">/ The process</div>
        <h2 className="ps-display mt-5 max-w-3xl font-medium leading-[0.98] tracking-tight text-ink"
            style={{ fontSize: "clamp(2.6rem, 6vw, 5.5rem)" }}>
          Four steps. <em className="text-bronze">No surprises.</em>
        </h2>
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-rule-soft md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="flex flex-col gap-5 bg-cream p-8 sm:p-10">
              <div className="flex items-baseline justify-between">
                <span className="ps-display text-6xl font-medium leading-none tabular-nums text-bronze">
                  {s.n}
                </span>
                <span className="ps-label rounded-full border border-ink/15 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-ink-soft uppercase">
                  {s.note}
                </span>
              </div>
              <h3 className="ps-display text-2xl font-semibold tracking-tight text-ink">{s.t}</h3>
              <p
                className="text-[14.5px] leading-[1.65] text-ink-soft"
                dangerouslySetInnerHTML={{ __html: s.b }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
