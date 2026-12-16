"use client";

import { useState } from "react";
import type { AppDemo, Block, Screen } from "@/lib/app-demo";
import type { Platform } from "@/components/DeviceFrame";

// The clickable app inside a DeviceFrame. One component, two platforms:
// iOS gets a large title, a back chevron and a translucent tab bar; Android gets a
// Material top app bar, a back arrow and a navigation bar with a pill indicator.
// Styled with the client's brand tokens (bg-primary, text-accent, font-display...).
// Rounded corners inside the phone follow each platform's own conventions, not the
// client's web corner style: that is how real apps look.

export type IconName = "home" | "search" | "bag" | "user" | "calendar" | "heart" | "chat" | "bell" | "list" | "star" | "plus" | "phone" | "folder" | "menu";

const PATHS: Record<IconName, string> = {
  home: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z",
  search: "M10.5 4a6.5 6.5 0 1 0 4 11.6l4.4 4.4 1.4-1.4-4.4-4.4A6.5 6.5 0 0 0 10.5 4Zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z",
  bag: "M6 7h12l1 14H5L6 7Zm3 0a3 3 0 0 1 6 0",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9a8 8 0 0 1 16 0",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v5M16 3v5",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z",
  chat: "M4 5h16v11H9l-5 4z",
  bell: "M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
  list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
  star: "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
  plus: "M12 5v14M5 12h14",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  folder: "M3 6h6l2 2h10v11H3z",
  menu: "M4 7h16M4 12h16M4 17h16",
};

export function Icon({ name, size = 24, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}

export default function AppPrototype({
  app,
  platform,
  pushSignal = 0,
  offline = false,
  locked: startLocked = true,
  startScreen,
  interactive = true,
}: {
  app: AppDemo;
  platform: Platform;
  /** Increase this number to show the sample push notification. */
  pushSignal?: number;
  offline?: boolean;
  locked?: boolean;
  /** Open on this screen (used for store screenshots). */
  startScreen?: string;
  interactive?: boolean;
}) {
  const ios = platform === "ios";
  const firstTab = app.tabs.find((t) => t.screen === startScreen) ?? app.tabs[0];
  const [tab, setTab] = useState(firstTab.id);
  const [stack, setStack] = useState<string[]>([startScreen ?? firstTab.screen]);
  const [locked, setLocked] = useState(startLocked);
  const [dismissed, setDismissed] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const screen: Screen = app.screens[stack[stack.length - 1]] ?? app.screens[firstTab.screen];
  const canGoBack = stack.length > 1;
  const showPush = interactive && !locked && pushSignal > dismissed;

  const go = (to?: string) => {
    if (!interactive || !to || !app.screens[to]) return;
    setStack((s) => [...s, to]);
  };
  const back = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  const switchTab = (id: string) => {
    const t = app.tabs.find((x) => x.id === id);
    if (!t || !interactive) return;
    setTab(id);
    setStack([t.screen]);
  };
  const say = (msg?: string) => {
    if (!msg) return;
    setToast(msg);
    window.setTimeout(() => setToast(null), 1800);
  };
  const openPush = () => {
    setDismissed(pushSignal);
    if (app.push.to && app.screens[app.push.to]) setStack((s) => [...s, app.push.to!]);
  };

  return (
    <div className="relative flex h-full flex-col bg-background font-sans text-foreground">
      {/* Header */}
      {ios ? (
        <header className="shrink-0 bg-background/90 px-5 pb-2 pt-[58px] backdrop-blur">
          <div className="flex h-8 items-center">
            {canGoBack && (
              <button type="button" onClick={back} className="-ml-2 flex items-center gap-0.5 text-[17px] text-accent">
                <svg width="13" height="21" viewBox="0 0 13 21" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M11 2 2.5 10.5 11 19" /></svg>
                Back
              </button>
            )}
          </div>
          <h1 className="font-display text-[32px] font-bold leading-tight tracking-tight">{screen.title}</h1>
        </header>
      ) : (
        <header className="flex shrink-0 items-center gap-3 bg-secondary px-2 pb-2 pt-[44px]">
          {canGoBack ? (
            <button type="button" onClick={back} aria-label="Back" className="grid h-12 w-12 place-items-center rounded-full hover:bg-foreground/5">
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 12H4m0 0 6-6m-6 6 6 6" /></svg>
            </button>
          ) : (
            <span className="w-3" />
          )}
          <h1 className="font-display text-[22px] font-medium">{screen.title}</h1>
        </header>
      )}

      {offline && (
        <p className="shrink-0 bg-foreground px-4 py-1.5 text-center text-[12px] font-semibold text-background">
          You&apos;re offline. Showing what&apos;s saved on this phone.
        </p>
      )}

      {/* Content */}
      <main className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-2">
        {screen.blocks.map((b, i) => (
          <BlockView key={i} block={b} ios={ios} go={go} say={say} />
        ))}
      </main>

      {/* Tab bar / navigation bar */}
      {ios ? (
        <nav className="grid shrink-0 border-t border-border bg-background/90 pb-[28px] pt-1.5 backdrop-blur" style={{ gridTemplateColumns: `repeat(${app.tabs.length}, 1fr)` }}>
          {app.tabs.map((t) => (
            <button key={t.id} type="button" onClick={() => switchTab(t.id)} className={`flex flex-col items-center gap-0.5 text-[10px] font-medium ${tab === t.id ? "text-accent" : "text-muted"}`}>
              <Icon name={t.icon} size={26} filled={tab === t.id} />
              {t.label}
            </button>
          ))}
        </nav>
      ) : (
        <nav className="grid shrink-0 bg-secondary pb-[22px] pt-3" style={{ gridTemplateColumns: `repeat(${app.tabs.length}, 1fr)` }}>
          {app.tabs.map((t) => (
            <button key={t.id} type="button" onClick={() => switchTab(t.id)} className="flex flex-col items-center gap-1 text-[12px] font-medium">
              <span className={`grid h-8 w-16 place-items-center rounded-full ${tab === t.id ? "bg-gold/40 text-foreground" : "text-muted"}`}>
                <Icon name={t.icon} size={22} filled={tab === t.id} />
              </span>
              <span className={tab === t.id ? "text-foreground" : "text-muted"}>{t.label}</span>
            </button>
          ))}
        </nav>
      )}

      {/* Push notification */}
      {showPush && (
        <button
          type="button"
          onClick={openPush}
          className={`absolute left-2 right-2 z-30 flex items-start gap-3 p-3 text-left shadow-[0_12px_30px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl ${
            ios ? "top-[54px] rounded-[22px] bg-white/85 text-black" : "top-[40px] rounded-[26px] bg-secondary text-foreground"
          }`}
        >
          <AppIcon app={app} size={38} />
          <span className="min-w-0 flex-1">
            <span className="flex justify-between text-[12px] opacity-60">
              <span className="font-semibold uppercase tracking-wide">{app.name}</span>
              <span>now</span>
            </span>
            <span className="block text-[14px] font-semibold leading-snug">{app.push.title}</span>
            <span className="block text-[13px] leading-snug opacity-80">{app.push.body}</span>
          </span>
        </button>
      )}

      {toast && (
        <p role="status" className={`absolute bottom-[110px] left-1/2 z-30 -translate-x-1/2 whitespace-nowrap px-4 py-2 text-[13px] font-semibold text-on-dark shadow-lg ${ios ? "rounded-full bg-primary/90" : "rounded-md bg-primary"}`}>
          {toast}
        </p>
      )}

      {/* Biometric unlock */}
      {locked && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-5 bg-primary px-10 text-center text-on-dark">
          <AppIcon app={app} size={84} onDark />
          <p className="font-display text-2xl font-semibold">{app.name}</p>
          <p className="text-sm opacity-80">{app.unlockNote}</p>
          <button
            type="button"
            onClick={() => interactive && setLocked(false)}
            className={`mt-4 flex items-center gap-2 bg-on-dark px-6 py-3 text-sm font-bold text-primary ${ios ? "rounded-full" : "rounded-xl"}`}
          >
            {ios ? "Unlock with Face ID" : "Unlock with fingerprint"}
          </button>
          <p className="text-[11px] opacity-60">Demo: tap to unlock. No biometric data is read.</p>
        </div>
      )}
    </div>
  );
}

export function AppIcon({ app, size = 60, onDark = false }: { app: AppDemo; size?: number; /** On a bg-primary surface: draw a light ring so the icon stays visible. */ onDark?: boolean }) {
  const radius = size * 0.225; // iOS-style squircle approximation
  return app.iconSrc ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={app.iconSrc} alt="" width={size} height={size} style={{ borderRadius: radius, boxShadow: onDark ? "0 0 0 2px rgba(255,255,255,0.35)" : undefined }} className="shrink-0" />
  ) : (
    <span
      className="grid shrink-0 place-items-center bg-primary font-display font-bold text-on-dark"
      style={{ width: size, height: size, borderRadius: radius, fontSize: size * 0.38, boxShadow: onDark ? "0 0 0 2px rgba(255,255,255,0.35)" : undefined }}
    >
      {app.initials}
    </span>
  );
}

function BlockView({ block, ios, go, say }: { block: Block; ios: boolean; go: (to?: string) => void; say: (m?: string) => void }) {
  const card = ios ? "rounded-2xl" : "rounded-3xl";
  switch (block.kind) {
    case "hero":
      return (
        <section className={`mb-4 overflow-hidden bg-primary text-on-dark ${card}`}>
          {block.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={block.image} alt="" className="h-40 w-full object-cover" />
          )}
          <div className="p-5">
            {block.eyebrow && <p className="text-[11px] font-bold uppercase tracking-[0.16em] opacity-75">{block.eyebrow}</p>}
            <h2 className="mt-1 font-display text-[22px] font-semibold leading-snug">{block.title}</h2>
            {block.text && <p className="mt-2 text-[14px] leading-relaxed opacity-85">{block.text}</p>}
            {block.cta && (
              <button type="button" onClick={() => go(block.cta?.to)} className={`mt-4 bg-gold px-5 py-2.5 text-[14px] font-bold text-primary ${ios ? "rounded-full" : "rounded-xl"}`}>
                {block.cta.label}
              </button>
            )}
          </div>
        </section>
      );
    case "cards":
      return (
        <section className="mb-5">
          {block.title && <h3 className="mb-2 font-display text-[18px] font-semibold">{block.title}</h3>}
          <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-1">
            {block.items.map((it) => (
              <button key={it.title} type="button" onClick={() => go(it.to)} className={`w-[160px] shrink-0 overflow-hidden border border-border bg-secondary text-left ${card}`}>
                {it.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.image} alt="" className="h-[110px] w-full object-cover" />
                ) : (
                  <span className="block h-[110px] bg-surface" />
                )}
                <span className="block p-3">
                  <span className="block text-[14px] font-semibold leading-snug">{it.title}</span>
                  {it.meta && <span className="mt-0.5 block text-[12px] text-muted">{it.meta}</span>}
                </span>
              </button>
            ))}
          </div>
        </section>
      );
    case "list":
      return (
        <section className="mb-5">
          {block.title && <h3 className="mb-2 font-display text-[18px] font-semibold">{block.title}</h3>}
          <ul className={`overflow-hidden ${ios ? "rounded-xl bg-secondary" : ""}`}>
            {block.items.map((it, i) => (
              <li key={`${it.title}-${i}`} className={i > 0 && ios ? "border-t border-border" : ""}>
                <button type="button" onClick={() => go(it.to)} className={`flex min-h-[52px] w-full items-center gap-3 px-4 py-3 text-left ${ios ? "" : "rounded-2xl hover:bg-secondary"}`}>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16px]">{it.title}</span>
                    {it.meta && <span className="block text-[13px] text-muted">{it.meta}</span>}
                  </span>
                  {it.badge && <span className="rounded-full bg-gold/30 px-2 py-0.5 text-[11px] font-bold">{it.badge}</span>}
                  {it.to && <span className="text-muted" aria-hidden>{ios ? "›" : "→"}</span>}
                </button>
              </li>
            ))}
          </ul>
        </section>
      );
    case "stats":
      return (
        <section className="mb-5 grid grid-cols-2 gap-3">
          {block.items.map((s) => (
            <div key={s.label} className={`border border-border bg-secondary p-4 ${card}`}>
              <p className="text-[12px] text-muted">{s.label}</p>
              <p className="mt-1 font-display text-[18px] font-semibold">{s.value}</p>
            </div>
          ))}
        </section>
      );
    case "text":
      return (
        <section className="mb-5">
          {block.title && <h3 className="mb-1 font-display text-[18px] font-semibold">{block.title}</h3>}
          <p className="text-[15px] leading-relaxed text-muted">{block.text}</p>
        </section>
      );
    case "segments":
      return (
        <section className={`mb-4 grid gap-1 bg-secondary p-1 ${ios ? "rounded-xl" : "rounded-full"}`} style={{ gridTemplateColumns: `repeat(${block.items.length}, 1fr)` }}>
          {block.items.map((it) => (
            <button
              key={it.label}
              type="button"
              onClick={() => go(it.to)}
              className={`truncate px-2 py-2 text-[12px] font-semibold ${ios ? "rounded-lg" : "rounded-full"} ${it.active ? "bg-background text-foreground shadow-sm" : "text-muted"}`}
            >
              {it.label}
            </button>
          ))}
        </section>
      );
    case "search":
      return (
        <section className={`mb-4 flex items-center gap-2 bg-secondary px-3 py-2.5 text-[15px] text-muted ${ios ? "rounded-xl" : "rounded-full"}`}>
          <Icon name="search" size={18} />
          {block.placeholder}
        </section>
      );
    case "fields":
      return (
        <section className="mb-5">
          {block.title && <h3 className="mb-2 font-display text-[18px] font-semibold">{block.title}</h3>}
          <div className="flex flex-col gap-3">
            {block.items.map((f) => (
              <div key={f.label}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[13px] font-semibold">
                    {f.label}
                    {f.required && <span className="text-accent"> *</span>}
                  </span>
                  {f.unknown !== undefined && (
                    <span className="flex items-center gap-1.5 text-[12px] text-muted">
                      <span className={`grid size-4 place-items-center rounded border ${f.unknown ? "border-primary bg-primary text-on-dark" : "border-border bg-background"}`}>
                        {f.unknown && <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden fill="none" stroke="currentColor" strokeWidth="2.2"><path d="m2.5 6.2 2.3 2.3 4.7-5" /></svg>}
                      </span>
                      Unknown
                    </span>
                  )}
                </div>
                <div className={`flex min-h-11 items-center justify-between border border-border bg-background px-3 text-[16px] ${ios ? "rounded-lg" : "rounded-xl"} ${f.value ? "" : "text-muted"}`}>
                  <span className="truncate">{f.unknown ? "Unknown" : f.value ?? f.placeholder}</span>
                  {f.select && <span aria-hidden className="text-muted">⌄</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      );
    case "stages":
      return (
        <section className="mb-5">
          {block.title && <h3 className="mb-2 font-display text-[18px] font-semibold">{block.title}</h3>}
          <div className="mb-3 grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${block.items.length}, 1fr)` }} aria-hidden>
            {block.items.map((_, i) => (
              <span key={i} className={`h-1.5 rounded-full ${i < block.current ? "bg-accent" : i === block.current ? "bg-gold" : "bg-border"}`} />
            ))}
          </div>
          <ol className={`overflow-hidden ${ios ? "rounded-xl bg-secondary" : ""}`}>
            {block.items.map((name, i) => {
              const done = i < block.current;
              const now = i === block.current;
              if (block.collapse && Math.abs(i - block.current) > 2) return null;
              return (
                <li key={name} className={`flex min-h-11 items-center gap-3 px-4 py-2 ${i > 0 && ios ? "border-t border-border" : ""} ${now ? "bg-gold/20" : ""}`}>
                  <span className={`grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${done ? "bg-accent text-on-dark" : now ? "bg-gold text-primary" : "border border-border text-muted"}`}>
                    {done ? "✓" : i}
                  </span>
                  <span className={`flex-1 text-[14px] ${now ? "font-semibold" : done ? "" : "text-muted"}`}>{name}</span>
                  {now && <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-on-dark">Current</span>}
                </li>
              );
            })}
          </ol>
          {block.collapse && <p className="mt-2 text-center text-[12px] text-muted">Showing stages near the current one · {block.items.length} in all</p>}
        </section>
      );
    case "toggle":
      return (
        <section className={`mb-4 flex items-center gap-3 border border-border bg-secondary px-4 py-3 ${card}`}>
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold">{block.label}</span>
            {block.meta && <span className="block text-[12px] text-muted">{block.meta}</span>}
          </span>
          <span aria-hidden className={`flex h-7 w-12 shrink-0 items-center rounded-full p-0.5 ${block.on ? "justify-end bg-[#2f8f6b]" : "bg-border"}`}>
            <span className="size-6 rounded-full bg-white shadow" />
          </span>
        </section>
      );
    case "bars": {
      const max = Math.max(...block.items.map((b) => b.value));
      return (
        <section className={`mb-5 border border-border bg-secondary p-4 ${card}`}>
          {block.title && <h3 className="mb-3 text-[13px] font-semibold text-muted">{block.title}</h3>}
          <ul className="flex flex-col gap-2.5">
            {block.items.map((b) => (
              <li key={b.label} className="grid grid-cols-[7.5rem_1fr_auto] items-center gap-2 text-[12px]">
                <span className="truncate">{b.label}</span>
                <span className="h-2 overflow-hidden rounded-full bg-background">
                  <span className="block h-full rounded-full bg-accent" style={{ width: `${(b.value / max) * 100}%` }} />
                </span>
                <span className="w-8 text-right font-semibold">{b.display ?? b.value}</span>
              </li>
            ))}
          </ul>
        </section>
      );
    }
    case "button":
      return (
        <button
          type="button"
          onClick={() => (block.to ? go(block.to) : say(block.toast))}
          className={`mb-4 w-full bg-primary py-3.5 text-[16px] font-bold text-on-dark ${ios ? "rounded-xl" : "rounded-full"}`}
        >
          {block.label}
        </button>
      );
  }
}
