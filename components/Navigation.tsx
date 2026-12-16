"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";

const LINKS = ["Security", "FAQ", "About", "Contact"];

function ScalesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3v18M7 21h10M5 7h14" />
      <path d="M5 7l-3 6a3 3 0 0 0 6 0L5 7ZM19 7l-3 6a3 3 0 0 0 6 0l-3-6Z" />
    </svg>
  );
}

function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14.6c1.7.6 2.7 2.3 3 4.9" />
    </svg>
  );
}

function SparkIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8L12 3.5Z" />
      <path d="M18.5 16v4M16.5 18h4" />
    </svg>
  );
}

function PoundIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M16.5 6.5A4 4 0 0 0 9 8.5V19M6.5 13h7M6.5 19h11" />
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

function BadgeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5" />
    </svg>
  );
}

function PinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 21s-6.5-6.2-6.5-11A6.5 6.5 0 0 1 18.5 10c0 4.8-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

function FileIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8l-5-5Z" />
      <path d="M14 3v5h5M8.5 13h7M8.5 16.5h5" />
    </svg>
  );
}

function GridIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </svg>
  );
}

const PLATFORM_ITEMS = [
  { name: "Case workflow", Icon: ScalesIcon },
  { name: "CRM & comms", Icon: UsersIcon },
  { name: "AI drafting", Icon: SparkIcon },
  { name: "Billing & LAA", Icon: PoundIcon },
];

const TRUST_ITEMS = [
  { name: "Security", Icon: ShieldIcon },
  { name: "SQM & Lexcel", Icon: BadgeIcon },
  { name: "UK hosting", Icon: PinIcon },
  { name: "Auditor pack", Icon: FileIcon },
];

type DropdownKey = "platform" | "trust";

const MENUS: Record<DropdownKey, { label: string; items: { name: string; Icon: React.ComponentType<React.SVGProps<SVGSVGElement>> }[] }> = {
  platform: { label: "Platform", items: PLATFORM_ITEMS },
  trust: { label: "Trust", items: TRUST_ITEMS },
};

function MiniCard({
  name,
  Icon,
  featured = false,
}: {
  name: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  featured?: boolean;
}) {
  return (
    <a
      href="#"
      className={`group relative w-36 shrink-0 overflow-hidden rounded-xl border p-4 text-center transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg ${
        featured ? "border-gold/40 bg-gold/10" : "border-on-dark/10 bg-primary"
      }`}
    >
      {!featured && (
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-3 -right-1 select-none font-display text-[42px] font-bold leading-none text-on-dark/[0.08]"
        >
          O
        </span>
      )}
      <span
        className={`relative z-10 mx-auto flex h-9 w-9 items-center justify-center rounded-full border ${
          featured ? "border-gold/50 bg-gold/20" : "border-gold/30 bg-gold/10"
        } text-gold`}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span
        className={`relative z-10 mt-2 block font-sans text-xs font-bold ${featured ? "text-primary" : "text-on-dark"}`}
      >
        {name}
      </span>
    </a>
  );
}

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<"root" | DropdownKey>("root");
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const [renderedKey, setRenderedKey] = useState<DropdownKey>("platform");
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobilePanel("root");
  };

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const openNow = (key: DropdownKey) => {
    cancelClose();
    setOpenDropdown(key);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  useEffect(() => {
    if (openDropdown) setRenderedKey(openDropdown);
  }, [openDropdown]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const menu = MENUS[renderedKey];

  return (
    <section id="navigation" className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-24">
        <Reveal>
        <span className="inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent eyebrow-line">
          07 &middot; Navigation
        </span>

        <h2 className="mt-4 font-display text-[clamp(32px,5vw,56px)] font-semibold tracking-tight text-foreground">
          One bar, two sizes.
        </h2>

        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-muted">
          Same mark, same links, same gold demo button, whether it is a full row
          on desktop or a menu behind an icon on mobile. Platform and Trust pull
          down as plain drawers with one icon per feature: no word-by-word
          animation, no glow, just the answer a busy partner is looking for.
        </p>
        </Reveal>

        {/* DESKTOP MOCK: stacked above the mobile mock so its drawer menu isn't hidden behind it */}
        <Reveal delay={100} className="relative z-30 mt-10">
          <p className="mb-3 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
            Desktop
          </p>
          <div className="relative">
            <div className="relative z-30 flex items-center justify-between gap-6 rounded-2xl border border-border bg-primary px-8 py-4">
              <span className="font-display text-lg font-semibold text-on-dark">
                Orchid AI
              </span>
              <nav className="hidden items-center gap-8 min-[800px]:flex">
                {(Object.keys(MENUS) as DropdownKey[]).map((key) => (
                  <div
                    key={key}
                    onMouseEnter={() => openNow(key)}
                    onMouseLeave={scheduleClose}
                    onFocus={() => openNow(key)}
                    onBlur={scheduleClose}
                  >
                    <a
                      href="#"
                      aria-haspopup="true"
                      aria-expanded={openDropdown === key}
                      className="flex items-center gap-1 font-sans text-sm font-bold uppercase tracking-[0.06em] text-on-dark/80 transition-colors duration-200 hover:text-gold"
                    >
                      <span className={openDropdown === key ? "text-gold" : ""}>
                        {MENUS[key].label}
                      </span>
                      <svg
                        viewBox="0 0 10 6"
                        className={`h-[7px] w-[10px] transition-transform duration-300 ease-out ${openDropdown === key ? "rotate-180 text-gold" : ""}`}
                      >
                        <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                ))}

                {LINKS.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="link-draw font-sans text-sm font-bold uppercase tracking-[0.06em] text-on-dark/80 transition-colors duration-200 hover:text-gold"
                  >
                    {link}
                  </a>
                ))}
              </nav>
              <Button variant="gold" size="sm">
                Book a demo
              </Button>
            </div>

            {/* FULL-WIDTH DRAWER MEGA MENU */}
            <div className="pointer-events-none absolute inset-x-0 top-full z-20 overflow-hidden">
              <div
                onMouseEnter={cancelClose}
                onMouseLeave={scheduleClose}
                className={`pt-3 transition-transform duration-300 ease-out ${
                  openDropdown ? "pointer-events-auto translate-y-0" : "-translate-y-full"
                }`}
              >
                <div className="overflow-hidden rounded-2xl border border-border bg-background p-6 shadow-xl">
                  <div className="flex flex-wrap gap-3">
                    <MiniCard name="All features" Icon={GridIcon} featured />
                    {menu.items.map((item) => (
                      <MiniCard key={item.name} name={item.name} Icon={item.Icon} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* MOBILE MOCK */}
        <Reveal delay={200} className="relative z-10 mt-10">
          <p className="mb-3 font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
            Mobile
          </p>
          <div className="mx-auto w-full max-w-[340px] overflow-hidden rounded-[28px] border-[6px] border-primary bg-background">
            {/* SCREEN: header + content together, so the drawer can cover the whole frame */}
            <div className="relative h-[480px] overflow-hidden">
              <div className="flex items-center justify-between bg-primary px-5 py-4">
                <span className="font-display text-base font-semibold text-on-dark">
                  Orchid AI
                </span>
                <button
                  type="button"
                  onClick={() => (mobileOpen ? closeMobileMenu() : setMobileOpen(true))}
                  aria-label="Toggle menu"
                  aria-expanded={mobileOpen}
                  className="flex cursor-pointer flex-col items-center justify-center gap-[5px] p-1"
                >
                  <span
                    className={`h-[2px] w-5 bg-on-dark transition-transform duration-200 ${mobileOpen ? "translate-y-[7px] rotate-45" : ""}`}
                  />
                  <span
                    className={`h-[2px] w-5 bg-on-dark transition-opacity duration-200 ${mobileOpen ? "opacity-0" : ""}`}
                  />
                  <span
                    className={`h-[2px] w-5 bg-on-dark transition-transform duration-200 ${mobileOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-center p-6 text-center font-sans text-xs text-muted">
                Tap the menu icon to preview the drawer
              </div>

              {/* BACKDROP */}
              <div
                aria-hidden
                onClick={closeMobileMenu}
                className={`absolute inset-0 bg-primary/50 backdrop-blur-[1px] transition-opacity duration-300 ${
                  mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              />

              {/* DRAWER: slides in from the right, covers the full frame height */}
              <div
                className={`absolute inset-y-0 right-0 flex w-[82%] flex-col bg-background shadow-2xl transition-transform duration-300 ease-out ${
                  mobileOpen ? "translate-x-0" : "translate-x-full"
                }`}
              >
                <div className="flex shrink-0 items-center justify-between bg-primary px-4 py-3">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-gold">
                    Menu
                  </span>
                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={closeMobileMenu}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-on-dark/10 text-on-dark transition-colors hover:bg-on-dark/20"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-3.5 w-3.5">
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>

                <div className="relative min-h-0 flex-1 overflow-hidden">
                  {/* ROOT PANEL */}
                  <nav
                    className={`absolute inset-0 overflow-y-auto p-4 transition-transform duration-300 ease-out ${
                      mobilePanel === "root" ? "translate-x-0" : "-translate-x-full"
                    }`}
                  >
                    <Button variant="gold" size="sm" className="w-full justify-center">
                      Book a demo
                    </Button>
                    <ul className="mt-4 divide-y divide-border">
                      {(Object.keys(MENUS) as DropdownKey[]).map((key) => (
                        <li key={key}>
                          <button
                            type="button"
                            onClick={() => setMobilePanel(key)}
                            className="flex w-full cursor-pointer items-center justify-between py-3 text-left"
                          >
                            <span className="font-sans text-sm font-bold uppercase tracking-[0.06em] text-foreground">
                              {MENUS[key].label}
                            </span>
                            <svg viewBox="0 0 10 6" className="h-[7px] w-[10px] -rotate-90 text-muted">
                              <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </button>
                        </li>
                      ))}
                      {LINKS.map((link) => (
                        <li key={link}>
                          <a
                            href="#"
                            className="block py-3 font-sans text-sm font-bold uppercase tracking-[0.06em] text-foreground transition-colors duration-200 hover:text-gold"
                          >
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  {/* DETAIL PANELS */}
                  {(Object.keys(MENUS) as DropdownKey[]).map((key) => (
                    <div
                      key={key}
                      className={`absolute inset-0 flex flex-col bg-background transition-transform duration-300 ease-out ${
                        mobilePanel === key ? "translate-x-0" : "translate-x-full"
                      }`}
                    >
                      <div className="flex shrink-0 items-center gap-2 border-b border-border bg-secondary px-4 py-3">
                        <button
                          type="button"
                          aria-label="Back to menu"
                          onClick={() => setMobilePanel("root")}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:text-foreground"
                        >
                          <svg viewBox="0 0 10 6" className="h-[7px] w-[10px] rotate-90">
                            <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                        <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-foreground">
                          {MENUS[key].label}
                        </p>
                      </div>
                      <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
                        {MENUS[key].items.map(({ name, Icon }) => (
                          <li key={name}>
                            <a
                              href="#"
                              className="flex items-center gap-3 rounded-xl p-2 transition-colors duration-200 hover:bg-secondary"
                            >
                              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                                <Icon className="h-4 w-4" />
                              </span>
                              <span className="font-sans text-sm font-bold text-foreground">
                                {name}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
