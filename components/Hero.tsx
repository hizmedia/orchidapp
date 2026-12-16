import Image from "next/image";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";

const HEADLINE_WORDS = "Orchid AI".split(" ");

export default function Hero() {
  let letterIndex = 0;
  return (
    <section className="relative overflow-hidden bg-background">
      <div
        className="drift-orb -left-16 top-10 h-64 w-64 bg-silver/30"
        aria-hidden
      />
      <div
        className="drift-orb -right-10 top-1/2 h-80 w-80 bg-gold/10"
        style={{ animationDelay: "-6s" }}
        aria-hidden
      />
      <div className="mx-auto max-w-[1400px] px-6 py-14 sm:px-10 sm:py-20">
      {/* META ROW */}
      <div className="mb-10 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-y border-border py-3 font-sans text-[11px] uppercase tracking-[0.14em] text-muted">
        <span>
          <b className="mr-1.5 font-bold text-foreground">Product</b>
          Case management, CRM &amp; compliance
        </span>
        <span>
          <b className="mr-1.5 font-bold text-foreground">Market</b>
          UK criminal defence firms
        </span>
        <span>
          <b className="mr-1.5 font-bold text-foreground">Founder</b>
          Saleema Mahmood
        </span>
        <span className="ml-auto max-[640px]:hidden">
          <b className="mr-1.5 font-bold text-foreground">Status</b>
          Live since September 2026
        </span>
      </div>

      {/* HERO GRID */}
      <div className="grid items-end gap-10 min-[900px]:grid-cols-[1.4fr_.6fr]">
        {/* LEFT */}
        <Reveal>
          <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
            Brand Guide
          </span>

          <h1 className="relative mt-4 font-display text-[clamp(44px,8vw,104px)] font-semibold leading-[0.95] tracking-[-0.03em] text-foreground">
            {HEADLINE_WORDS.map((word, wi) => (
              <span key={wi} className="inline-block whitespace-nowrap">
                {word.split("").map((ch, ci) => {
                  const delay = letterIndex * 32;
                  letterIndex += 1;
                  return (
                    <span key={ci} className="letter" style={{ animationDelay: `${delay}ms` }}>
                      {ch}
                    </span>
                  );
                })}
                {wi < HEADLINE_WORDS.length - 1 ? " " : ""}
              </span>
            ))}
            <span className="shimmer-sweep" aria-hidden />
          </h1>

          <p className="mt-3 font-script text-[clamp(24px,3vw,34px)] italic text-accent">
            Smarter workflows. Faster justice.
          </p>

          <p className="mt-6 max-w-[620px] font-sans text-[clamp(15px,1.6vw,18px)] leading-relaxed text-foreground">
            This guide sets out how Orchid AI looks, sounds and behaves, on the website,
            in the platform and in the new app for police station reps. It keeps
            Orchid&apos;s own navy, orchid and gold, and uses them with the calm, light
            restraint that partners and practice managers expect from software they
            trust with client files.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#color" variant="primary">
              View the Palette
            </Button>
            <Button href="#logo" variant="outline">
              See the Logo
            </Button>
          </div>
        </Reveal>

        {/* RIGHT CARD */}
        <Reveal delay={150}>
        <TiltCard className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-primary px-7 py-8 shadow-[0_18px_40px_rgba(11,24,55,0.25)] max-[900px]:min-h-0">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_75%_15%,rgba(155,127,184,0.28),transparent_60%)]" />

          {/* TOP */}
          <div className="relative z-[1] flex items-center justify-between font-sans text-[10px] uppercase tracking-[0.2em] text-on-dark/60">
            <span className="flex items-center">
              <span className="mr-2 inline-block h-[6px] w-[6px] rounded-full bg-gold" />
              Brand System
            </span>
            <span>v2.0</span>
          </div>

          {/* CENTER */}
          <div className="relative z-[1] flex flex-col items-center gap-4 py-8">
            <Image
              src="/orchid/orchid-symbol.png"
              alt="Orchid AI mark: Lady Justice over an orchid"
              width={180}
              height={180}
              className="h-auto w-40"
            />
            <span className="font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-on-dark/60">
              The Mark
            </span>
          </div>

          {/* BOTTOM */}
          <div className="relative z-[1] grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-on-dark/10">
            <div className="bg-primary/40 p-3">
              <div className="mb-1 font-sans text-[9px] uppercase tracking-[0.16em] text-on-dark/50">
                Primary
              </div>
              <div className="font-display text-sm font-semibold text-on-dark">
                #0B1837
              </div>
            </div>
            <div className="bg-primary/40 p-3">
              <div className="mb-1 font-sans text-[9px] uppercase tracking-[0.16em] text-on-dark/50">
                Action
              </div>
              <div className="font-display text-sm font-semibold text-gold">
                #D1AC5B
              </div>
            </div>
            <div className="bg-primary/40 p-3">
              <div className="mb-1 font-sans text-[9px] uppercase tracking-[0.16em] text-on-dark/50">
                Display
              </div>
              <div className="font-display text-sm font-semibold text-on-dark">
                Host Grotesk
              </div>
            </div>
          </div>
        </TiltCard>
        </Reveal>
      </div>
      </div>
    </section>
  );
}
