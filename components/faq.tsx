"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Are you actually STAR-certified?",
    a: "Yes. Precision Smog &amp; Tune is a STAR-certified Smog Check Station — a designation given by the California Bureau of Automotive Repair to stations that have passed independent audits of their emissions-testing accuracy. STAR stations are the ones the DMV may direct you to for biennial registration renewal, out-of-state vehicle registration, and change-of-ownership transfers. We are licensed by the BAR and have been on Florin Road continuously since 2011.",
  },
  {
    q: "How long does a smog check actually take?",
    a: "Once your vehicle is in the bay, the inspection itself is typically finished in under thirty minutes. The certificate is transmitted electronically to the DMV before you leave, so there&rsquo;s no separate trip to a DMV office unless you need to physically register the car for the first time. If you come in mid-morning on a weekday, you&rsquo;re very likely to be in and out under an hour total.",
  },
  {
    q: "Do you do repair work in addition to smog?",
    a: "Yes — that&rsquo;s the &ldquo;Tune&rdquo; in the shop name. We&rsquo;re a full-service auto repair shop in addition to being a STAR smog station: computer diagnostics, engine work, cooling-system repairs, brake service, A/C and heating service, electrical diagnostics, and routine lube/oil/filter. Foreign and domestic, all makes. Diagnostic is done first; quotes are written before any repair work begins.",
  },
  {
    q: "Will my car pass smog?",
    a: "Bring it in and we&rsquo;ll tell you. If the check-engine light is on, the car will not pass smog — that&rsquo;s a hard rule from the BAR, not something a station can override. If you&rsquo;re unsure why the light is on, the smart sequence is to come in for the diagnostic first, repair whatever&rsquo;s actually wrong, drive a few cycles, and then come back for the inspection. We&rsquo;ll walk you through what your specific vehicle needs.",
  },
  {
    q: "Do I need an appointment?",
    a: "For STAR smog inspections you can generally walk in during business hours. For repair work, a phone call to (916) 469-9017 lets us schedule the bay properly so you&rsquo;re not waiting. Hoan picks up the phone himself most of the time — describe the car, the year, and what you&rsquo;re experiencing, and we&rsquo;ll tell you what to expect.",
  },
  {
    q: "What hours are you open?",
    a: "Monday through Thursday, 8:00 AM to 5:00 PM. Friday 8:00 AM to 4:00 PM. Closed Saturday and Sunday. Same hours we&rsquo;ve kept since opening — predictable, owner-operated, no surprises about when the lights are on.",
  },
  {
    q: "Where are you?",
    a: "8481 Florin Road, in south Sacramento — between Stockton Boulevard and the 99 freeway. Plenty of street access, easy pull-in for trucks and trailers, and the bay door faces the lot so you&rsquo;ll see where to pull up the moment you turn in.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-b border-rule-soft bg-cream-deep">
      <div className="mx-auto max-w-5xl px-5 py-24 sm:px-8 md:py-32">
        <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze">/ Frequently asked</div>
        <h2 className="ps-display mt-5 font-medium leading-[0.98] tracking-tight text-ink"
            style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)" }}>
          Questions, <em className="text-bronze">plainly answered.</em>
        </h2>
        <div className="mt-14 divide-y divide-rule-soft overflow-hidden rounded-3xl bg-cream">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-6 px-7 py-7 text-left transition-colors hover:bg-bone sm:px-10"
                  aria-expanded={isOpen}
                >
                  <span className="ps-display text-lg font-semibold leading-snug text-ink sm:text-xl">
                    {f.q}
                  </span>
                  <span
                    className={`mt-1.5 grid h-8 w-8 flex-none place-items-center rounded-full border border-ink/25 transition-transform duration-200 ${
                      isOpen ? "rotate-45 border-bronze bg-bronze text-bone" : "text-ink"
                    }`}
                    aria-hidden="true"
                  >
                    <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
                      <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                {isOpen && (
                  <div className="px-7 pb-8 sm:px-10">
                    <p
                      className="max-w-3xl text-[15px] leading-[1.7] text-ink-soft"
                      dangerouslySetInnerHTML={{ __html: f.a }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
