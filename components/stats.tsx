export function Stats() {
  const items = [
    { v: "STAR", label: "Certified Smog Check Station", aside: "California BAR designation" },
    { v: "4.8 ★", label: "Average rating", aside: "Birdeye 202 · Yelp 54 · Nextdoor" },
    { v: "30 MIN", label: "Typical smog turnaround", aside: "Renewal & out-of-state registration" },
    { v: "2011", label: "On Florin Road since", aside: "Hoan Pham, owner & operator" },
  ];
  return (
    <section aria-label="Trust signals" className="border-b border-rule-soft bg-cream-deep">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-12 sm:px-8 lg:grid-cols-4">
        {items.map((i, idx) => (
          <div key={i.v} className={`relative ${idx > 0 ? "lg:border-l lg:border-rule-soft lg:pl-6" : ""}`}>
            <div className="ps-display text-4xl font-semibold leading-none tabular-nums text-ink sm:text-5xl">
              {i.v}
            </div>
            <div className="ps-label mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze">
              {i.label}
            </div>
            <div className="mt-1.5 text-[13px] leading-snug text-ink-soft">{i.aside}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
