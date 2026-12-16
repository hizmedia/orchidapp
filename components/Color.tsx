import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import ColorSwatch from "@/components/ColorSwatch";

const DOS = [
  "Use gold only for the one action you want taken: book a demonstration, accept, save.",
  "Let white and cream carry most of the page, with navy text on top.",
  "Use orchid for small highlights: a link, a selected tab, an eyebrow label.",
];

const DONTS = [
  "Don't run gold into purple or navy in a gradient: the button loses its edge.",
  "Don't put white text on gold (2.2:1). Navy on gold reads at 8.1:1.",
  "Don't stack dark sections or add glows and haze: one navy moment per page is enough.",
];

const SWATCHES = [
  {
    role: "Primary",
    name: "Orchid Navy",
    hex: "#0B1837",
    desc: "Headlines, body copy, the footer and the one dark band per page.",
  },
  {
    role: "Secondary",
    name: "Lilac Cream",
    hex: "#F3EDF6",
    desc: "Section backgrounds and cards. Light, calm and unmistakably Orchid.",
    border: true,
  },
  {
    role: "Accent",
    name: "Deep Orchid",
    hex: "#6B4F8A",
    desc: "Links, labels and the detail worth noticing. 6.4:1 on cream.",
  },
  {
    role: "Accent",
    name: "Soft Orchid",
    hex: "#CDB5DE",
    desc: "Dividers, chips and accent text on navy. Never body text on light.",
    border: true,
  },
  {
    role: "CTA",
    name: "Justice Gold",
    hex: "#D1AC5B",
    desc: "The main call to action only, always with navy text.",
  },
];

export default function Color() {
  return (
    <section id="color" className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
      <Reveal>
      <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
        03 &middot; Colour
      </span>

      <h2 className="mt-4 font-display text-[clamp(32px,5vw,56px)] font-semibold tracking-tight text-foreground">
        Navy for trust, orchid for character, gold for the ask.
      </h2>

      <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-muted">
        The same colours Orchid already owns, used with more restraint. Pages stay
        light and readable, navy carries the words, orchid adds the detail, and
        gold appears once, on the button that matters. The current site runs all
        three together in gradients and glows; here each has one job.
      </p>
      </Reveal>

      {/* SWATCHES */}
      <div className="mt-10 grid gap-4 min-[700px]:grid-cols-2 min-[1000px]:grid-cols-5">
        {SWATCHES.map(({ role, name, hex, desc, border }, i) => (
          <Reveal
            key={hex}
            delay={i * 70}
            className="overflow-hidden rounded-2xl border border-border bg-secondary"
          >
            <ColorSwatch role={role} name={name} hex={hex} desc={desc} border={border} />
          </Reveal>
        ))}
      </div>

      {/* CTA DEMO */}
      <Reveal className="mt-6 flex flex-wrap items-center gap-6 rounded-2xl border border-border bg-secondary px-6 py-6">
        <Button variant="gold">
          Book a demonstration
          <span aria-hidden>&rarr;</span>
        </Button>
        <p className="font-sans text-sm leading-relaxed text-muted">
          Solid gold, navy text, no gradient. On the current site the same button
          fades from navy into gold, so its left edge disappears into the page.
        </p>
      </Reveal>

      {/* USAGE HIERARCHY */}
      <Reveal className="mt-6 rounded-2xl border border-border bg-secondary px-6 py-6">
        <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-accent">
          How to split the palette
        </p>
        <div className="grid gap-5 font-sans text-sm leading-relaxed text-foreground min-[700px]:grid-cols-4">
          <div>
            <span className="mb-1 block font-bold text-foreground">
              Navy, the voice
            </span>
            Headlines, body text, the footer and one dark band per page. It
            says &quot;serious software&quot; without saying it.
          </div>
          <div>
            <span className="mb-1 block font-bold text-foreground">
              Orchid, the detail
            </span>
            Deep orchid for links and labels on light, soft orchid on navy.
            Spend it sparingly so it keeps its weight.
          </div>
          <div>
            <span className="mb-1 block font-bold text-foreground">
              Gold, the ask
            </span>
            The main call to action only: book a demonstration, accept, save.
            Gold means go. Nothing else on the page is gold.
          </div>
          <div>
            <span className="mb-1 block font-bold text-foreground">
              Cream, the room
            </span>
            Not filler. It is the space that lets navy, orchid and gold read
            clearly, and what makes the product feel calm. Protect it.
          </div>
        </div>
      </Reveal>

      {/* DO / DON'T */}
      <div className="mt-6 grid gap-4 min-[700px]:grid-cols-2">
        <Reveal className="rounded-2xl border border-border p-8">
          <p className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-accent">
            Do
          </p>
          <ul className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-foreground">
            {DOS.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="rounded-2xl border border-border p-8">
          <p className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-foreground">
            Don&apos;t
          </p>
          <ul className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-foreground">
            {DONTS.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-foreground" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      </div>
    </section>
  );
}
