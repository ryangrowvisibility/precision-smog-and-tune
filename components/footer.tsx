export function Footer() {
  return (
    <footer className="border-t border-rule-soft bg-cream-deep">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-bone">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2l1.6 3.2 3.6.5-2.6 2.5.6 3.5L12 10.1l-3.2 1.6.6-3.5L6.8 5.7l3.6-.5L12 2z" fill="currentColor" />
                </svg>
              </span>
              <div className="ps-display text-base font-semibold leading-tight text-ink">
                <div>Precision Smog &amp; Tune</div>
                <div className="ps-label text-[10px] font-medium tracking-[0.18em] text-bronze">STAR · SOUTH SACRAMENTO</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-soft">
              STAR-certified smog inspection station and full-service auto repair shop on Florin Road. Owned and operated by Hoan Pham since 2011.
            </p>
          </div>
          <div>
            <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">/ Contact</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href="tel:+19164699017" className="text-ink hover:text-bronze tabular-nums">(916) 469-9017</a></li>
              <li className="text-ink-soft">Hoan Pham · owner-operator</li>
              <li className="text-ink-soft">8481 Florin Rd<br />Sacramento, CA 95828</li>
            </ul>
          </div>
          <div>
            <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">/ Hours</div>
            <ul className="ps-label mt-3 space-y-1.5 text-sm text-ink-soft tabular-nums tracking-[0.04em]">
              <li>Mon – Thu &nbsp; 8:00 – 17:00</li>
              <li>Fri &nbsp; 8:00 – 16:00</li>
              <li>Sat – Sun &nbsp; <span className="text-bronze">Closed</span></li>
            </ul>
          </div>
          <div>
            <div className="ps-label text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze">/ Find us</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://www.facebook.com/p/Precision-Smog-Tune-Inc-100054434262885/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink hover:text-bronze"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=8481+Florin+Rd+Sacramento+CA+95828"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink hover:text-bronze"
                >
                  Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-rule-soft pt-6 text-xs text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Precision Smog &amp; Tune · 8481 Florin Rd, Sacramento, CA</div>
          <div className="ps-label tracking-[0.15em]">STAR-CERTIFIED · OWNER-OPERATED · SINCE 2011</div>
        </div>
      </div>
    </footer>
  );
}
