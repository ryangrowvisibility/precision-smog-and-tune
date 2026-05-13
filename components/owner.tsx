export function Owner() {
  return (
    <section id="owner" className="border-b border-rule-soft bg-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">/ The owner</div>
          <h2 className="ps-display mt-5 font-medium leading-[0.98] tracking-tight text-ink"
              style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)" }}>
            Hoan <br /> Pham.
          </h2>
          <div className="ps-display mt-6 inline-block border-l-2 border-bronze pl-5 text-xl italic leading-snug text-ink-soft">
            &ldquo;The owner answers the phone.&rdquo;
          </div>
          <div className="ps-label mt-3 text-[11px] tracking-[0.16em] text-ink-mute">— THE THROUGH-LINE OF EVERY REVIEW</div>
        </div>
        <div className="space-y-6 text-[17px] leading-[1.7] text-ink">
          <p>
            <strong className="text-ink">Hoan Pham has been running this shop on Florin Road since 2011.</strong> Customers across Birdeye, Yelp, and Nextdoor describe a pattern that has held for fourteen years: you call, the owner picks up; you bring the car in, the owner walks you through what he sees; you leave, and the invoice matches what was said on the phone.
          </p>
          <p>
            What people thank Hoan for, specifically, is the absence of an upsell. The most repeated line in the reviews is some version of <em className="text-bronze-deep">&ldquo;he found something small, fixed it, and didn&rsquo;t charge me.&rdquo;</em> That is the operating standard of the shop, not a one-time favor.
          </p>
          <p>
            <strong className="text-ink">STAR-certified is the technical credential</strong> — it means the California Bureau of Automotive Repair has independently verified Precision Smog&rsquo;s emissions-testing accuracy and assigned it the highest tier of smog station. <strong className="text-ink">Honest is the operational credential</strong> — and the only one that&rsquo;s gotten 200+ people to leave their names next to five stars.
          </p>
          <div className="grid gap-4 border-t border-rule-soft pt-6 sm:grid-cols-3">
            {[
              ["Owner", "Hoan Pham"],
              ["Phone", "(916) 469-9017"],
              ["On Florin Rd. since", "2011"],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">/ {k}</div>
                <div className="ps-display mt-1.5 text-lg text-ink tabular-nums">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
