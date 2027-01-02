export function SlotGuideFooter() {
  return (
    <>
      <section
        className="no-print mt-5 rounded-2xl border border-line bg-surface p-5 shadow-sm"
        aria-label="IITGN Timetable Guide"
      >
        <div className="grid gap-5 md:grid-cols-[1fr_1.25fr]">
          <div>
            <h2 className="mb-1.5 text-sm font-bold text-foreground">
              IIT Gandhinagar Timetable &amp; Slot Planner
            </h2>
            <p className="text-xs leading-relaxed text-muted-foreground">
              SlotSync maps official IITGN Semester I and Semester II (2026–27) course
              offerings across the{" "}
              <code className="rounded bg-elevated px-1 py-0.5 font-mono text-[11px]">
                A1–P2
              </code>{" "}
              time-slot matrix (Sem-II: 08:30–18:50 IST with 13:00–14:20 lunch; Sem-I:
              08:30–18:20 IST with 13:00–14:00 lunch), including lecture, tutorial, and
              multi-hour lab venues.
            </p>
            <nav
              aria-label="Resources"
              className="mt-2.5 flex flex-wrap items-center gap-2 text-xs font-medium text-accent"
            >
              <a href="/courses" className="hover:underline">
                Browse Full Course Catalogue
              </a>
              <span aria-hidden="true" className="text-subtle-foreground">
                ·
              </span>
              <a href="/guide" className="hover:underline">
                A1–P2 Slot Matrix &amp; Guide
              </a>
              <span aria-hidden="true" className="text-subtle-foreground">
                ·
              </span>
              <a href="/faq" className="hover:underline">
                FAQ
              </a>
            </nav>
          </div>
          <div>
            <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              How to use
            </h3>
            <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground">
              <li>
                Press{" "}
                <code className="rounded bg-elevated px-1 font-mono text-[11px]">
                  Ctrl K
                </code>{" "}
                or{" "}
                <code className="rounded bg-elevated px-1 font-mono text-[11px]">/</code>{" "}
                to search courses with live clash preview, or click any empty slot cell.
              </li>
              <li>
                Track your{" "}
                <code className="rounded bg-elevated px-1 font-mono text-[11px]">
                  L-T-P-C
                </code>{" "}
                load against IITGN norms (12–20 optimal, 24 max) and resolve section
                clashes in one click.
              </li>
              <li>
                Export directly to Google Calendar / Apple Calendar (
                <code className="rounded bg-elevated px-1 font-mono text-[11px]">.ics</code>
                ), high-res PNG wallpapers, print PDF, or a shareable QR code link.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="no-print mt-5 border-t border-line pt-4 text-center text-xs text-subtle-foreground">
        <nav
          aria-label="Site navigation"
          className="mb-1.5 flex flex-wrap justify-center gap-4"
        >
          <a href="/" className="hover:text-foreground">
            Timetable Planner
          </a>
          <a href="/courses" className="hover:text-foreground">
            Course Catalogue
          </a>
          <a href="/guide" className="hover:text-foreground">
            Timetable Guide
          </a>
          <a href="/faq" className="hover:text-foreground">
            FAQ
          </a>
        </nav>
        <p>
          SlotSync IITGN · IIT Gandhinagar Course Timetable Planner · Slot mapping, LTPC
          credits, and clash detection
        </p>
      </footer>
    </>
  );
}
