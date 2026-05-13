export function PullQuote() {
  return (
    <section className="border-b border-rule-soft bg-oxblood text-bone">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">
          / Customer story · auto repair
        </div>
        <blockquote className="ps-display mt-8 max-w-5xl text-3xl font-medium leading-[1.15] tracking-tight text-bone sm:text-4xl md:text-[3rem]">
          <span className="text-bronze">&ldquo;</span>The shop is the best I&rsquo;ve ever been to. The honesty of the owner is the top reason I keep coming back. He&rsquo;ll find something small wrong with the car, fix it, and not charge me for it — not once, but every time I bring a vehicle in.<span className="text-bronze">&rdquo;</span>
        </blockquote>
        <div className="ps-label mt-10 flex flex-wrap items-center gap-4 border-t border-bone/15 pt-6 text-[11px] tracking-[0.18em] text-bone/70">
          <span className="ps-display text-bone text-base italic">— Gary H.</span>
          <span>·</span>
          <span>Long-time customer · Sacramento</span>
          <span>·</span>
          <span>Review on Birdeye</span>
        </div>
      </div>
    </section>
  );
}
