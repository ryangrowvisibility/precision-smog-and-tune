export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-rule-soft bg-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-20 pb-24 sm:px-8 md:pt-28 md:pb-32 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        {/* LEFT — display column */}
        <div className="ps-fade-up">
          <div className="ps-label inline-flex items-center gap-3 rounded-full border border-bronze/40 bg-bronze/8 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-bronze">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-bronze" />
            STAR-CERTIFIED · FLORIN RD · OPEN TODAY
          </div>

          <h1 className="ps-display mt-8 font-medium leading-[1.02] tracking-[-0.025em] text-ink"
              style={{ fontSize: "clamp(2.8rem, 7.4vw, 6.5rem)" }}>
            Honest smog,
            <br />
            <em className="text-bronze">honestly</em> done.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-[1.6] text-ink-soft sm:text-xl">
            South Sacramento&rsquo;s STAR-certified smog inspection station and full-service auto repair shop, owned and operated by Hoan Pham. Renewals in under thirty minutes. Repair work explained out loud before anything is touched. The reason people drive across the city to bring their cars here is not the price — it&rsquo;s that the owner answers the phone himself, and what he tells you on the phone is what shows up on the invoice.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="tel:+19164699017"
              className="inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-4 text-[14px] font-semibold text-bone hover:bg-bronze"
            >
              <span>Call (916) 469-9017</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-ink/30 px-6 py-4 text-[14px] font-semibold text-ink hover:border-ink hover:bg-ink hover:text-bone"
            >
              View services
            </a>
            <div className="ps-label flex items-center gap-2 text-[12px] tracking-[0.12em] text-ink-mute">
              <span className="text-bronze">★★★★★</span>
              <span className="tabular-nums">4.8 · 256 reviews · since 2011</span>
            </div>
          </div>
        </div>

        {/* RIGHT — editorial info column */}
        <aside className="ps-fade-up relative" style={{ animationDelay: "120ms" }}>
          <div className="relative rounded-3xl border border-ink/12 bg-bone p-8 sm:p-10">
            <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">
              The smog check, by the numbers
            </div>
            <dl className="mt-7 space-y-6">
              <Stat n="30 min" label="Typical STAR smog renewal" />
              <Stat n="4.8 ★" label="Average across 200+ reviews" sub="Birdeye, Yelp, Nextdoor — combined" />
              <Stat n="14 yrs" label="On Florin Road" sub="Hoan picks up the phone" />
              <Stat n="$0" label="Charged for the things you didn&rsquo;t need" sub="The standing house rule" highlight />
            </dl>
            <div className="mt-9 rounded-2xl border border-bronze/30 bg-bronze/8 p-5">
              <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze-deep">
                What customers actually say
              </div>
              <blockquote className="ps-display mt-3 text-xl font-medium leading-snug tracking-tight text-ink">
                &ldquo;The fastest smog check I&rsquo;ve ever experienced — in and out in thirty minutes.&rdquo;
              </blockquote>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Stat({ n, label, sub, highlight }: { n: string; label: string; sub?: string; highlight?: boolean }) {
  return (
    <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-5 border-b border-rule-soft pb-5 last:border-b-0 last:pb-0">
      <dt className={`ps-display text-3xl font-semibold leading-none tabular-nums ${highlight ? "text-bronze" : "text-ink"} sm:text-4xl`}>
        {n}
      </dt>
      <dd>
        <div className={`text-[14px] font-medium leading-snug ${highlight ? "text-bronze-deep" : "text-ink"}`}>{label}</div>
        {sub && <div className="ps-label mt-1 text-[11px] tracking-[0.04em] text-ink-mute" dangerouslySetInnerHTML={{ __html: sub }} />}
      </dd>
    </div>
  );
}
