export function Standards() {
  return (
    <section className="border-b border-rule-soft bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div>
            <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">/ Standards</div>
            <h2 className="ps-display mt-5 font-medium leading-[0.98] tracking-tight text-ink"
                style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)" }}>
              How a small Sacramento shop earns <em className="text-bronze">a four-point-eight average</em> over fourteen years.
            </h2>
          </div>
          <div className="space-y-7 text-[17px] leading-[1.75] text-ink">
            <p>
              <strong className="text-ink">We charge for what we do, not what we could.</strong> Every diagnostic ends in a conversation: here&rsquo;s what we found, here&rsquo;s the cost, here&rsquo;s the timeline. Nothing else gets touched. If a single bolt during the diagnostic turns up something tiny that takes ten minutes — a loose connector, a frayed clip, a sensor that just needs reseating — Hoan typically just fixes it and moves on. <em className="text-bronze-deep">It&rsquo;s not a generosity strategy. It&rsquo;s the working definition of being someone&rsquo;s mechanic.</em>
            </p>
            <p>
              <strong className="text-ink">STAR isn&rsquo;t a marketing term.</strong> It&rsquo;s a California Bureau of Automotive Repair designation that requires a station to pass independent emissions-testing accuracy audits before being assigned. Around ten percent of California smog stations carry the STAR designation. Precision Smog has had it for the length of its existence on Florin Road.
            </p>
            <p>
              <strong className="text-ink">Hoan answers the phone.</strong> Not a service writer, not a chain-store dispatcher. The same person who looks at your car when you bring it in is the person you talked to when you called. That single architectural choice — one owner, one phone, one bay — is what makes the repeat-customer language in the reviews possible.
            </p>
            <p>
              <strong className="text-ink">A 4.8 average across two hundred reviews is not luck.</strong> Birdeye does not let you scrub negative reviews. Yelp filters reviews aggressively. Nextdoor traces back to verified neighbors. A score that high, across that many sources, for that long, is the slow accumulation of doing the four points above one car at a time, fourteen years running.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
