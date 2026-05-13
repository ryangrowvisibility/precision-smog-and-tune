const reviews = [
  {
    name: "Lari R.",
    where: "Sacramento",
    context: "Smog check",
    body:
      "Clean location, great service, and a friendly owner. The best service I&rsquo;ve ever had at a smog station — I&rsquo;ll come back here for every renewal from here on.",
  },
  {
    name: "Gary H.",
    where: "Sacramento · long-time customer",
    context: "Auto repair · multi-visit",
    body:
      "The honesty of the owner is the top reason I keep coming back. He&rsquo;ll find something small wrong with the car, fix it, and not charge me — not once, but every visit. Hard to overstate how rare that is.",
  },
  {
    name: "Anonymous",
    where: "South Sacramento",
    context: "Smog check",
    body:
      "Fastest smog check I&rsquo;ve ever experienced. In and out in thirty minutes. The certificate was already with the DMV by the time I got home.",
  },
  {
    name: "Anonymous",
    where: "Florin",
    context: "Diagnostic",
    body:
      "Brought the car in expecting bad news. Hoan diagnosed it, identified that it was a minor sensor issue, fixed it on the spot, and didn&rsquo;t charge me. That&rsquo;s a customer for life.",
  },
];

export function Testimonials() {
  return (
    <section id="reviews" className="border-b border-rule-soft bg-cream-deep">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">/ Reviews</div>
            <h2 className="ps-display mt-5 max-w-3xl font-medium leading-[0.98] tracking-tight text-ink"
                style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)" }}>
              Two hundred reviews. <em className="text-bronze">One word.</em>
            </h2>
          </div>
          <div className="ps-label text-right text-[11px] tracking-[0.18em] text-ink-mute">
            <div className="ps-display text-5xl font-medium leading-none text-ink">4.8 <span className="text-bronze">★</span></div>
            <div className="mt-2">BIRDEYE 202 · YELP 54 · NEXTDOOR</div>
          </div>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-rule-soft md:grid-cols-2">
          {reviews.map((r, i) => (
            <figure key={i} className="flex flex-col gap-6 bg-cream p-8 sm:p-10">
              <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">
                / {r.context}
              </div>
              <blockquote
                className="ps-display text-xl leading-snug tracking-tight text-ink sm:text-2xl"
                dangerouslySetInnerHTML={{ __html: `&ldquo;${r.body}&rdquo;` }}
              />
              <figcaption className="mt-auto flex items-center gap-3 border-t border-rule-soft pt-5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-bronze/15 ps-display font-semibold text-bronze-deep">
                  {r.name === "Anonymous" ? "·" : r.name[0]}
                </span>
                <div>
                  <div className="ps-display text-[15px] font-semibold text-ink">{r.name}</div>
                  <div className="ps-label text-[11px] tracking-[0.05em] text-ink-mute">{r.where}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
