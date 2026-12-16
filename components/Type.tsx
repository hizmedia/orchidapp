import Reveal from "@/components/Reveal";

const SCALE: [string, string, string, string][] = [
  [
    "Display",
    "56 / 1.0",
    "Orchid AI",
    "font-display text-[clamp(34px,6vw,64px)] font-semibold leading-none tracking-tight",
  ],
  [
    "H1",
    "40 / 1.05",
    "Run every case with confidence",
    "font-display text-[clamp(26px,4vw,40px)] font-semibold leading-tight tracking-tight",
  ],
  [
    "H2",
    "28 / 1.15",
    "Police station to Crown Court",
    "font-display text-[clamp(20px,3vw,28px)] font-semibold leading-snug",
  ],
  [
    "Body",
    "16 / 1.6",
    "Every matter, deadline and claim in one place, with AI that drafts and a solicitor who approves.",
    "font-sans text-base leading-relaxed",
  ],
  [
    "Caption",
    "11 / 1.4",
    "SQM & Lexcel ready",
    "font-sans text-[11px] font-bold uppercase tracking-[0.2em]",
  ],
];

export default function Type() {
  return (
    <section id="type" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
      <Reveal>
      <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
        04 &middot; Type
      </span>

      <h2 className="mt-4 font-display text-[clamp(32px,5vw,56px)] font-semibold tracking-tight text-foreground">
        Two faces, one voice.
      </h2>

      <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-muted">
        Host Grotesk carries the headlines, the same face as the Orchid AI wordmark:
        modern, precise and set tight. Inter handles everything else, built for
        screens and clear in dense tables, forms and case notes.
      </p>
      </Reveal>

      {/* SPECIMENS */}
      <div className="mt-10 grid gap-4 min-[800px]:grid-cols-2">
        <Reveal className="rounded-2xl border border-border bg-background p-6">
          <div className="flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.16em] text-muted">
            <span>Host Grotesk &middot; Display</span>
            <span>600</span>
          </div>
          <div className="mt-6 font-display text-[clamp(36px,7vw,60px)] font-semibold leading-[0.95] tracking-tight text-foreground">
            Smarter workflows.
            <br />
            Faster justice.
          </div>
          <div className="mt-6 border-t border-dashed border-border pt-4">
            <div className="font-sans text-[11px] uppercase tracking-[0.14em] text-muted">
              Headlines &middot; 28 to 88px
            </div>
            <div className="mt-3 font-display text-sm tracking-[0.02em] text-foreground">
              ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="rounded-2xl border border-border bg-background p-6">
          <div className="flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.16em] text-muted">
            <span>Inter &middot; Body &amp; UI</span>
            <span>400 / 600</span>
          </div>
          <div className="mt-6 font-sans text-[clamp(24px,5vw,40px)] font-semibold leading-tight tracking-[-0.01em] text-foreground">
            Clear at 13px, in a custody suite.
          </div>
          <div className="mt-6 border-t border-dashed border-border pt-4">
            <div className="font-sans text-[11px] uppercase tracking-[0.14em] text-muted">
              Body &middot; buttons &middot; forms &middot; 13 to 18px
            </div>
            <div className="mt-3 font-sans text-sm tracking-[0.02em] text-foreground">
              The quick brown fox jumps over the lazy dog 0123456789
            </div>
          </div>
        </Reveal>
      </div>

      {/* SCALE TABLE */}
      <Reveal className="mt-6 overflow-hidden rounded-2xl border border-border bg-background">
        {SCALE.map(([label, size, sample, cls]) => (
          <div
            key={label}
            className="grid border-b border-border last:border-b-0 min-[800px]:grid-cols-[220px_1fr]"
          >
            <div className="flex items-center gap-6 border-b border-border bg-secondary px-6 py-5 min-[800px]:border-b-0 min-[800px]:border-r">
              <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-muted">
                {label}
              </span>
              <span className="font-sans text-[11px] tracking-[0.06em] text-foreground">
                {size}
              </span>
            </div>
            <div className={`px-6 py-5 text-foreground sm:px-8 ${cls}`}>
              {sample}
            </div>
          </div>
        ))}
      </Reveal>

      {/* SIGNATURE ACCENT */}
      <Reveal delay={100} className="mt-6 rounded-2xl border border-border bg-background p-6">
        <div className="flex items-center justify-between font-sans text-[11px] uppercase tracking-[0.16em] text-muted">
          <span>Instrument Serif Italic &middot; Editorial accent</span>
          <span>400</span>
        </div>
        <div className="mt-6 font-script text-[clamp(32px,6vw,52px)] italic text-accent">
          Built for criminal defence
        </div>
        <div className="mt-6 border-t border-dashed border-border pt-4">
          <p className="font-sans text-sm leading-relaxed text-muted">
            One serif line, in italic, for a moment of gravitas: a pull quote, a
            section kicker, the tagline. It replaces the word-by-word animated
            headings on the current site. Use it once per section at most, never
            for body text, buttons or anything inside the app.
          </p>
        </div>
      </Reveal>
      </div>
    </section>
  );
}
