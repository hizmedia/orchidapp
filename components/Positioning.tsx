import Reveal from "@/components/Reveal";

const RHYTHM = ["Hero", "Proof", "Platform", "Compliance", "Security", "Demo"];

const PILLARS = [
  {
    num: "01",
    title: "Credible, not futuristic",
    desc: "Buyers are partners and practice managers who answer to the SRA and the LAA. Show the work, the audit trail and the people, not glowing networks and holograms.",
    tag: "Evidence over effects",
  },
  {
    num: "02",
    title: "Calm, not busy",
    desc: "Light pages, generous space, one dark moment. Every screen should feel like it lowers the stress of a 2am police station call, not adds to it.",
    tag: "Less on screen",
  },
  {
    num: "03",
    title: "Precise, not vague",
    desc: "Say exactly what Orchid does and can prove: the case workflow, LAA submissions, a one-click auditor pack. Drop claims that can't be backed up on request.",
    tag: "Say it, prove it",
  },
];

export default function Positioning() {
  return (
    <section id="positioning" className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
      <Reveal>
      <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
        05 &middot; Positioning
      </span>

      <h2 className="mt-4 max-w-3xl font-display text-[clamp(32px,5vw,56px)] font-semibold leading-[1.05] tracking-tight text-foreground">
        Corporate, sleek and easy to use.
      </h2>

      <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-muted">
        Orchid AI sells to criminal defence firms that are careful by profession.
        The brand should look like the safest choice in the room: modern enough to
        signal real AI, restrained enough that a senior partner trusts it with client files.
      </p>
      </Reveal>

      {/* PROMISE PILLS */}
      <div className="mt-5 flex flex-wrap gap-3">
        {["Credible", "Calm", "Precise"].map((label, i) => (
          <Reveal
            key={label}
            delay={i * 60}
            className="flex items-center gap-3 rounded-full border border-border bg-secondary px-4 py-2"
          >
            <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary font-sans text-[10px] font-bold text-on-dark">
              {i + 1}
            </span>
            <span className="font-sans text-xs font-bold uppercase tracking-[0.08em] text-foreground">
              {label}
            </span>
          </Reveal>
        ))}
      </div>

      {/* PILLAR CARDS */}
      <div className="mt-10 grid gap-4 min-[900px]:grid-cols-3">
        {PILLARS.map(({ num, title, desc, tag }, i) => (
          <Reveal
            key={num}
            delay={i * 90}
            className="flex min-h-[220px] flex-col gap-3 rounded-2xl border border-border bg-secondary p-6"
          >
            <div className="font-sans text-[11px] tracking-[0.18em] text-muted">
              {num} / 03
            </div>
            <h3 className="font-display text-xl font-semibold leading-snug text-foreground">
              {title}
            </h3>
            <p className="font-sans text-sm leading-relaxed text-foreground">
              {desc}
            </p>
            <div className="mt-auto font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-accent">
              {tag}
            </div>
          </Reveal>
        ))}
      </div>

      {/* SECTION RHYTHM */}
      <Reveal className="mt-6 rounded-2xl border border-border bg-secondary px-6 py-6">
        <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-accent">
          One dark moment per page
        </p>
        <p className="max-w-2xl font-sans text-sm leading-relaxed text-foreground">
          Pages stay light, cream handing off to white, section after section.
          Pick exactly one section, usually compliance, to flip to navy. Never
          stack two dark sections, and never let the whole page go dark: today
          the site opens on a dark purple hero and stays dark, which hides the
          gold button. The footer is always navy, a constant, not a choice.
        </p>
        <div className="mt-5 flex gap-2">
          {RHYTHM.map((label, i) => (
            <div key={label} className="flex-1">
              <div
                className={`rhythm-bar h-10 origin-left rounded-lg ${
                  i === 3
                    ? "bg-primary"
                    : "border border-border bg-background"
                }`}
                style={{ transitionDelay: `${300 + i * 60}ms` }}
              />
              <p className="mt-2 text-center font-sans text-[10px] uppercase tracking-[0.08em] text-muted">
                {label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
      </div>
    </section>
  );
}
