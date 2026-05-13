export function Visit() {
  const hours = [
    ["Monday", "8:00 AM – 5:00 PM"],
    ["Tuesday", "8:00 AM – 5:00 PM"],
    ["Wednesday", "8:00 AM – 5:00 PM"],
    ["Thursday", "8:00 AM – 5:00 PM"],
    ["Friday", "8:00 AM – 4:00 PM"],
    ["Saturday", "Closed"],
    ["Sunday", "Closed"],
  ];
  return (
    <section id="visit" className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">/ Visit the shop</div>
        <h2 className="ps-display mt-5 max-w-4xl font-medium leading-[0.98] tracking-tight text-ink"
            style={{ fontSize: "clamp(2.6rem, 6.5vw, 5.5rem)" }}>
          8481 Florin Road,<br />
          <em className="text-bronze">South Sacramento.</em>
        </h2>

        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-rule-soft lg:grid-cols-[1.3fr_1fr]">
          <div className="bg-ink p-8 text-bone sm:p-12">
            <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">/ Call · Hoan picks up</div>
            <a
              href="tel:+19164699017"
              className="ps-display mt-5 block font-medium leading-[0.95] tracking-tight text-bone tabular-nums hover:text-bronze"
              style={{ fontSize: "clamp(3rem, 7.5vw, 6.5rem)" }}
            >
              (916) 469-9017
            </a>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-bone/75">
              The owner answers the phone. Describe the vehicle, the year, and what you&rsquo;re trying to get done — smog renewal, registration, an unfamiliar dash light, an overheating problem. He&rsquo;ll tell you what to expect before you make the drive.
            </p>

            <div className="mt-12 grid gap-7 sm:grid-cols-2">
              <div>
                <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">/ Address</div>
                <div className="ps-display mt-2 text-lg leading-snug text-bone">
                  8481 Florin Road<br />Sacramento, CA 95828
                </div>
              </div>
              <div>
                <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">/ Owner</div>
                <div className="ps-display mt-2 text-lg leading-snug text-bone">
                  Hoan Pham<br />Operator since 2011
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <a
                href="https://www.google.com/maps/search/?api=1&query=8481+Florin+Rd+Sacramento+CA+95828"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3.5 text-[14px] font-semibold text-bone hover:bg-copper"
              >
                Get directions
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="tel:+19164699017"
                className="inline-flex items-center gap-2 rounded-full border border-bone/40 px-6 py-3.5 text-[14px] font-semibold text-bone hover:bg-bone hover:text-ink"
              >
                Call now
              </a>
            </div>
          </div>

          <div className="bg-bone p-8 sm:p-12">
            <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">/ Hours</div>
            <dl className="mt-5 divide-y divide-rule-soft">
              {hours.map(([d, h]) => {
                const closed = h === "Closed";
                return (
                  <div key={d} className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="ps-display text-lg font-medium text-ink">{d}</dt>
                    <dd className={`ps-label text-[13px] tracking-[0.06em] tabular-nums ${closed ? "text-bronze" : "text-ink-soft"}`}>
                      {h}
                    </dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-7 text-[14px] leading-relaxed text-ink-soft">
              Weekdays only — closed on weekends. If you&rsquo;re trying to renew a registration that&rsquo;s due Monday, come in by Friday afternoon and we&rsquo;ll get you the certificate before the office closes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
