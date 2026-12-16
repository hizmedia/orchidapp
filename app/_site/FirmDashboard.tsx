"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import AppPrototype from "@/components/AppPrototype";
import DeviceFrame from "@/components/DeviceFrame";
import { APP } from "@/lib/app-demo";

/*
  Orchid's real dashboard, as the team uses it today (from our audit of the
  web app, never a live log-in), on sample data: new this week, overdue
  callbacks, awaiting solicitor input, the AI voice agent, the 45-minute
  callback timer, cases by phase, funding mix and recent cases.

  Two fixes from the audit are shown working: counts load as placeholders,
  never a false zero (U6), and switching the voice agent off asks first and
  leaves a red banner up while it's off (U5).
*/

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeCalm = (cb: () => void) => {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const NAV = [
  "Dashboard",
  "Cases",
  "New Intake",
  "AI Voice Calls",
  "SaBC Claims",
  "Audit",
  "Team",
  "Settings",
];
const STATS: [string, number, string][] = [
  ["New this week", 12, "text-ink"],
  ["Overdue callbacks", 1, "text-stop"],
  ["Awaiting solicitor input", 3, "text-ink"],
  ["Waiting to send", 2, "text-ink"],
];
const PHASES: [string, number][] = [
  ["Police station", 14],
  ["Matter intake", 9],
  ["Evidence and analysis", 8],
  ["Advocacy preparation", 6],
  ["Compliance and billing", 4],
];
const RECENT: [string, string, string, string][] = [
  ["J. Carter", "161226/001", "Assault (s.47)", "Police station"],
  ["M. Osei", "021226/003", "Theft", "Evidence and analysis"],
  ["D. Hughes", "251126/002", "Burglary", "Advocacy preparation"],
];

export default function FirmDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [agent, setAgent] = useState(true);
  const [asking, setAsking] = useState(false);
  const [left, setLeft] = useState(38 * 60 + 12);
  const calm = useSyncExternalStore(
    subscribeCalm,
    () => window.matchMedia(REDUCE).matches,
    () => false,
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Data arrives a moment after the screen is seen, as it does over a phone signal.
  useEffect(() => {
    if (!inView || loaded) return;
    const t = setTimeout(() => setLoaded(true), calm ? 0 : 1100);
    return () => clearTimeout(t);
  }, [inView, loaded, calm]);

  useEffect(() => {
    if (!inView || calm) return;
    const t = setInterval(
      () => setLeft((s) => (s > 0 ? s - 1 : 45 * 60)),
      1000,
    );
    return () => clearInterval(t);
  }, [inView, calm]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const max = Math.max(...PHASES.map(([, v]) => v));
  const skel = "animate-pulse rounded bg-hairline";

  return (
    <div ref={ref}>
      <div className="flex flex-col items-center gap-4 rounded-[1.5rem] border border-hairline bg-cream px-2 py-6 shadow-[0_40px_80px_-48px_rgb(11_24_55/0.3)] sm:px-4 lg:hidden">
        <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-violet uppercase">
          Orchid Field · Mobile dashboard
        </p>
        <DeviceFrame platform="ios" scale={0.62} label="Orchid Field on iPhone">
          <AppPrototype
            app={APP}
            platform="ios"
            locked={false}
            interactive
          />
        </DeviceFrame>
        <p className="max-w-xs text-center text-[13px] leading-5 text-slate">
          The same casework, built for a phone at the police station.
        </p>
      </div>

      <div className="hidden overflow-hidden rounded-[1.5rem] border border-hairline bg-paper shadow-[0_40px_80px_-48px_rgb(11_24_55/0.55)] lg:block">
      {/* Window bar */}
      <div className="flex items-center gap-3 border-b border-hairline bg-cream px-4 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-hairline" />
          <span className="size-2.5 rounded-full bg-hairline" />
          <span className="size-2.5 rounded-full bg-hairline" />
        </span>
        <span className="flex-1 truncate rounded-full bg-paper px-3 py-1 text-center text-[12px] text-slate">
          Orchid AI · Dashboard
        </span>
        <span className="hidden rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-violet sm:inline">
          Sample data
        </span>
      </div>

      <div className="grid lg:grid-cols-[12.5rem_minmax(0,1fr)]">
        {/* Desktop navigation. The phone view above uses Orchid Field's mobile tabs. */}
        <nav
          aria-label="Orchid sections (sample)"
          className="border-b border-hairline bg-ink text-white lg:border-r lg:border-b-0"
        >
          <ul className="flex gap-1 overflow-x-auto p-2 lg:flex-col lg:gap-0.5 lg:p-3">
            {NAV.map((n, i) => (
              <li key={n}>
                <span
                  aria-current={i === 0 ? "page" : undefined}
                  className={`block rounded-lg px-3 py-1.5 text-[13px] font-semibold whitespace-nowrap ${i === 0 ? "bg-white/12 text-white" : "text-white/60"}`}
                >
                  {n}
                </span>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-6">
          {!agent && (
            <p
              role="status"
              className="os-pop flex items-center justify-between gap-3 rounded-xl bg-stop px-4 py-2.5 text-[0.8125rem] font-semibold text-white"
            >
              The AI voice agent is off. DSCC calls are not being answered.
              <button
                type="button"
                onClick={() => setAgent(true)}
                className="shrink-0 rounded-full bg-white px-3 py-1 text-[12px] text-stop"
              >
                Turn on
              </button>
            </p>
          )}

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col">
              <span className="font-display text-[1.375rem] font-semibold tracking-[-0.02em] sm:text-[1.625rem]">
                Dashboard
              </span>
              <span className="text-[13px] text-slate">
                Welcome back, A. Rahman.
              </span>
            </div>
            <span className="rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-white">
              + New Intake
            </span>
          </div>

          {/* Counts: placeholders until the data is in, never a false zero. */}
          <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {STATS.map(([label, n, tone]) => (
              <li
                key={label}
                className="flex flex-col gap-1.5 rounded-xl border border-hairline p-3"
              >
                <span className="text-[12px] text-slate">{label}</span>
                {loaded ? (
                  <span
                    className={`os-pop font-display text-[1.75rem] leading-none font-semibold ${tone}`}
                  >
                    {n}
                  </span>
                ) : (
                  <span aria-label="Loading" className={`${skel} h-7 w-10`} />
                )}
              </li>
            ))}
          </ul>

          <div className="grid gap-2.5 md:grid-cols-2">
            {/* Callback timer */}
            <div className="flex flex-col gap-2 rounded-xl bg-ink p-4 text-white">
              <span className="font-mono text-[11px] tracking-[0.12em] text-orchid-soft uppercase">
                Callback timer · 45 minutes
              </span>
              <span className="flex items-end justify-between gap-3">
                <span className="flex flex-col">
                  <span className="font-display text-[1.125rem] font-semibold">
                    J. Carter · Riverside
                  </span>
                  <span className="text-[12px] text-white/60">
                    Referral 21:40 · call back by 22:25
                  </span>
                </span>
                <span
                  className="font-mono text-[1.75rem] leading-none font-semibold text-brass tabular-nums"
                  aria-label={`${mm} minutes ${ss} seconds left`}
                >
                  {mm}:{ss}
                </span>
              </span>
            </div>

            {/* Voice agent, with a confirmation before it goes off. */}
            <div className="flex flex-col justify-between gap-2 rounded-xl border border-hairline p-4">
              {asking ? (
                <div className="os-pop flex flex-col gap-2">
                  <span className="text-[0.875rem] font-semibold">
                    Turn the voice agent off?
                  </span>
                  <span className="text-[12px] text-slate">
                    DSCC calls will ring through unanswered until it&apos;s back
                    on.
                  </span>
                  <span className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setAgent(false);
                        setAsking(false);
                      }}
                      className="rounded-full bg-stop px-3 py-1.5 text-[12px] font-semibold text-white"
                    >
                      Turn off
                    </button>
                    <button
                      type="button"
                      onClick={() => setAsking(false)}
                      className="rounded-full border border-hairline px-3 py-1.5 text-[12px] font-semibold"
                    >
                      Keep it on
                    </button>
                  </span>
                </div>
              ) : (
                <>
                  <span className="flex items-center justify-between gap-3">
                    <span className="flex flex-col">
                      <span className="text-[0.875rem] font-semibold">
                        {agent
                          ? "AI voice agent is taking calls"
                          : "AI voice agent is off"}
                      </span>
                      <span className="text-[12px] text-slate">
                        This week: 6 calls answered, 4 intakes created
                      </span>
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={agent}
                      aria-label="AI voice agent"
                      onClick={() => (agent ? setAsking(true) : setAgent(true))}
                      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ${agent ? "bg-go" : "bg-hairline"}`}
                    >
                      <span
                        className={`absolute top-1 size-5 rounded-full bg-white shadow transition-[left] duration-300 ${agent ? "left-6" : "left-1"}`}
                      />
                    </button>
                  </span>
                  <span className="text-[12px] font-semibold text-violet">
                    View calls →
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="grid gap-2.5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            {/* Cases by phase */}
            <div className="flex flex-col gap-2.5 rounded-xl border border-hairline p-4">
              <span className="flex items-center justify-between text-[0.875rem] font-semibold">
                Cases by phase
                <span className="text-[12px] font-normal text-slate">
                  41 open
                </span>
              </span>
              <ul className="flex flex-col gap-2">
                {PHASES.map(([label, v]) => (
                  <li
                    key={label}
                    className="grid grid-cols-[minmax(0,8.5rem)_1fr_1.5rem] items-center gap-2 text-[12px]"
                  >
                    <span className="truncate text-slate">{label}</span>
                    <span className="h-2 overflow-hidden rounded-full bg-mist">
                      <span
                        className="block h-full rounded-full bg-violet transition-[width] duration-700 ease-out"
                        style={{ width: loaded ? `${(v / max) * 100}%` : "0%" }}
                      />
                    </span>
                    <span className="text-right font-semibold tabular-nums">
                      {loaded ? v : "–"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Funding mix */}
            <div className="flex flex-col gap-3 rounded-xl border border-hairline p-4">
              <span className="text-[0.875rem] font-semibold">Funding</span>
              <span
                aria-hidden
                className="flex h-3 overflow-hidden rounded-full bg-mist"
              >
                <span
                  className="h-full bg-violet transition-[width] duration-700 ease-out"
                  style={{ width: loaded ? "92%" : "0%" }}
                />
                <span
                  className="h-full bg-brass transition-[width] duration-700 ease-out"
                  style={{ width: loaded ? "8%" : "0%" }}
                />
              </span>
              <span className="flex justify-between text-[12px]">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-violet" /> Legal aid{" "}
                  {loaded ? "92%" : "–"}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-brass" /> Private{" "}
                  {loaded ? "8%" : "–"}
                </span>
              </span>
            </div>
          </div>

          {/* Recent cases */}
          <div className="flex flex-col rounded-xl border border-hairline">
            <span className="flex items-center justify-between border-b border-hairline px-4 py-2.5 text-[0.875rem] font-semibold">
              Recent cases
              <span className="text-[12px] text-violet">View all →</span>
            </span>
            <ul>
              {RECENT.map(([name, ufn, offence, phase]) => (
                <li
                  key={ufn}
                  className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-2.5 text-[13px] last:border-0"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="font-semibold">{name}</span>
                    <span className="truncate text-[12px] text-slate">
                      {ufn} · {offence}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full bg-mist px-2.5 py-0.5 text-[11px] font-semibold text-violet">
                    {phase}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
