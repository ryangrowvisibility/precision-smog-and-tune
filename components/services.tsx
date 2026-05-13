const cats = [
  {
    n: "I",
    name: "STAR Smog Check",
    desc:
      "STAR-certified emissions inspection for biennial registration renewal, change-of-ownership transfers, and out-of-state vehicle registrations. The inspection itself is typically completed in under thirty minutes once the vehicle is in the bay; the certificate is transmitted directly to the DMV.",
    tags: ["Renewal", "Out-of-state", "Change of ownership"],
    accent: true,
  },
  {
    n: "II",
    name: "Vehicle Repair",
    desc:
      "Diagnostic and mechanical repair across foreign and domestic vehicles. Computer diagnostics, engine work, cooling-system repairs, brake service, A/C and heating service, and routine lube/oil/filter. We diagnose first, quote second, repair only on your approval.",
    tags: ["Foreign + domestic", "Diagnostic-first", "All-makes"],
  },
  {
    n: "III",
    name: "Cooling System",
    desc:
      "Radiator service and replacement, water-pump diagnosis and repair, thermostat work, hose and coolant-line service. Overheating problems get traced to a root cause, not patched at the most expensive symptom.",
    tags: ["Radiator", "Water pump", "Thermostat", "Coolant"],
  },
  {
    n: "IV",
    name: "Electrical & Diagnostics",
    desc:
      "Computer diagnostics, oxygen-sensor replacement, check-engine-light analysis, electrical-system troubleshooting. We&rsquo;ll find what&rsquo;s actually wrong — not throw parts at it.",
    tags: ["OBD-II diag", "O₂ sensor", "Electrical"],
  },
  {
    n: "V",
    name: "Brake & Lamp",
    desc:
      "California Brake & Lamp inspections for salvaged vehicles, plus routine brake service — pads, rotors, calipers, lines. Brake work that passes a state inspection and feels right under your foot when you leave.",
    tags: ["Brake & Lamp", "Pads + rotors", "Calipers"],
  },
  {
    n: "VI",
    name: "A/C & Heating",
    desc:
      "Refrigerant recharge, A/C component diagnosis and repair, heater-core service. We test the system before recommending parts, so you don&rsquo;t pay for a compressor when the problem was a leaking line.",
    tags: ["Recharge", "Component diag", "Heater core"],
  },
];

export function Services() {
  return (
    <section id="services" className="border-b border-rule-soft bg-cream-deep">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <div className="grid items-end gap-8 md:grid-cols-[1fr_1.4fr]">
          <div>
            <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">/ What we do</div>
            <h2 className="ps-display mt-5 font-medium leading-[0.98] tracking-tight text-ink"
                style={{ fontSize: "clamp(2.6rem, 6vw, 5.5rem)" }}>
              A STAR smog station <br /> <em className="text-bronze">that also fixes</em> your car.
            </h2>
          </div>
          <p className="text-[17px] leading-[1.7] text-ink-soft">
            Most shops in Sacramento do one or the other — quick-stop smog booths that won&rsquo;t touch a real repair, or repair shops that send you down the road for the smog certificate. Precision Smog &amp; Tune is both, under one roof, in one bay, with one person responsible at the end of the job.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-rule-soft sm:grid-cols-2 lg:grid-cols-3">
          {cats.map((c) => (
            <article
              key={c.n}
              className={`relative flex flex-col gap-5 p-8 ${
                c.accent ? "bg-ink text-bone" : "bg-bone text-ink"
              } sm:p-10`}
            >
              <div className="flex items-baseline justify-between">
                <span
                  className={`ps-display text-3xl font-medium leading-none tabular-nums ${
                    c.accent ? "text-bronze" : "text-bronze"
                  }`}
                >
                  {c.n}
                </span>
                <span
                  className={`ps-label text-[10px] font-semibold uppercase tracking-[0.2em] ${
                    c.accent ? "text-bone/65" : "text-ink-mute"
                  }`}
                >
                  / Service
                </span>
              </div>
              <h3
                className={`ps-display text-2xl font-semibold leading-tight tracking-tight ${
                  c.accent ? "text-bone" : "text-ink"
                } sm:text-3xl`}
              >
                {c.name}
              </h3>
              <p
                className={`text-[14.5px] leading-[1.65] ${c.accent ? "text-bone/85" : "text-ink-soft"}`}
                dangerouslySetInnerHTML={{ __html: c.desc }}
              />
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className={`ps-label inline-flex items-center rounded-full border px-3 py-1 text-[10.5px] font-medium tracking-wider uppercase ${
                      c.accent ? "border-bone/30 text-bone/85" : "border-bronze/40 text-bronze-deep"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
