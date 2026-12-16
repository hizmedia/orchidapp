import Image from "next/image";
import Reveal from "@/components/Reveal";

const DOS = [
  "Use the full-colour lockup on white or cream, and the mark with a white wordmark on navy.",
  "Keep clear space around it at least equal to the height of the \"O\" in Orchid.",
  "Use the mark alone (Lady Justice over the orchid) for the app icon, favicon and small spaces.",
];

const DONTS = [
  "Don't add glows, gradients or neon outlines to the mark: it is already detailed.",
  "Don't set the navy wordmark on navy or purple: it disappears.",
  "Don't place it over network-line or hologram imagery, which makes it read as generic AI.",
];

export default function Logo() {
  return (
    <section id="logo" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
      <Reveal>
      <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
        02 &middot; Logo
      </span>

      <h2 className="mt-4 font-display text-[clamp(32px,5vw,56px)] font-semibold tracking-tight text-foreground">
        The logo
      </h2>

      <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-muted">
        The Orchid AI logo stays as it is: Lady Justice in gold, set over a lilac orchid,
        with the navy wordmark. It already carries the brand&apos;s two ideas, justice and
        care. This page shows how to use it so it looks as considered as the work it supports.
      </p>
      </Reveal>

      {/* PRIMARY SHOWCASE */}
      <Reveal
        delay={100}
        className="mt-10 flex items-center justify-center rounded-3xl border px-10 py-20"
        style={{ backgroundColor: "#ffffff", borderColor: "#e4dfea" }}
      >
        <Image
          src="/orchid/orchid-logo.png"
          alt="Orchid AI logo with the tagline Smarter Workflows. Faster Justice."
          width={1200}
          height={644}
          className="h-auto w-72 sm:w-[420px]"
        />
      </Reveal>

      {/* OFFICIAL MARK, AS SUPPLIED */}
      <Reveal delay={150} className="mt-6 flex flex-col items-center gap-6 rounded-2xl border border-border bg-background p-8 sm:flex-row">
        <Image
          src="/app-icon.png"
          alt="Orchid AI app icon: the mark on navy"
          width={480}
          height={480}
          className="h-32 w-32 flex-shrink-0 rounded-[28px] border border-border object-cover shadow-sm sm:h-40 sm:w-40"
        />
        <div>
          <p className="font-sans text-sm font-bold uppercase tracking-[0.14em] text-accent">
            The mark on its own
          </p>
          <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-muted">
            Lady Justice over the orchid, without the wordmark or tagline. It is the app icon, the favicon and the avatar on LinkedIn. On navy it reads clearly down to 60 pixels, so the app icon needs no extra text.
          </p>
        </div>
      </Reveal>

      {/* BACKGROUNDS */}
      <div className="mt-6 grid gap-4 min-[700px]:grid-cols-2">
        <Reveal
          className="rounded-2xl border p-8"
          style={{ backgroundColor: "#faf8fc", borderColor: "#e4dfea" }}
        >
          <div className="flex items-center justify-center py-8">
            <Image
              src="/orchid/orchid-logo.png"
              alt="Orchid AI logo on a light background"
              width={1200}
              height={644}
              className="h-auto w-52"
            />
          </div>
          <p className="mt-4 text-center font-sans text-sm font-bold" style={{ color: "#0b1837" }}>
            First choice: white and cream backgrounds
          </p>
        </Reveal>
        <Reveal delay={100} className="rounded-2xl border border-border bg-primary p-8">
          <div className="flex items-center justify-center gap-3 py-8">
            <Image
              src="/orchid/orchid-symbol.png"
              alt="Orchid AI mark on navy"
              width={80}
              height={80}
              className="h-20 w-20"
            />
            <span className="font-display text-4xl font-semibold tracking-[-0.03em] text-on-dark">Orchid AI</span>
          </div>
          <p className="mt-4 text-center font-display text-sm font-bold text-on-dark">
            On navy: the mark with a white wordmark
          </p>
        </Reveal>
      </div>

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
