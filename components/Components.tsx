import Image from "next/image";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import Link from "next/link";
import DeviceFrame from "@/components/DeviceFrame";
import AppPrototype, { AppIcon } from "@/components/AppPrototype";
import { APP } from "@/lib/app-demo";

function Panel({
  title,
  contentClassName = "flex flex-wrap items-center gap-4 p-6",
  children,
}: {
  title: string;
  contentClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background">
      <div className="border-b border-border bg-secondary px-6 py-3 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
        {title}
      </div>
      <div className={contentClassName}>{children}</div>
    </div>
  );
}

function ScalesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3v18M7 21h10M5 7h14M12 5l-7 2M12 5l7 2" />
      <path d="M5 7l-3 6a3 3 0 0 0 6 0L5 7ZM19 7l-3 6a3 3 0 0 0 6 0l-3-6Z" />
    </svg>
  );
}

function ShieldIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3Z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function DocumentIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8l-5-5Z" />
      <path d="M14 3v5h5M8.5 13h7M8.5 16.5h5" />
    </svg>
  );
}

function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

function MicIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
    </svg>
  );
}

function StarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.5l2.9 6.1 6.6.7-4.9 4.5 1.3 6.6L12 16.9 6.1 20.4l1.3-6.6-4.9-4.5 6.6-.7L12 2.5Z" />
    </svg>
  );
}

const ICON_SET = [ScalesIcon, ShieldIcon, DocumentIcon, ClockIcon, MicIcon];

const SERVICE_CARDS = [
  {
    category: "Case workflow",
    title: "Police station to Crown Court",
    price: "Every stage, one record",
    image: "/orchid/platform-workflow.jpg",
    alt: "Case files and a workflow timeline on a solicitor's desk",
    Icon: ScalesIcon,
  },
  {
    category: "Client care",
    title: "CRM & communications",
    price: "Calls, texts and letters",
    image: "/orchid/platform-crm.jpg",
    alt: "A phone showing client messages beside a case file",
    Icon: DocumentIcon,
  },
  {
    category: "Voice",
    title: "Dictation to draft",
    price: "Solicitor approves",
    image: "/orchid/platform-dictation.jpg",
    alt: "A microphone on a desk in a law office",
    Icon: MicIcon,
  },
];

export default function Components() {
  return (
    <section id="components" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
        <Reveal>
        <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
          06 &middot; Components
        </span>

        <h2 className="mt-4 font-display text-[clamp(32px,5vw,56px)] font-semibold tracking-tight text-foreground">
          The building blocks.
        </h2>

        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-muted">
          A small set of reusable pieces so buttons, tags and cards look the same
          on the website, in the platform and in the app.
        </p>
        </Reveal>

        {/* BUTTONS */}
        <Reveal className="mt-10">
          <Panel title="Buttons">
            <Button variant="gold">Book a demonstration</Button>
            <Button variant="primary">See the platform</Button>
            <Button variant="outline">Security &amp; compliance</Button>
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            Gold, with navy text, is for the one action that matters on the page.
            Navy is for everything else that needs a solid button. The outline
            style is for a lower-priority second option next to it.
          </p>
        </Reveal>

        {/* TAGS */}
        <Reveal className="mt-6">
          <Panel title="Tags">
            {["Legal aid", "Private", "Police station", "Crown Court"].map((tag) => (
              <button
                key={tag}
                type="button"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-[0.06em] text-foreground transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-on-dark hover:shadow-[0_10px_20px_-10px_rgba(11,24,55,0.5)] active:translate-y-0"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent transition-colors duration-300 group-hover:bg-on-dark" />
                {tag}
              </button>
            ))}
            <button
              type="button"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold/60 bg-gold/15 px-4 py-1.5 font-sans text-xs font-bold uppercase tracking-[0.06em] text-foreground transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-primary hover:shadow-[0_10px_20px_-10px_rgba(209,172,91,0.6)] active:translate-y-0"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold transition-colors duration-300 group-hover:bg-primary" />
              Deadline today
            </button>
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            Used to label work types and filter case lists. Keep them navy and
            cream; the gold tag is reserved for the one thing that needs attention now.
          </p>
        </Reveal>

        {/* CARD */}
        <Reveal className="mt-6">
          <Panel
            title="Feature Card"
            contentClassName="grid gap-4 p-6 min-[700px]:grid-cols-3"
          >
            {SERVICE_CARDS.map(({ category, title, price, image, alt, Icon }) => (
              <TiltCard
                key={title}
                className="group overflow-hidden rounded-2xl border border-on-dark/10 bg-primary"
              >
                {/* IMAGE */}
                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={image}
                    alt={alt}
                    fill
                    sizes="(min-width: 700px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* WATERMARK */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -bottom-7 -right-2 select-none font-display text-[120px] font-bold leading-none text-on-dark/[0.07]"
                >
                  O
                </span>

                <div className="relative z-10 p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-on-dark/50">
                        {category}
                      </p>
                      <p className="font-display text-lg font-semibold text-on-dark">
                        {title}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-sans text-sm font-bold text-on-dark">
                      {price}
                    </span>
                    <Button variant="outlineLight" size="sm">
                      Explore
                    </Button>
                  </div>
                </div>
              </TiltCard>
            ))}
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            A navy card with a faint watermark, an icon for the area, a real
            photo of legal work (not a hologram), one plain line on what it does,
            and a quiet button. Gold stays on the page&apos;s main action.
          </p>
        </Reveal>

        {/* TESTIMONIAL */}
        <Reveal className="mt-6">
          <Panel title="Testimonial" contentClassName="p-6 sm:p-8">
            <div className="mx-auto max-w-xl">
              <div className="flex gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon
                    key={i}
                    className="star-pop h-4 w-4"
                    style={{ animationDelay: `${300 + i * 90}ms` }}
                  />
                ))}
              </div>
              <p className="mt-4 font-display text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                &quot;Your first named client quote goes here, in the firm&apos;s own
                words, once they have agreed to it.&quot;
              </p>
              <p className="mt-4 font-sans text-xs font-bold uppercase tracking-[0.14em] text-muted">
                Name &middot; Role &middot; Firm (sample layout)
              </p>
            </div>
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            One real, named quote beats a strip of six logos. Solicitors check:
            use a firm&apos;s name or logo only with written permission, and only
            once they are a live client.
          </p>
        </Reveal>

        {/* ICONS */}
        <Reveal className="mt-6">
          <Panel title="Icons" contentClassName="flex flex-wrap gap-4 p-6">
            {ICON_SET.map((Icon, i) => (
              <span
                key={i}
                className="icon-wiggle flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-accent"
              >
                <Icon className="h-5 w-5" />
              </span>
            ))}
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            One line, rounded ends, no fill. Every icon sits in the same
            gold-tinted circle, whether it labels a feature, a case stage or a
            setting.
          </p>
        </Reveal>

        {/* BACKGROUNDS */}
        <Reveal className="mt-6">
          <Panel
            title="Backgrounds"
            contentClassName="grid gap-4 p-6 min-[600px]:grid-cols-2 min-[900px]:grid-cols-5"
          >
            <div
              className="flex h-40 flex-col justify-end rounded-2xl border p-4 transition-transform duration-300 ease-out hover:-translate-y-1"
              style={{ backgroundColor: "#faf8fc", borderColor: "#e4dfea" }}
            >
              <p className="font-sans text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "#56647d" }}>
                Cream
              </p>
            </div>
            <div
              className="bg-mesh-cream flex h-40 flex-col justify-end rounded-2xl border p-4 transition-transform duration-300 ease-out hover:-translate-y-1"
              style={{ borderColor: "#e4dfea" }}
            >
              <p className="font-sans text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "#56647d" }}>
                Lilac mesh
              </p>
            </div>
            <div
              className="bg-mesh-blush flex h-40 flex-col justify-end rounded-2xl border p-4 transition-transform duration-300 ease-out hover:-translate-y-1"
              style={{ borderColor: "#e4dfea" }}
            >
              <p className="font-sans text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "#6b4f8a" }}>
                Orchid wash
              </p>
            </div>
            <div
              className="flex h-40 flex-col justify-end rounded-2xl border p-4 transition-transform duration-300 ease-out hover:-translate-y-1"
              style={{ backgroundColor: "#0b1837", borderColor: "rgba(250,248,252,0.1)" }}
            >
              <p className="font-sans text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "rgba(250,248,252,0.7)" }}>
                Plain navy
              </p>
            </div>
            <div
              className="gold-glitter flex h-40 flex-col justify-end overflow-hidden rounded-2xl border p-4 transition-transform duration-300 ease-out hover:-translate-y-1"
              style={{ backgroundColor: "#0b1837", borderColor: "rgba(250,248,252,0.1)" }}
            >
              <p className="relative z-10 font-sans text-xs font-bold uppercase tracking-[0.14em]" style={{ color: "rgba(250,248,252,0.7)" }}>
                Navy, gold edge
              </p>
            </div>
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            Five backgrounds to build with: cream, a lilac mesh and an orchid
            wash for most sections, then plain navy, or navy with a faint gold
            edge, for the one dark band on a page. No network lines, no neon,
            no purple haze behind text.
          </p>
        </Reveal>

        {/* APP IDENTITY */}
        <Reveal className="mt-6">
          <Panel title="App identity" contentClassName="grid gap-6 p-6 min-[1000px]:grid-cols-[1.1fr_.9fr]">
            <div className="grid gap-4 min-[600px]:grid-cols-2">
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-[#eef0f4] p-6">
                <AppIcon app={APP} size={108} />
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#56647d]">Store size</p>
              </div>
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-[linear-gradient(160deg,#1a3566,#060f24)] p-6">
                <div className="grid grid-cols-4 gap-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      {i === 1 ? <AppIcon app={APP} size={52} /> : <span className="block h-[52px] w-[52px] rounded-[12px] bg-white/15" />}
                      <span className="text-[9px] text-white/80">{i === 1 ? APP.name : "App"}</span>
                    </div>
                  ))}
                </div>
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">Home screen, dark wallpaper</p>
              </div>
              <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-[linear-gradient(160deg,#f3edf6,#dfe6f2)] p-6 min-[600px]:col-span-2">
                <div className="grid grid-cols-4 gap-4">
                  {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                      {i === 2 ? <AppIcon app={APP} size={52} /> : <span className="block h-[52px] w-[52px] rounded-[12px] bg-[#0b1837]/10" />}
                      <span className="text-[9px] text-[#0b1837]/80">{i === 2 ? APP.name : "App"}</span>
                    </div>
                  ))}
                </div>
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#56647d]">Home screen, light wallpaper</p>
              </div>
              <p className="font-sans text-sm leading-relaxed text-muted min-[600px]:col-span-2">
                The mark on navy, no text and no transparency (iOS fills transparent corners with black).
                It reads at 52 pixels on both wallpapers. Name under the icon: <b className="text-foreground">{APP.name}</b>.
              </p>
            </div>
            <div className="flex flex-wrap items-start justify-center gap-6">
              <DeviceFrame platform="ios" scale={0.42} label="Splash screen" dark>
                <div className="flex h-full flex-col items-center justify-center gap-4 bg-[#0b1837]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/orchid/orchid-symbol.png" alt="" width={150} height={150} />
                  <p className="font-display text-[26px] font-semibold tracking-[-0.02em] text-white">Orchid Field</p>
                </div>
              </DeviceFrame>
              <DeviceFrame platform="android" scale={0.42} label="Android tab bar">
                <AppPrototype app={APP} platform="android" locked={false} interactive={false} />
              </DeviceFrame>
            </div>
          </Panel>
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
            The splash screen is the mark on navy, nothing else. Inside the app, iPhone and Android each
            keep their own conventions (large titles and a bottom tab bar on iPhone, a top bar and pill
            navigation on Android) in Orchid&apos;s colours.
          </p>
        </Reveal>

        {/* YOUR APP */}
        <Reveal className="mt-6">
          <Panel title="Your App" contentClassName="grid gap-4 p-6 min-[700px]:grid-cols-2">
            <Link href="/app" className="group rounded-2xl border border-border bg-secondary p-6 transition-colors hover:border-accent">
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-accent">Clickable demo</p>
              <p className="mt-2 font-display text-2xl font-semibold text-foreground">Orchid Field on iPhone and Android &rarr;</p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-muted">Unlock it, take a referral, run an attendance offline, record legal aid time.</p>
            </Link>
            <Link href="/app/store" className="group rounded-2xl border border-border bg-secondary p-6 transition-colors hover:border-accent">
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-accent">Store listings</p>
              <p className="mt-2 font-display text-2xl font-semibold text-foreground">In the App Store and Google Play &rarr;</p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-muted">How it looks to firms, with the listing copy and privacy answers to approve.</p>
            </Link>
          </Panel>
        </Reveal>
      </div>
    </section>
  );
}
