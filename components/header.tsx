export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule-soft bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="Precision Smog & Tune home">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-bone">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2l1.6 3.2 3.6.5-2.6 2.5.6 3.5L12 10.1l-3.2 1.6.6-3.5L6.8 5.7l3.6-.5L12 2z" fill="currentColor" />
            </svg>
          </span>
          <span className="ps-display text-[15px] font-semibold leading-tight text-ink">
            <span className="block">Precision Smog &amp; Tune</span>
            <span className="ps-label block text-[10px] font-medium tracking-[0.16em] text-bronze">STAR · SOUTH SACRAMENTO · FLORIN RD</span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {[
            { href: "#services", label: "Services" },
            { href: "#owner", label: "Owner" },
            { href: "#process", label: "Process" },
            { href: "#reviews", label: "Reviews" },
            { href: "#faq", label: "FAQ" },
            { href: "#visit", label: "Visit" },
          ].map((l) => (
            <a key={l.href} href={l.href} className="ps-label text-[13px] font-medium text-ink-soft transition-colors hover:text-bronze">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="tel:+19164699017"
          className="ps-label inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[13px] font-semibold text-bone hover:bg-bronze"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" fill="currentColor" />
          </svg>
          <span className="tabular-nums">(916) 469-9017</span>
        </a>
      </div>
    </header>
  );
}
